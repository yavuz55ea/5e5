package com.bes.app

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.media.AudioManager

// Namazda telefonu geçici olarak titreşime alır, süre bitince sesi geri açar.
object Titresim {
    private fun ayar(c: Context) = c.getSharedPreferences("titresim", Context.MODE_PRIVATE)

    fun ac(c: Context, dakika: Int): Boolean {
        val ses = c.getSystemService(Context.AUDIO_SERVICE) as AudioManager
        if (ses.ringerMode != AudioManager.RINGER_MODE_NORMAL) return false
        try {
            ses.ringerMode = AudioManager.RINGER_MODE_VIBRATE
        } catch (e: SecurityException) {
            return false
        }
        ayar(c).edit().putBoolean("acik", true).apply()
        val niyet = PendingIntent.getBroadcast(
            c, 900, Intent(c, SesAlici::class.java),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        (c.getSystemService(Context.ALARM_SERVICE) as AlarmManager).setAndAllowWhileIdle(
            AlarmManager.RTC_WAKEUP, System.currentTimeMillis() + dakika * 60_000L, niyet
        )
        return true
    }

    // Yalnız bizim aldığımız titreşim geri alınır; kişi kendisi değiştirdiyse dokunulmaz
    fun kapat(c: Context) {
        if (!ayar(c).getBoolean("acik", false)) return
        ayar(c).edit().putBoolean("acik", false).apply()
        val ses = c.getSystemService(Context.AUDIO_SERVICE) as AudioManager
        try {
            if (ses.ringerMode == AudioManager.RINGER_MODE_VIBRATE) ses.ringerMode = AudioManager.RINGER_MODE_NORMAL
        } catch (e: SecurityException) {
        }
    }
}

class SesAlici : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) = Titresim.kapat(context)
}
