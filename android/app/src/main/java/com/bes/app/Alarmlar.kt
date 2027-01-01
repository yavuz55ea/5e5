package com.bes.app

import android.app.AlarmManager
import android.app.Notification
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Build
import org.json.JSONArray

private const val KANAL = "vakit"

// Vakit listesi telefonda saklanır; yeniden başlatmada tekrar kurulur.
object Alarmlar {
    private fun niyet(c: Context, kimlik: Int, baslik: String, metin: String): PendingIntent {
        val i = Intent(c, AlarmAlici::class.java)
        i.putExtra("b", baslik)
        i.putExtra("m", metin)
        i.putExtra("k", kimlik)
        return PendingIntent.getBroadcast(c, kimlik, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    }

    fun kaydet(c: Context, liste: String) {
        c.getSharedPreferences("alarm", Context.MODE_PRIVATE).edit().putString("liste", liste).apply()
        kur(c)
    }

    @Synchronized
    fun kur(c: Context) {
        val yonetici = c.getSystemService(Context.ALARM_SERVICE) as AlarmManager
        // Önceki alarmların hepsini kaldır (en çok 30 gün x 20 kimlik).
        var k = 0
        while (k < 930) {
            val eski = niyet(c, k, "", "")
            yonetici.cancel(eski)
            eski.cancel()
            k++
        }
        val metin = c.getSharedPreferences("alarm", Context.MODE_PRIVATE).getString("liste", null) ?: return
        try {
            val liste = JSONArray(metin)
            val simdi = System.currentTimeMillis()
            var kurulan = 0
            var i = 0
            while (i < liste.length() && kurulan < 400) {
                val o = liste.getJSONObject(i)
                i++
                val zaman = o.getLong("z")
                if (zaman <= simdi) continue
                val p = niyet(c, o.getInt("k"), o.getString("b"), o.getString("m"))
                try {
                    yonetici.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, zaman, p)
                } catch (e: SecurityException) {
                    // Tam zamanlı alarm izni yoksa birkaç dakika gecikebilir.
                    yonetici.set(AlarmManager.RTC_WAKEUP, zaman, p)
                }
                kurulan++
            }
        } catch (e: Exception) {
            android.util.Log.w("5e5", "Alarm kurulamadı", e)
        }
    }

    fun kanalAc(c: Context) {
        val yonetici = c.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        val kanalSinifi = Class.forName("android.app.NotificationChannel")
        val kanal = kanalSinifi
            .getConstructor(String::class.java, CharSequence::class.java, Int::class.javaPrimitiveType)
            .newInstance(KANAL, "Namaz vakitleri", 4)
        NotificationManager::class.java
            .getMethod("createNotificationChannel", kanalSinifi)
            .invoke(yonetici, kanal)
    }

    // Android 8+ bildirim kanalı. Derleme kütüphanesi eski olduğu için yansıtma ile çağrılır.
    fun goster(c: Context, kimlik: Int, baslik: String, metin: String) {
        val yonetici = c.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        try {
            kanalAc(c)

            val kurucu = Notification.Builder(c)
            Notification.Builder::class.java
                .getMethod("setChannelId", String::class.java)
                .invoke(kurucu, KANAL)
            val ac = PendingIntent.getActivity(
                c, 0, Intent(c, MainActivity::class.java),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            kurucu.setSmallIcon(R.drawable.bildirim)
                .setContentTitle(baslik)
                .setContentText(metin)
                .setContentIntent(ac)
                .setAutoCancel(true)
            yonetici.notify(if (kimlik % 2 == 0) 1 else 2, kurucu.build())
        } catch (e: Exception) {
            android.util.Log.w("5e5", "Bildirim gösterilemedi (SDK " + Build.VERSION.SDK_INT + ")", e)
        }
    }
}

class AlarmAlici : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        Alarmlar.goster(
            context,
            intent.getIntExtra("k", 0),
            intent.getStringExtra("b") ?: "5e5",
            intent.getStringExtra("m") ?: ""
        )
    }
}

class AcilisAlici : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        Alarmlar.kur(context)
        Titresim.kapat(context)
        Vakitler.ciz(context)
    }
}
