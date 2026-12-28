package com.bes.app

import android.app.AlarmManager
import android.app.Notification
import android.app.NotificationManager
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.TimeZone

private const val YENILE = "com.bes.app.WIDGET_YENILE"

// Ana ekranda sıradaki vakti gösterir. Vakit listesi uygulama açılınca gelir.
class WidgetAlici : AppWidgetProvider() {
    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
        Vakitler.ciz(context)
    }

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == YENILE) Vakitler.ciz(context) else super.onReceive(context, intent)
    }
}

object Vakitler {
    fun kaydet(c: Context, veri: String) {
        c.getSharedPreferences("widget", Context.MODE_PRIVATE).edit().putString("veri", veri).apply()
        ciz(c)
    }

    private const val SABIT_KIMLIK = 9000
    private const val SABIT_KANAL = "sabit"

    private fun sabitKaldir(c: Context) {
        (c.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager).cancel(SABIT_KIMLIK)
    }

    // Bildirim çubuğunda sessiz, sabit duran vakit satırı.
    private fun sabitGoster(c: Context, baslik: String, metin: String, hedef: Long) {
        val yonetici = c.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        try {
            val kanalSinifi = Class.forName("android.app.NotificationChannel")
            val kanal = kanalSinifi
                .getConstructor(String::class.java, CharSequence::class.java, Int::class.javaPrimitiveType)
                .newInstance(SABIT_KANAL, "Bildirim çubuğunda vakitler", 2)
            NotificationManager::class.java.getMethod("createNotificationChannel", kanalSinifi).invoke(yonetici, kanal)
            val yapici = Notification.Builder::class.java
                .getConstructor(Context::class.java, String::class.java)
                .newInstance(c, SABIT_KANAL)
            val ac = PendingIntent.getActivity(
                c, 0, Intent(c, MainActivity::class.java),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            yapici.setSmallIcon(R.drawable.bildirim)
                .setContentTitle(baslik)
                .setContentText(metin)
                .setStyle(Notification.BigTextStyle().bigText(metin))
                .setContentIntent(ac)
                .setOngoing(true)
                .setOnlyAlertOnce(true)
                .setShowWhen(true)
                .setWhen(hedef)
                .setUsesChronometer(true)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
            // Geri sayım Android 7 ile geldi; derleme kütüphanesi eski olduğu için yansıtma ile.
            Notification.Builder::class.java
                .getMethod("setChronometerCountDown", Boolean::class.javaPrimitiveType)
                .invoke(yapici, true)
            yonetici.notify(SABIT_KIMLIK, yapici.build())
        } catch (e: Exception) {
            android.util.Log.w("5e5", "Sabit bildirim gösterilemedi", e)
        }
    }

    fun ciz(c: Context) {
        val yonetici = AppWidgetManager.getInstance(c)
        val ids = yonetici.getAppWidgetIds(ComponentName(c, WidgetAlici::class.java))
        var sabit = false
        var gunluk = ""

        var ust = "5e5"
        var vakit = "Uygulamayı aç"
        var sonraki = 0L
        try {
            val metin = c.getSharedPreferences("widget", Context.MODE_PRIVATE).getString("veri", null)
            if (metin != null) {
                val veri = JSONObject(metin)
                sabit = veri.optBoolean("sabit")
                val bicim = SimpleDateFormat("yyyy-MM-dd", Locale.US)
                bicim.timeZone = TimeZone.getTimeZone("Europe/Istanbul")
                gunluk = veri.optJSONObject("g")?.optString(bicim.format(Date())) ?: ""
                val liste = veri.getJSONArray("l")
                val simdi = System.currentTimeMillis()
                var i = 0
                while (i < liste.length()) {
                    val o = liste.getJSONObject(i)
                    i++
                    if (o.getLong("z") > simdi) {
                        sonraki = o.getLong("z")
                        ust = "Sıradaki · " + veri.getString("sehir")
                        vakit = o.getString("ad") + " " + o.getString("s")
                        break
                    }
                }
            }
        } catch (e: Exception) {
            android.util.Log.w("5e5", "Widget verisi okunamadı", e)
        }

        if (ids.isNotEmpty()) {
            val gorunum = RemoteViews(c.packageName, R.layout.widget)
            gorunum.setTextViewText(R.id.w_ust, ust)
            gorunum.setTextViewText(R.id.w_vakit, vakit)
            val ac = PendingIntent.getActivity(
                c, 0, Intent(c, MainActivity::class.java),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            gorunum.setOnClickPendingIntent(R.id.w_kok, ac)
            yonetici.updateAppWidget(ids, gorunum)
        }

        if (sabit && sonraki > 0L) sabitGoster(c, "Sıradaki: $vakit", gunluk, sonraki) else sabitKaldir(c)

        // Vakit girince bir sonrakine geç.
        if (sonraki > 0L && (ids.isNotEmpty() || sabit)) {
            val i = Intent(c, WidgetAlici::class.java)
            i.action = YENILE
            val p = PendingIntent.getBroadcast(c, 1, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
            val alarm = c.getSystemService(Context.ALARM_SERVICE) as AlarmManager
            try {
                alarm.setExactAndAllowWhileIdle(AlarmManager.RTC, sonraki + 1000L, p)
            } catch (e: SecurityException) {
                alarm.set(AlarmManager.RTC, sonraki + 1000L, p)
            }
        }
    }
}
