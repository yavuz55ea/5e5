// ============================================================
//  KULLANICI SÖZLEŞMESİ — metni buradan değiştirebilirsin.
//  Yalnız tırnak içindeki yazıları değiştir; tırnakları ve virgülleri silme.
//  Metnin içinde kesme işareti için ’ kullan (düz ' işareti dosyayı bozar).
//  Metni önemli ölçüde değiştirirsen "surum" sayısını 1 artır:
//  herkese yeniden sorulur.
// ============================================================
window.SOZLESME = {
  surum: 1,
  baslik: 'Kullanıcı Sözleşmesi',
  metin: [
    'Onay verirsen şu bilgiler uygulamanın sahibine görünür: yazdığın ad ve kullanıcı adı, telefon modelin, uygulamayı ne kadar kullandığın.',
    'Şunlar gönderilmez: namaz takibin, kaza borcun, oruç kayıtların, özel hâl günlerin, kişisel notların ve konumun.',
    'Amaç, Verilerinizin kaybolması halinde sizlere kolayca sağlamak ve verdiğiniz ilgi ve bilgiye göre uygulamayı daha iyi hale getirmek. Bilgiler Supabase sunucusunda tutulur; sunucu yurt dışında olabilir.',
    'Onay vermek zorunda değilsin, vermezsen de uygulamanın tamamını kullanabilirsin. Ayarlar’dan istediğin zaman onayını geri çekip bilgilerini silebilirsin.'
  ],
  onayYazisi: 'Metni okudum, bu bilgilerin uygulama sahibine gönderilmesini kabul ediyorum.',
  kabul: 'Kabul ediyorum',
  ret: 'İstemiyorum'
};
