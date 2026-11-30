# Bilgisayar Toplama Sihirbazı

Uyumluluk kontrollü PC toplama sihirbazı; tablet ve oyun konsolu karşılaştırması; toplanan PC ya da seçilen konsolda oyunların çalışıp çalışmadığı.

- Bağımlılık yok: `index.html` dosyasını açın ya da herhangi bir statik sunucuyla yayınlayın (GitHub Pages uygundur).
- Ürün, fiyat ve oyun verileri `data.js` içindedir. Fiyatlar temsilidir.
- Mobil ve tablet uyumludur.

## Yeni ürün ekleme
`updates.json` dosyasına yeni parçaları, tabletleri, konsolları veya oyunları ekleyin ve `version` değerini bir artırın. Kullanıcılar "Güncellemeleri Kontrol Et" butonuna bastığında yeni ürünler "YENİ" etiketiyle seçimlere eklenir.

Gerçek mağaza fiyatı için ürüne `"sources": [{ "store": "Hepsiburada", "price": 12345, "url": "..." }]` ekleyin; en düşük fiyat ve kaynağı gösterilir. Kaynak yoksa fiyat "Temsili" olarak işaretlenir ve mağaza arama bağlantıları sunulur.
