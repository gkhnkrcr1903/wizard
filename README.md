# Bilgisayar Toplama Sihirbazı

Uyumluluk kontrollü PC toplama sihirbazı; tablet ve oyun konsolu karşılaştırması; toplanan PC ya da seçilen konsolda oyunların çalışıp çalışmadığı.

- Bağımlılık yok: `index.html` dosyasını açın ya da herhangi bir statik sunucuyla yayınlayın (GitHub Pages uygundur).
- Ürün, fiyat ve oyun verileri `data.js` içindedir. Fiyatlar temsilidir.
- Mobil ve tablet uyumludur.

## Güncelleme sistemi (`updates.json`)
"Güncellemeleri Kontrol Et" butonu bu dosyayı okur (site üzerinden; olmazsa GitHub'daki kopyadan). Dosyayı düzenleyip `version` değerini **bir artırın**; kullanıcılar butona bastığında değişiklikler uygulanır ve yeni ürünler "YENİ" etiketiyle görünür.

| Anahtar | Ne yapar |
|---|---|
| `parts.cpu`, `parts.motherboard`, `parts.ram`, `parts.gpu`, `parts.storage`, `parts.cooler`, `parts.case`, `parts.psu`, `parts.monitor`, `parts.os` | PC parçası ekler (`id` ile) ya da var olanı günceller |
| `perf` | İşlemci / ekran kartı performans puanı (0-100) |
| `tablets`, `consoles`, `speakers`, `accessories`, `games` | Ürün/oyun ekler (`name` ile) ya da var olanı günceller |
| `presets` | Hazır sistem ekler/günceller (`id` ile) |
| `consoleGames` | Oyunların konsollardaki çalışma bilgisi |
| `prices` | Mağaza fiyatları: `{ "<parça id veya ürün adı>": [{ "store", "price", "date", "url" }] }`. En düşük fiyat ve kaynağı gösterilir, toplamlar buna göre hesaplanır |
| `remove` | Satıştan kalkan ürünleri listeden çıkarır (id veya ad) |

Not: Buton fiyatları mağazalardan kendisi çekmez (mağaza siteleri tarayıcıdan okumaya izin vermez). Fiyatlar `prices` bölümüne yazılarak güncellenir; kaynağı olmayan fiyatlar "Tahmini" olarak işaretlenir.
