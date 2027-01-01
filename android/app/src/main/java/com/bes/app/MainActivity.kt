package com.bes.app

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.util.Base64
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast

private const val KAYDET = 1
private const val SEC = 2
private const val KOK = "file:///android_asset/www/"

class MainActivity : Activity() {
    private lateinit var web: WebView
    private var bekleyen: ByteArray? = null
    private var dosyaSonucu: ValueCallback<Array<Uri>>? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        web = WebView(this)
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.settings.allowContentAccess = false
        web.settings.allowFileAccess = false
        web.addJavascriptInterface(Kopru(), "BESAndroid")

        web.setWebViewClient(object : WebViewClient() {
            // Uygulamanın kendi sayfaları içeride; diğer her bağlantı tarayıcıda açılır.
            @Suppress("OverridingDeprecatedMember", "DEPRECATION")
            override fun shouldOverrideUrlLoading(view: WebView, url: String): Boolean {
                if (url.startsWith(KOK)) return false
                if (url.startsWith("https://")) {
                    try {
                        startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
                    } catch (e: Exception) {
                        bildir("Bağlantı açılamadı.")
                    }
                }
                return true
            }
        })

        web.setWebChromeClient(object : WebChromeClient() {
            override fun onShowFileChooser(
                view: WebView,
                callback: ValueCallback<Array<Uri>>,
                params: FileChooserParams
            ): Boolean {
                dosyaSonucu?.onReceiveValue(null)
                dosyaSonucu = callback
                val i = Intent(Intent.ACTION_GET_CONTENT)
                i.type = "*/*"
                i.addCategory(Intent.CATEGORY_OPENABLE)
                return try {
                    startActivityForResult(i, SEC)
                    true
                } catch (e: Exception) {
                    dosyaSonucu = null
                    false
                }
            }
        })

        setContentView(web)
        if (savedInstanceState == null || web.restoreState(savedInstanceState) == null) {
            web.loadUrl(KOK + "index.html")
        }
    }

    inner class Kopru {
        @JavascriptInterface
        fun alarmKur(liste: String) {
            Alarmlar.kaydet(applicationContext, liste)
        }

        @JavascriptInterface
        fun widgetKur(veri: String) {
            Vakitler.kaydet(applicationContext, veri)
        }

        // Namaz bildiriminin telefondaki ses ayarını açar.
        @JavascriptInterface
        fun titresim(dakika: Int): Boolean = Titresim.ac(applicationContext, dakika.coerceIn(1, 60))

        @JavascriptInterface
        fun sesAyari() {
            runOnUiThread {
                try {
                    Alarmlar.kanalAc(applicationContext)
                    val i = Intent("android.settings.CHANNEL_NOTIFICATION_SETTINGS")
                    i.putExtra("android.provider.extra.APP_PACKAGE", packageName)
                    i.putExtra("android.provider.extra.CHANNEL_ID", "vakit")
                    startActivity(i)
                } catch (e: Exception) {
                    Toast.makeText(this@MainActivity, "Telefon ayarlarından 5e5 bildirimlerini aç", Toast.LENGTH_LONG).show()
                }
            }
        }

        @JavascriptInterface
        fun alarmSaat(saat: Int, dakika: Int) {
            runOnUiThread {
                try {
                    startActivity(Intent(android.provider.AlarmClock.ACTION_SET_ALARM)
                        .putExtra(android.provider.AlarmClock.EXTRA_HOUR, saat)
                        .putExtra(android.provider.AlarmClock.EXTRA_MINUTES, dakika)
                        .putExtra(android.provider.AlarmClock.EXTRA_MESSAGE, "Sabah namazı"))
                } catch (e: Exception) { }
            }
        }

        @JavascriptInterface
        fun model(): String = Build.MANUFACTURER + " " + Build.MODEL

        @JavascriptInterface
        fun oku(metin: String) {
            runOnUiThread { soyle(metin.take(1500)) }
        }

        @JavascriptInterface
        fun izinIste() {
            // Android 13 ve üstünde bildirim için kullanıcıdan izin istenir.
            if (Build.VERSION.SDK_INT >= 33) {
                runOnUiThread { requestPermissions(arrayOf("android.permission.POST_NOTIFICATIONS"), 3) }
            }
        }

        @JavascriptInterface
        fun kaydet(ad: String, tur: String, veri: String) {
            val baytlar = Base64.decode(veri, Base64.DEFAULT)
            runOnUiThread {
                bekleyen = baytlar
                val i = Intent(Intent.ACTION_CREATE_DOCUMENT)
                i.addCategory(Intent.CATEGORY_OPENABLE)
                i.type = tur.substringBefore(';')
                i.putExtra(Intent.EXTRA_TITLE, ad)
                try {
                    startActivityForResult(i, KAYDET)
                } catch (e: Exception) {
                    bildir("Dosya kaydedilemedi.")
                }
            }
        }
    }

    private fun bildir(metin: String) {
        Toast.makeText(this, metin, Toast.LENGTH_LONG).show()
    }

    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        val uri = if (resultCode == RESULT_OK) data?.data else null
        if (requestCode == SEC) {
            dosyaSonucu?.onReceiveValue(if (uri == null) null else arrayOf(uri))
            dosyaSonucu = null
        }
        if (requestCode == KAYDET) {
            val veri = bekleyen
            bekleyen = null
            if (uri != null && veri != null) {
                try {
                    val cikis = contentResolver.openOutputStream(uri)!!
                    try {
                        cikis.write(veri)
                    } finally {
                        cikis.close()
                    }
                    bildir("Kaydedildi.")
                } catch (e: Exception) {
                    bildir("Dosya kaydedilemedi.")
                }
            }
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        web.saveState(outState)
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (web.canGoBack()) web.goBack() else super.onBackPressed()
    }
    private var tts: android.speech.tts.TextToSpeech? = null

    private fun soyle(metin: String) {
        val dil = if (metin.any { it in '\u0600'..'\u06FF' }) java.util.Locale("ar") else java.util.Locale("tr", "TR")
        val t = tts
        if (t != null) {
            t.language = dil
            t.speak(metin, android.speech.tts.TextToSpeech.QUEUE_FLUSH, null, "5e5")
        } else {
            tts = android.speech.tts.TextToSpeech(this) { durum ->
                if (durum == android.speech.tts.TextToSpeech.SUCCESS) soyle(metin)
            }
        }
    }

    override fun onDestroy() {
        tts?.shutdown()
        super.onDestroy()
    }
}
