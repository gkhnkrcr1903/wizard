// Fiyatlar temsilidir (TL). Gerçek fiyatlar için güncelleyin.
const PARTS = {
  cpu: [
    { id: "r5-7600", name: "AMD Ryzen 5 7600", socket: "AM5", tdp: 65, price: 7500 },
    { id: "r7-7800x3d", name: "AMD Ryzen 7 7800X3D", socket: "AM5", tdp: 120, price: 15500 },
    { id: "r9-9950x", name: "AMD Ryzen 9 9950X", socket: "AM5", tdp: 170, price: 24000 },
    { id: "r5-5600", name: "AMD Ryzen 5 5600", socket: "AM4", tdp: 65, price: 4200 },
    { id: "i5-14400f", name: "Intel Core i5-14400F", socket: "LGA1700", tdp: 65, price: 6800 },
    { id: "i7-14700k", name: "Intel Core i7-14700K", socket: "LGA1700", tdp: 125, price: 14500 },
    { id: "u7-265k", name: "Intel Core Ultra 7 265K", socket: "LGA1851", tdp: 125, price: 15000 },
  ],
  motherboard: [
    { id: "b650", name: "MSI B650 Tomahawk WiFi", socket: "AM5", ram: "DDR5", form: "ATX", price: 8500 },
    { id: "b650m", name: "Gigabyte B650M DS3H", socket: "AM5", ram: "DDR5", form: "mATX", price: 5200 },
    { id: "x870e", name: "ASUS ROG Strix X870E-E", socket: "AM5", ram: "DDR5", form: "ATX", price: 18000 },
    { id: "b550", name: "ASUS TUF B550-Plus", socket: "AM4", ram: "DDR4", form: "ATX", price: 4500 },
    { id: "b760", name: "MSI PRO B760M-A DDR4", socket: "LGA1700", ram: "DDR4", form: "mATX", price: 4300 },
    { id: "z790", name: "ASUS Prime Z790-P", socket: "LGA1700", ram: "DDR5", form: "ATX", price: 8200 },
    { id: "z890", name: "MSI Z890 Gaming Plus", socket: "LGA1851", ram: "DDR5", form: "ATX", price: 10500 },
    { id: "b650itx", name: "ASUS ROG Strix B650E-I", socket: "AM5", ram: "DDR5", form: "ITX", price: 11000 },
  ],
  ram: [
    { id: "d4-16", name: "Kingston Fury 16GB (2x8) DDR4 3200", ram: "DDR4", price: 1500 },
    { id: "d4-32", name: "Corsair Vengeance 32GB (2x16) DDR4 3600", ram: "DDR4", price: 2800 },
    { id: "d5-32", name: "G.Skill Flare X5 32GB (2x16) DDR5 6000", ram: "DDR5", price: 4200 },
    { id: "d5-64", name: "Corsair Vengeance 64GB (2x32) DDR5 6000", ram: "DDR5", price: 8000 },
  ],
  gpu: [
    { id: "rtx5060", name: "NVIDIA RTX 5060 8GB", tdp: 145, length: 240, price: 12500 },
    { id: "rtx5070", name: "NVIDIA RTX 5070 12GB", tdp: 250, length: 300, price: 24000 },
    { id: "rtx5080", name: "NVIDIA RTX 5080 16GB", tdp: 360, length: 340, price: 48000 },
    { id: "rtx5090", name: "NVIDIA RTX 5090 32GB", tdp: 575, length: 360, price: 95000 },
    { id: "rx9060xt", name: "AMD RX 9060 XT 16GB", tdp: 160, length: 250, price: 15000 },
    { id: "rx9070xt", name: "AMD RX 9070 XT 16GB", tdp: 304, length: 320, price: 28000 },
  ],
  storage: [
    { id: "ssd1", name: "Samsung 990 EVO Plus 1TB NVMe", price: 3200 },
    { id: "ssd2", name: "WD Black SN850X 2TB NVMe", price: 6000 },
    { id: "ssd4", name: "Samsung 990 Pro 4TB NVMe", price: 12500 },
  ],
  cooler: [
    { id: "stock-air", name: "DeepCool AK400", sockets: ["AM4", "AM5", "LGA1700", "LGA1851"], maxTdp: 180, height: 155, price: 1300 },
    { id: "nh-d15", name: "Noctua NH-D15 G2", sockets: ["AM4", "AM5", "LGA1700", "LGA1851"], maxTdp: 250, height: 168, price: 5500 },
    { id: "aio240", name: "Arctic Liquid Freezer III 240", sockets: ["AM4", "AM5", "LGA1700", "LGA1851"], maxTdp: 250, height: 0, price: 3500 },
    { id: "aio360", name: "NZXT Kraken 360", sockets: ["AM5", "LGA1700", "LGA1851"], maxTdp: 300, height: 0, price: 7000 },
  ],
  case: [
    { id: "h5", name: "NZXT H5 Flow (ATX)", forms: ["ATX", "mATX", "ITX"], maxGpu: 365, maxCooler: 165, price: 3800 },
    { id: "o11", name: "Lian Li O11 Dynamic EVO (ATX)", forms: ["ATX", "mATX", "ITX"], maxGpu: 420, maxCooler: 167, price: 6500 },
    { id: "mini", name: "Cooler Master Q300L (mATX)", forms: ["mATX", "ITX"], maxGpu: 360, maxCooler: 157, price: 1800 },
    { id: "itx", name: "Fractal Terra (ITX)", forms: ["ITX"], maxGpu: 322, maxCooler: 77, price: 7000 },
  ],
  psu: [
    { id: "550", name: "Corsair CX550 550W Bronze", watt: 550, price: 2200 },
    { id: "750", name: "Corsair RM750e 750W Gold", watt: 750, price: 3800 },
    { id: "850", name: "Seasonic Focus GX-850 Gold", watt: 850, price: 4800 },
    { id: "1000", name: "be quiet! Dark Power 13 1000W", watt: 1000, price: 9000 },
    { id: "1200", name: "ASUS ROG Thor 1200W Platinum", watt: 1200, price: 14000 },
  ],
};

PARTS.monitor = [
  { id: "m24-1080", name: "AOC 24G2SP 24\" 1080p 165Hz IPS", res: "1080p", hz: 165, size: 24, minGpu: 30, price: 4500 },
  { id: "m27-1440", name: "MSI MAG 274QRF 27\" 1440p 180Hz IPS", res: "1440p", hz: 180, size: 27, minGpu: 50, price: 8000 },
  { id: "m27-oled", name: "LG UltraGear 27GS95QE 27\" 1440p 240Hz OLED", res: "1440p", hz: 240, size: 27, minGpu: 68, price: 22000 },
  { id: "m32-4k", name: "Gigabyte M32U 32\" 4K 144Hz IPS", res: "4K", hz: 144, size: 32, minGpu: 75, price: 16000 },
  { id: "m34-uw", name: "Samsung Odyssey G5 34\" UWQHD 165Hz", res: "3440x1440", hz: 165, size: 34, minGpu: 60, price: 11000 },
];
PARTS.os = [
  { id: "none", name: "İşletim sistemi yok (FreeDOS)", type: "—", price: 0 },
  { id: "win11-home", name: "Windows 11 Home (dijital lisans)", type: "Windows", price: 4500 },
  { id: "win11-pro", name: "Windows 11 Pro (dijital lisans)", type: "Windows", price: 7500 },
  { id: "linux", name: "Linux (Ubuntu / Fedora / Bazzite) – ücretsiz", type: "Linux", price: 0 },
];
const STEPS = [
  { key: "cpu", label: "İşlemci" },
  { key: "motherboard", label: "Anakart" },
  { key: "ram", label: "RAM" },
  { key: "gpu", label: "Ekran Kartı" },
  { key: "storage", label: "Depolama" },
  { key: "cooler", label: "Soğutucu" },
  { key: "case", label: "Kasa" },
  { key: "psu", label: "Güç Kaynağı" },
  { key: "monitor", label: "Monitör" },
  { key: "os", label: "İşletim Sistemi" },
];

const TABLETS = [
  { name: "Apple iPad Pro 13\" (M5)", Ekran: "13\" OLED 120Hz", İşlemci: "Apple M5", RAM: "12 GB", Depolama: "256 GB", Pil: "~10 saat", "Kalem": "Pencil Pro", Ağırlık: "579 g", Fiyat: 62000 },
  { name: "Apple iPad Air 11\" (M3)", Ekran: "11\" LCD 60Hz", İşlemci: "Apple M3", RAM: "8 GB", Depolama: "128 GB", Pil: "~10 saat", "Kalem": "Pencil Pro", Ağırlık: "460 g", Fiyat: 30000 },
  { name: "Samsung Galaxy Tab S10 Ultra", Ekran: "14.6\" AMOLED 120Hz", İşlemci: "Dimensity 9300+", RAM: "12 GB", Depolama: "256 GB", Pil: "11200 mAh", "Kalem": "S Pen (dahil)", Ağırlık: "718 g", Fiyat: 48000 },
  { name: "Samsung Galaxy Tab S10 FE", Ekran: "10.9\" LCD 90Hz", İşlemci: "Exynos 1580", RAM: "8 GB", Depolama: "128 GB", Pil: "8000 mAh", "Kalem": "S Pen (dahil)", Ağırlık: "497 g", Fiyat: 19000 },
  { name: "Xiaomi Pad 7 Pro", Ekran: "11.2\" LCD 144Hz", İşlemci: "Snapdragon 8s Gen 3", RAM: "8 GB", Depolama: "256 GB", Pil: "8850 mAh", "Kalem": "Opsiyonel", Ağırlık: "500 g", Fiyat: 18000 },
  { name: "Lenovo Tab P12", Ekran: "12.7\" LCD 60Hz", İşlemci: "Dimensity 7050", RAM: "8 GB", Depolama: "128 GB", Pil: "10200 mAh", "Kalem": "Tab Pen Plus", Ağırlık: "615 g", Fiyat: 13000 },
];

const CONSOLES = [
  { name: "PlayStation 5 Pro", Çözünürlük: "4K / 8K destek", GPU: "~16.7 TFLOPS", Depolama: "2 TB SSD", "Disk Sürücü": "Opsiyonel", "Taşınabilir": "Hayır", "Abonelik": "PS Plus", Fiyat: 38000 },
  { name: "PlayStation 5 Slim", Çözünürlük: "4K", GPU: "10.3 TFLOPS", Depolama: "1 TB SSD", "Disk Sürücü": "Var", "Taşınabilir": "Hayır", "Abonelik": "PS Plus", Fiyat: 25000 },
  { name: "Xbox Series X", Çözünürlük: "4K", GPU: "12 TFLOPS", Depolama: "1 TB SSD", "Disk Sürücü": "Var", "Taşınabilir": "Hayır", "Abonelik": "Game Pass", Fiyat: 27000 },
  { name: "Xbox Series S", Çözünürlük: "1440p", GPU: "4 TFLOPS", Depolama: "512 GB SSD", "Disk Sürücü": "Yok", "Taşınabilir": "Hayır", "Abonelik": "Game Pass", Fiyat: 14000 },
  { name: "Nintendo Switch 2", Çözünürlük: "1080p el / 4K TV", GPU: "NVIDIA özel", Depolama: "256 GB", "Disk Sürücü": "Kartuş", "Taşınabilir": "Evet", "Abonelik": "Switch Online", Fiyat: 20000 },
  { name: "Steam Deck OLED", Çözünürlük: "800p el", GPU: "1.6 TFLOPS", Depolama: "512 GB SSD", "Disk Sürücü": "Yok", "Taşınabilir": "Evet", "Abonelik": "Yok (Steam)", Fiyat: 22000 },
];

// Performans puanları (göreli, 0-100) — oyun gereksinim karşılaştırması için
const PERF = {
  "r5-5600": 45, "i5-14400f": 60, "r5-7600": 62, "i7-14700k": 82, "u7-265k": 84, "r7-7800x3d": 90, "r9-9950x": 92,
  "rtx5060": 45, "rx9060xt": 50, "rtx5070": 68, "rx9070xt": 75, "rtx5080": 88, "rtx5090": 100,
};
// Oyun sistem gereksinimleri: cpu/gpu = gereken puan, ram = GB
const GAMES = [
  { name: "Cyberpunk 2077", min: { cpu: 40, gpu: 30, ram: 12 }, rec: { cpu: 60, gpu: 60, ram: 16 }, ultra: { cpu: 80, gpu: 88, ram: 32 } },
  { name: "GTA V Enhanced", min: { cpu: 30, gpu: 25, ram: 8 }, rec: { cpu: 45, gpu: 45, ram: 16 }, ultra: { cpu: 60, gpu: 68, ram: 16 } },
  { name: "Black Myth: Wukong", min: { cpu: 40, gpu: 40, ram: 16 }, rec: { cpu: 60, gpu: 65, ram: 16 }, ultra: { cpu: 80, gpu: 95, ram: 32 } },
  { name: "Counter-Strike 2", min: { cpu: 30, gpu: 20, ram: 8 }, rec: { cpu: 55, gpu: 40, ram: 16 }, ultra: { cpu: 85, gpu: 60, ram: 16 } },
  { name: "Elden Ring", min: { cpu: 35, gpu: 30, ram: 12 }, rec: { cpu: 45, gpu: 45, ram: 16 }, ultra: { cpu: 60, gpu: 68, ram: 16 } },
  { name: "Microsoft Flight Simulator 2024", min: { cpu: 45, gpu: 40, ram: 16 }, rec: { cpu: 65, gpu: 65, ram: 32 }, ultra: { cpu: 90, gpu: 95, ram: 64 } },
  { name: "Valorant", min: { cpu: 20, gpu: 15, ram: 4 }, rec: { cpu: 35, gpu: 25, ram: 8 }, ultra: { cpu: 60, gpu: 45, ram: 16 } },
  { name: "Battlefield 6", min: { cpu: 40, gpu: 35, ram: 16 }, rec: { cpu: 60, gpu: 60, ram: 16 }, ultra: { cpu: 82, gpu: 85, ram: 32 } },
];

// Konsollarda oyun desteği: null = mevcut değil, metin = çalışma şekli
const CONSOLE_GAMES = {
  "Cyberpunk 2077":        { "PlayStation 5 Pro": "4K (PSSR) 60fps", "PlayStation 5 Slim": "1440p 60fps", "Xbox Series X": "1440p 60fps", "Xbox Series S": "1080p 30fps", "Nintendo Switch 2": "1080p 30fps", "Steam Deck OLED": "800p 30fps (düşük)" },
  "GTA V Enhanced":        { "PlayStation 5 Pro": "4K 60fps", "PlayStation 5 Slim": "4K 30 / 1440p 60fps", "Xbox Series X": "4K 30 / 1440p 60fps", "Xbox Series S": "1080p 60fps", "Nintendo Switch 2": null, "Steam Deck OLED": "800p 50-60fps" },
  "Black Myth: Wukong":    { "PlayStation 5 Pro": "4K (upscale) 60fps", "PlayStation 5 Slim": "1440p 30-60fps", "Xbox Series X": "1440p 30-60fps", "Xbox Series S": "900p 30fps", "Nintendo Switch 2": null, "Steam Deck OLED": "800p 30fps (düşük)" },
  "Counter-Strike 2":      { "PlayStation 5 Pro": null, "PlayStation 5 Slim": null, "Xbox Series X": null, "Xbox Series S": null, "Nintendo Switch 2": null, "Steam Deck OLED": "800p 60-90fps" },
  "Elden Ring":            { "PlayStation 5 Pro": "4K 60fps", "PlayStation 5 Slim": "1440p 60fps", "Xbox Series X": "1440p 60fps", "Xbox Series S": "1080p 60fps", "Nintendo Switch 2": "1080p 30fps (Tarnished Edition)", "Steam Deck OLED": "800p 30-40fps" },
  "Microsoft Flight Simulator 2024": { "PlayStation 5 Pro": "4K 30fps", "PlayStation 5 Slim": "1440p 30fps", "Xbox Series X": "4K 30fps", "Xbox Series S": "1080p 30fps", "Nintendo Switch 2": null, "Steam Deck OLED": "800p 20-30fps (düşük)" },
  "Valorant":              { "PlayStation 5 Pro": "4K 120fps", "PlayStation 5 Slim": "4K 120fps", "Xbox Series X": "4K 120fps", "Xbox Series S": "1080p 120fps", "Nintendo Switch 2": null, "Steam Deck OLED": null },
  "Battlefield 6":         { "PlayStation 5 Pro": "4K (PSSR) 60fps", "PlayStation 5 Slim": "1440p 60fps", "Xbox Series X": "1440p 60fps", "Xbox Series S": "1080p 30-60fps", "Nintendo Switch 2": null, "Steam Deck OLED": null },
};

// Fiyat kaynakları: ürün adıyla arama bağlantısı üretilir.
// Bir ürüne sources: [{ store: "Hepsiburada", price: 12345, url: "..." }] eklenirse gerçek mağaza fiyatı gösterilir.
const STORES = [
  { store: "Akakçe", url: q => "https://www.akakce.com/arama/?q=" + encodeURIComponent(q) },
  { store: "Cimri", url: q => "https://www.cimri.com/arama?q=" + encodeURIComponent(q) },
  { store: "Hepsiburada", url: q => "https://www.hepsiburada.com/ara?q=" + encodeURIComponent(q) },
  { store: "Amazon TR", url: q => "https://www.amazon.com.tr/s?k=" + encodeURIComponent(q) },
  { store: "Trendyol", url: q => "https://www.trendyol.com/sr?q=" + encodeURIComponent(q) },
];

const SPEAKERS = [
  { name: "JBL Charge 5", Güç: "40 W", Pil: "20 saat", "Su Dayanıklılığı": "IP67", Bluetooth: "5.1", "Stereo Eşleme": "PartyBoost", Powerbank: "Var", Ağırlık: "960 g", Fiyat: 6000 },
  { name: "JBL Flip 6", Güç: "30 W", Pil: "12 saat", "Su Dayanıklılığı": "IP67", Bluetooth: "5.1", "Stereo Eşleme": "PartyBoost", Powerbank: "Yok", Ağırlık: "550 g", Fiyat: 4200 },
  { name: "Sony ULT Field 1", Güç: "—", Pil: "12 saat", "Su Dayanıklılığı": "IP67", Bluetooth: "5.3", "Stereo Eşleme": "Var", Powerbank: "Yok", Ağırlık: "650 g", Fiyat: 4500 },
  { name: "Bose SoundLink Flex (2. nesil)", Güç: "—", Pil: "12 saat", "Su Dayanıklılığı": "IP67", Bluetooth: "5.3", "Stereo Eşleme": "Var", Powerbank: "Yok", Ağırlık: "600 g", Fiyat: 6500 },
  { name: "Marshall Emberton III", Güç: "38 W", Pil: "32+ saat", "Su Dayanıklılığı": "IP67", Bluetooth: "5.3 (LE Audio)", "Stereo Eşleme": "Auracast", Powerbank: "Yok", Ağırlık: "680 g", Fiyat: 7500 },
  { name: "Anker Soundcore Motion 300", Güç: "30 W", Pil: "13 saat", "Su Dayanıklılığı": "IPX7", Bluetooth: "5.3 (LDAC)", "Stereo Eşleme": "Var", Powerbank: "Yok", Ağırlık: "770 g", Fiyat: 3500 },
  { name: "Ultimate Ears BOOM 4", Güç: "—", Pil: "15 saat", "Su Dayanıklılığı": "IP67", Bluetooth: "5.x", "Stereo Eşleme": "PartyUp", Powerbank: "Yok", Ağırlık: "680 g", Fiyat: 6000 },
];


// ===== Eski nesil ürünler (2. el / stok fiyatları tahminidir) =====
for (const c of CONSOLES) c.Nesil ??= "Güncel";
for (const sp of SPEAKERS) sp.Nesil ??= "Güncel";
CONSOLES.push(
  { name: "PlayStation 5 (Standart, disk)", Nesil: "Önceki", Çözünürlük: "4K", GPU: "10.3 TFLOPS", Depolama: "825 GB SSD", "Disk Sürücü": "Var", "Taşınabilir": "Hayır", "Abonelik": "PS Plus", Fiyat: 22000 },
  { name: "PlayStation 4 Pro", Nesil: "Eski", Çözünürlük: "4K (checkerboard)", GPU: "4.2 TFLOPS", Depolama: "1 TB HDD", "Disk Sürücü": "Var", "Taşınabilir": "Hayır", "Abonelik": "PS Plus", Fiyat: 11000 },
  { name: "PlayStation 4 Slim", Nesil: "Eski", Çözünürlük: "1080p", GPU: "1.84 TFLOPS", Depolama: "500 GB HDD", "Disk Sürücü": "Var", "Taşınabilir": "Hayır", "Abonelik": "PS Plus", Fiyat: 7500 },
  { name: "Xbox One X", Nesil: "Eski", Çözünürlük: "4K", GPU: "6 TFLOPS", Depolama: "1 TB HDD", "Disk Sürücü": "Var", "Taşınabilir": "Hayır", "Abonelik": "Game Pass", Fiyat: 9500 },
  { name: "Xbox One S", Nesil: "Eski", Çözünürlük: "1080p (4K video)", GPU: "1.4 TFLOPS", Depolama: "1 TB HDD", "Disk Sürücü": "Var", "Taşınabilir": "Hayır", "Abonelik": "Game Pass", Fiyat: 6000 },
  { name: "Nintendo Switch OLED", Nesil: "Önceki", Çözünürlük: "720p el / 1080p TV", GPU: "NVIDIA Tegra X1", Depolama: "64 GB", "Disk Sürücü": "Kartuş", "Taşınabilir": "Evet", "Abonelik": "Switch Online", Fiyat: 13000 },
  { name: "Nintendo Switch Lite", Nesil: "Önceki", Çözünürlük: "720p el", GPU: "NVIDIA Tegra X1", Depolama: "32 GB", "Disk Sürücü": "Kartuş", "Taşınabilir": "Evet (yalnız el)", "Abonelik": "Switch Online", Fiyat: 8000 },
);
SPEAKERS.push(
  { name: "JBL Charge 4", Nesil: "Eski", Güç: "30 W", Pil: "20 saat", "Su Dayanıklılığı": "IPX7", Bluetooth: "4.2", "Stereo Eşleme": "JBL Connect+", Powerbank: "Var", Ağırlık: "965 g", Fiyat: 3800 },
  { name: "JBL Flip 5", Nesil: "Eski", Güç: "20 W", Pil: "12 saat", "Su Dayanıklılığı": "IPX7", Bluetooth: "4.2", "Stereo Eşleme": "PartyBoost", Powerbank: "Yok", Ağırlık: "540 g", Fiyat: 2900 },
  { name: "JBL Xtreme 3", Nesil: "Önceki", Güç: "100 W", Pil: "15 saat", "Su Dayanıklılığı": "IP67", Bluetooth: "5.1", "Stereo Eşleme": "PartyBoost", Powerbank: "Var", Ağırlık: "1.97 kg", Fiyat: 9500 },
  { name: "Ultimate Ears BOOM 3", Nesil: "Eski", Güç: "—", Pil: "15 saat", "Su Dayanıklılığı": "IP67", Bluetooth: "4.2", "Stereo Eşleme": "PartyUp", Powerbank: "Yok", Ağırlık: "608 g", Fiyat: 4000 },
  { name: "Sony SRS-XB33", Nesil: "Eski", Güç: "—", Pil: "24 saat", "Su Dayanıklılığı": "IP67", Bluetooth: "5.0", "Stereo Eşleme": "Party Connect", Powerbank: "Yok", Ağırlık: "1.1 kg", Fiyat: 3500 },
  { name: "Bose SoundLink Flex (1. nesil)", Nesil: "Önceki", Güç: "—", Pil: "12 saat", "Su Dayanıklılığı": "IP67", Bluetooth: "4.2", "Stereo Eşleme": "Var", Powerbank: "Yok", Ağırlık: "600 g", Fiyat: 4500 },
  { name: "Marshall Emberton II", Nesil: "Önceki", Güç: "20 W", Pil: "30+ saat", "Su Dayanıklılığı": "IP67", Bluetooth: "5.1", "Stereo Eşleme": "Stack Mode", Powerbank: "Yok", Ağırlık: "700 g", Fiyat: 5000 },
  { name: "Anker Soundcore 2", Nesil: "Eski", Güç: "12 W", Pil: "24 saat", "Su Dayanıklılığı": "IPX7", Bluetooth: "5.0", "Stereo Eşleme": "Var", Powerbank: "Yok", Ağırlık: "414 g", Fiyat: 1500 },
);
// Eski konsollarda oyun desteği (null = platformda yok)
{
  const OLD = ["PlayStation 5 (Standart, disk)", "PlayStation 4 Pro", "PlayStation 4 Slim", "Xbox One X", "Xbox One S", "Nintendo Switch OLED", "Nintendo Switch Lite"];
  for (const g in CONSOLE_GAMES) for (const c of OLD) CONSOLE_GAMES[g][c] ??= null;
  const set = (g, o) => Object.assign(CONSOLE_GAMES[g], o);
  set("Cyberpunk 2077", { "PlayStation 5 (Standart, disk)": "1440p 60fps", "PlayStation 4 Pro": "1080p 30fps (zayıf)", "PlayStation 4 Slim": "900p 30fps altı (zayıf)", "Xbox One X": "1080p+ 30fps", "Xbox One S": "720p 30fps altı (zayıf)" });
  set("GTA V Enhanced", { "PlayStation 5 (Standart, disk)": "4K 30 / 1440p 60fps", "PlayStation 4 Pro": "1080p 30fps (PS4 sürümü)", "PlayStation 4 Slim": "1080p 30fps (PS4 sürümü)", "Xbox One X": "1080p+ 30fps (One sürümü)", "Xbox One S": "1080p 30fps (One sürümü)" });
  set("Black Myth: Wukong", { "PlayStation 5 (Standart, disk)": "1440p 30-60fps" });
  set("Elden Ring", { "PlayStation 5 (Standart, disk)": "1440p 60fps", "PlayStation 4 Pro": "1080p+ 30fps", "PlayStation 4 Slim": "1080p 30fps", "Xbox One X": "4K 30fps", "Xbox One S": "900p 30fps" });
  set("Microsoft Flight Simulator 2024", { "PlayStation 5 (Standart, disk)": "1440p 30fps" });
  set("Valorant", { "PlayStation 5 (Standart, disk)": "4K 120fps" });
  set("Battlefield 6", { "PlayStation 5 (Standart, disk)": "1440p 60fps" });
}

// ===== Ek tabletler (fiyatlar tahmini) =====
for (const t of TABLETS) t.Nesil ??= "Güncel";
TABLETS.push(
  { name: "Apple iPad 11\" (A16)", Nesil: "Güncel", Ekran: "11\" LCD 60Hz", İşlemci: "Apple A16", RAM: "6 GB", Depolama: "128 GB", Pil: "~10 saat", Kalem: "Pencil (USB-C)", Ağırlık: "477 g", Fiyat: 20000 },
  { name: "Samsung Galaxy Tab S10+", Nesil: "Güncel", Ekran: "12.4\" AMOLED 120Hz", İşlemci: "Dimensity 9300+", RAM: "12 GB", Depolama: "256 GB", Pil: "10090 mAh", Kalem: "S Pen (dahil)", Ağırlık: "571 g", Fiyat: 38000 },
  { name: "Samsung Galaxy Tab A9+", Nesil: "Güncel", Ekran: "11\" LCD 90Hz", İşlemci: "Snapdragon 695", RAM: "4 GB", Depolama: "64 GB", Pil: "7040 mAh", Kalem: "Yok", Ağırlık: "480 g", Fiyat: 8000 },
  { name: "Xiaomi Pad 7", Nesil: "Güncel", Ekran: "11.2\" LCD 144Hz", İşlemci: "Snapdragon 7+ Gen 3", RAM: "8 GB", Depolama: "128 GB", Pil: "8850 mAh", Kalem: "Opsiyonel", Ağırlık: "500 g", Fiyat: 14000 },
  { name: "Xiaomi Redmi Pad 2", Nesil: "Güncel", Ekran: "11\" LCD 90Hz", İşlemci: "Helio G100 Ultra", RAM: "6 GB", Depolama: "128 GB", Pil: "9000 mAh", Kalem: "Opsiyonel", Ağırlık: "510 g", Fiyat: 7500 },
  { name: "OnePlus Pad 2", Nesil: "Güncel", Ekran: "12.1\" LCD 144Hz", İşlemci: "Snapdragon 8 Gen 3", RAM: "12 GB", Depolama: "256 GB", Pil: "9510 mAh", Kalem: "Opsiyonel", Ağırlık: "584 g", Fiyat: 22000 },
  { name: "Huawei MatePad 11.5\" S", Nesil: "Güncel", Ekran: "11.5\" LCD 144Hz (PaperMatte)", İşlemci: "Kirin 9000WL", RAM: "8 GB", Depolama: "256 GB", Pil: "8800 mAh", Kalem: "M-Pencil", Ağırlık: "510 g", Fiyat: 17000 },
  { name: "Lenovo Tab M11", Nesil: "Güncel", Ekran: "11\" LCD 90Hz", İşlemci: "Helio G88", RAM: "4 GB", Depolama: "128 GB", Pil: "7040 mAh", Kalem: "Tab Pen (dahil)", Ağırlık: "465 g", Fiyat: 7000 },
  { name: "Apple iPad Pro 11\" (M4)", Nesil: "Önceki", Ekran: "11\" OLED 120Hz", İşlemci: "Apple M4", RAM: "8 GB", Depolama: "256 GB", Pil: "~10 saat", Kalem: "Pencil Pro", Ağırlık: "444 g", Fiyat: 42000 },
  { name: "Samsung Galaxy Tab S9", Nesil: "Önceki", Ekran: "11\" AMOLED 120Hz", İşlemci: "Snapdragon 8 Gen 2", RAM: "8 GB", Depolama: "128 GB", Pil: "8400 mAh", Kalem: "S Pen (dahil)", Ağırlık: "498 g", Fiyat: 24000 },
  { name: "Samsung Galaxy Tab S9 FE", Nesil: "Önceki", Ekran: "10.9\" LCD 90Hz", İşlemci: "Exynos 1380", RAM: "6 GB", Depolama: "128 GB", Pil: "8000 mAh", Kalem: "S Pen (dahil)", Ağırlık: "523 g", Fiyat: 14000 },
  { name: "Apple iPad 10. nesil", Nesil: "Eski", Ekran: "10.9\" LCD 60Hz", İşlemci: "Apple A14", RAM: "4 GB", Depolama: "64 GB", Pil: "~10 saat", Kalem: "Pencil (1. nesil/USB-C)", Ağırlık: "477 g", Fiyat: 14000 },
  { name: "Apple iPad 9. nesil", Nesil: "Eski", Ekran: "10.2\" LCD 60Hz", İşlemci: "Apple A13", RAM: "3 GB", Depolama: "64 GB", Pil: "~10 saat", Kalem: "Pencil (1. nesil)", Ağırlık: "487 g", Fiyat: 10000 },
  { name: "Samsung Galaxy Tab S8", Nesil: "Eski", Ekran: "11\" LCD 120Hz", İşlemci: "Snapdragon 8 Gen 1", RAM: "8 GB", Depolama: "128 GB", Pil: "8000 mAh", Kalem: "S Pen (dahil)", Ağırlık: "503 g", Fiyat: 15000 },
);

// ===== Hoparlör kullanım alanları =====
// Kullanım: etiketler (filtrelenebilir) · "Kimin İçin" · "Öne Çıkan"
const SPEAKER_USE = {
  "Xiaomi TV A Pro 55\" (2025)": [{ store: "Akakçe", price: 24999, date: "", url: "https://www.akakce.com/televizyon/en-ucuz-xiaomi-a-pro-4k-ultra-hd-55-140-ekran-uydu-alicili-google-smart-qled-tv-fiyati,1264365179.html" }],
  "Samsung Crystal UHD 55DU7000": [{ store: "Akakçe", price: 36100, date: "11.10.2026", url: "https://www.akakce.com/televizyon/en-ucuz-samsung-55du7000-4k-ultra-hd-55-140-ekran-uydu-alicili-smart-led-tv-fiyati,795183426.html" }],
  "TCL 65C8K QD-Mini LED": [{ store: "Akakçe", price: 113386, date: "30.10.2026", url: "https://www.akakce.com/televizyon/en-ucuz-tcl-65c8k-4k-ultra-hd-65-165-ekran-uydu-alicili-google-smart-miniled-tv-fiyati,1153511705.html" }],
  "TCL 65C7K QD-Mini LED": [{ store: "Akakçe", price: 142258, date: "06.11.2026", url: "https://www.akakce.com/televizyon/en-ucuz-tcl-65c7k-4k-ultra-hd-65-165-ekran-uydu-alicili-google-smart-miniled-tv-fiyati,1050078653.html" }],
  "LG OLED65C5 (OLED evo)": [{ store: "Akakçe (OLED65C54LA)", price: 126216, date: "", url: "https://www.akakce.com/televizyon/en-ucuz-lg-oled65c54la-4k-ultra-hd-65-165-ekran-uydu-alicili-webos-smart-oled-evo-tv-fiyati,1062998434.html" }],
  "Samsung 65S90D OLED": [{ store: "Akakçe", price: 127395, date: "27.08.2026", url: "https://www.akakce.com/televizyon/en-ucuz-samsung-65s90d-4k-ultra-hd-65-165-ekran-uydu-alicili-smart-oled-tv-fiyati,812014746.html" }],
  "JBL Charge 5": [["Plaj/Havuz", "Kamp/Doğa", "Ev partisi"], "Uzun pil + telefon şarjı isteyenler", "Powerbank özelliği, güçlü bas"],
  "JBL Flip 6": [["Plaj/Havuz", "Bisiklet/Yürüyüş", "Oda/Masa"], "Taşınabilir, dengeli ses arayanlar", "Matara boyutu, IP67"],
  "Sony ULT Field 1": [["Bisiklet/Yürüyüş", "Kamp/Doğa", "Plaj/Havuz"], "Bas seven, kompakt isteyenler", "ULT bas modu, darbe dayanımı"],
  "Bose SoundLink Flex (2. nesil)": [["Kamp/Doğa", "Bisiklet/Yürüyüş", "Oda/Masa"], "Net vokal ve sağlamlık isteyenler", "Askı halkası, suda yüzer"],
  "Marshall Emberton III": [["Oda/Masa", "Seyahat", "Kamp/Doğa"], "Tasarım ve uzun pil önemseyenler", "30+ saat pil, 360° ses"],
  "Anker Soundcore Motion 300": [["Oda/Masa", "Seyahat"], "Bütçeyle hi-fi ses arayanlar", "LDAC yüksek çözünürlüklü ses"],
  "Ultimate Ears BOOM 4": [["Plaj/Havuz", "Kamp/Doğa", "Ev partisi"], "Sert koşullar ve 360° ses", "Suda yüzer, düşmeye dayanıklı"],
  "JBL Charge 4": [["Plaj/Havuz", "Kamp/Doğa"], "Uygun fiyatlı uzun pil", "Powerbank, 20 saat pil"],
  "JBL Flip 5": [["Bisiklet/Yürüyüş", "Oda/Masa"], "Bütçe dostu taşınabilir", "Hafif, IPX7"],
  "JBL Xtreme 3": [["Ev partisi", "Plaj/Havuz", "Kamp/Doğa"], "Kalabalık ortamlar, yüksek ses", "100 W, omuz askısı"],
  "Ultimate Ears BOOM 3": [["Plaj/Havuz", "Kamp/Doğa"], "Dayanıklı 360° ses isteyenler", "Suda yüzer"],
  "Sony SRS-XB33": [["Ev partisi", "Plaj/Havuz"], "Bas ve ışık efekti sevenler", "Extra Bass, LED ışıklar"],
  "Bose SoundLink Flex (1. nesil)": [["Kamp/Doğa", "Bisiklet/Yürüyüş"], "Sağlam ve net ses", "Suda yüzer, askı halkası"],
  "Marshall Emberton II": [["Oda/Masa", "Seyahat"], "Retro tasarım sevenler", "30+ saat pil"],
  "Anker Soundcore 2": [["Oda/Masa", "Seyahat", "Duş/Banyo"], "En düşük bütçe", "24 saat pil, hafif"],
};
for (const sp of SPEAKERS) {
  const u = SPEAKER_USE[sp.name]; if (!u) continue;
  sp["Kullanım Alanı"] = u[0].join(", "); sp["Kimin İçin"] = u[1]; sp["Öne Çıkan"] = u[2]; sp.uses = u[0];
}

// ===== Konsol aksesuarları (fiyatlar tahmini) =====
// grp = platform (filtre), uses = uygun oyun tipleri (filtre)
const ACCESSORIES = [
  { name: "DualSense Kablosuz Kumanda", grp: "PlayStation", Tür: "Kumanda", Platform: "PS5 / PS5 Pro (PC uyumlu)", "Oyun Tipi": "Aksiyon, Macera, Spor, Yarış", uses: ["Aksiyon/Macera", "Spor", "Yarış"], "Öne Çıkan": "Haptik titreşim, adaptif tetikler", Fiyat: 3000 },
  { name: "DualSense Edge", grp: "PlayStation", Tür: "Pro kumanda", Platform: "PS5 / PS5 Pro (PC uyumlu)", "Oyun Tipi": "Rekabetçi FPS, Dövüş", uses: ["FPS/Rekabetçi", "Dövüş"], "Öne Çıkan": "Arka pedallar, değiştirilebilir çubuklar", Fiyat: 8500 },
  { name: "PlayStation Portal", grp: "PlayStation", Tür: "Uzaktan oynatıcı", Platform: "PS5 / PS5 Pro", "Oyun Tipi": "Tek oyunculu, Macera", uses: ["Aksiyon/Macera"], "Öne Çıkan": "PS5 oyunlarını evde başka odada oynatma", Fiyat: 9000 },
  { name: "PlayStation VR2", grp: "PlayStation", Tür: "Sanal gerçeklik", Platform: "PS5 / PS5 Pro (PC adaptörle)", "Oyun Tipi": "VR, Simülasyon, Yarış", uses: ["VR", "Simülasyon", "Yarış"], "Öne Çıkan": "4K HDR OLED, göz takibi", Fiyat: 18000 },
  { name: "Pulse Elite Kulaklık", grp: "PlayStation", Tür: "Kulaklık", Platform: "PS5, PC, Mobil", "Oyun Tipi": "FPS, Çok oyunculu", uses: ["FPS/Rekabetçi", "Aksiyon/Macera"], "Öne Çıkan": "Tempest 3D ses, mikrofon", Fiyat: 6000 },
  { name: "Xbox Kablosuz Kumanda", grp: "Xbox", Tür: "Kumanda", Platform: "Xbox Series X|S, Xbox One, PC", "Oyun Tipi": "Aksiyon, Spor, Yarış, PC oyunları", uses: ["Aksiyon/Macera", "Spor", "Yarış"], "Öne Çıkan": "PC ile en uyumlu kumanda", Fiyat: 2500 },
  { name: "Xbox Elite Series 2", grp: "Xbox", Tür: "Pro kumanda", Platform: "Xbox Series X|S, Xbox One, PC", "Oyun Tipi": "Rekabetçi FPS, Dövüş", uses: ["FPS/Rekabetçi", "Dövüş"], "Öne Çıkan": "Ayarlanabilir tetik, 4 arka pedal", Fiyat: 7500 },
  { name: "Xbox Wireless Headset", grp: "Xbox", Tür: "Kulaklık", Platform: "Xbox, PC", "Oyun Tipi": "FPS, Çok oyunculu", uses: ["FPS/Rekabetçi"], "Öne Çıkan": "Dolby Atmos, otomatik mikrofon kapatma", Fiyat: 4000 },
  { name: "Seagate Genişletme Kartı 1 TB", grp: "Xbox", Tür: "Depolama", Platform: "Xbox Series X|S", "Oyun Tipi": "Tüm oyunlar (büyük oyun arşivi)", uses: ["Tüm oyunlar"], "Öne Çıkan": "Dahili SSD hızında ek alan", Fiyat: 6000 },
  { name: "Switch 2 Pro Controller", grp: "Nintendo", Tür: "Kumanda", Platform: "Switch 2 (Switch 1 sınırlı)", "Oyun Tipi": "Platform, Macera, Dövüş", uses: ["Platform/Aile", "Aksiyon/Macera", "Dövüş"], "Öne Çıkan": "Arka tuşlar, kulaklık girişi", Fiyat: 4800 },
  { name: "Joy-Con 2 Çifti", grp: "Nintendo", Tür: "Kumanda", Platform: "Switch 2", "Oyun Tipi": "Parti, Aile, Hareket kontrollü", uses: ["Parti/Aile", "Platform/Aile"], "Öne Çıkan": "Fare modu, iki kişilik oyun", Fiyat: 5000 },
  { name: "Mario Kart Direksiyon (Joy-Con Wheel)", grp: "Nintendo", Tür: "Direksiyon aparatı", Platform: "Switch / Switch 2", "Oyun Tipi": "Yarış, Parti", uses: ["Yarış", "Parti/Aile"], "Öne Çıkan": "Çocuklar için kolay sürüş", Fiyat: 600 },
  { name: "microSD Express 256 GB", grp: "Nintendo", Tür: "Depolama", Platform: "Switch 2", "Oyun Tipi": "Tüm oyunlar (dijital arşiv)", uses: ["Tüm oyunlar"], "Öne Çıkan": "Switch 2 için zorunlu Express standardı", Fiyat: 2500 },
  { name: "Logitech G923 Direksiyon Seti", grp: "Çoklu platform", Tür: "Direksiyon + pedal", Platform: "PS5/PS4 veya Xbox sürümü + PC", "Oyun Tipi": "Yarış simülasyonu", uses: ["Yarış", "Simülasyon"], "Öne Çıkan": "TrueForce geri bildirim", Fiyat: 14000 },
  { name: "Hori Fighting Stick α", grp: "Çoklu platform", Tür: "Arcade stick", Platform: "PS5/PS4, PC", "Oyun Tipi": "Dövüş", uses: ["Dövüş"], "Öne Çıkan": "Turnuva tipi arcade düzen", Fiyat: 9000 },
  { name: "Thrustmaster T.Flight HOTAS 4", grp: "Çoklu platform", Tür: "Uçuş seti", Platform: "PS5/PS4, PC (Xbox sürümü ayrı)", "Oyun Tipi": "Uçuş simülasyonu, Uzay", uses: ["Simülasyon"], "Öne Çıkan": "Ayrık gaz kolu", Fiyat: 4500 },
  { name: "SteelSeries Arctis Nova 7", grp: "Çoklu platform", Tür: "Kulaklık", Platform: "PS5, Switch, PC, Mobil", "Oyun Tipi": "FPS, Çok oyunculu", uses: ["FPS/Rekabetçi"], "Öne Çıkan": "Aynı anda 2.4 GHz + Bluetooth", Fiyat: 6500 },
  { name: "8BitDo Ultimate 2", grp: "Çoklu platform", Tür: "Kumanda", Platform: "Switch, PC, Steam Deck", "Oyun Tipi": "Platform, Retro, Aksiyon", uses: ["Platform/Aile", "Aksiyon/Macera"], "Öne Çıkan": "Hall-effect çubuk (drift yok), şarj standı", Fiyat: 2500 },
];

// ===== Genişletilmiş PC parçaları (fiyatlar tahmini) =====
PARTS.cpu.push(
  { id: "r5-9600x", name: "AMD Ryzen 5 9600X", socket: "AM5", tdp: 65, price: 8500 },
  { id: "r7-9700x", name: "AMD Ryzen 7 9700X", socket: "AM5", tdp: 65, price: 12500 },
  { id: "r7-5700x3d", name: "AMD Ryzen 7 5700X3D", socket: "AM4", tdp: 105, price: 8000 },
  { id: "i5-14600k", name: "Intel Core i5-14600K", socket: "LGA1700", tdp: 125, price: 9500 },
  { id: "i9-14900k", name: "Intel Core i9-14900K", socket: "LGA1700", tdp: 125, price: 21000 },
  { id: "u5-245k", name: "Intel Core Ultra 5 245K", socket: "LGA1851", tdp: 125, price: 10000 },
);
PARTS.motherboard.push(
  { id: "a620m", name: "ASRock A620M-HDV/M.2", socket: "AM5", ram: "DDR5", form: "mATX", price: 3500 },
  { id: "b850", name: "MSI MAG B850 Tomahawk WiFi", socket: "AM5", ram: "DDR5", form: "ATX", price: 10000 },
  { id: "x570", name: "MSI MAG X570S Tomahawk", socket: "AM4", ram: "DDR4", form: "ATX", price: 6500 },
  { id: "b550m", name: "Gigabyte B550M Aorus Elite", socket: "AM4", ram: "DDR4", form: "mATX", price: 3800 },
  { id: "b760d5", name: "Gigabyte B760 Gaming X DDR5", socket: "LGA1700", ram: "DDR5", form: "ATX", price: 5500 },
  { id: "b860m", name: "ASUS TUF B860M-Plus WiFi", socket: "LGA1851", ram: "DDR5", form: "mATX", price: 7500 },
);
PARTS.ram.push(
  { id: "d4-64", name: "Corsair Vengeance LPX 64GB (2x32) DDR4 3200", ram: "DDR4", price: 5000 },
  { id: "d5-16", name: "Kingston Fury Beast 16GB (2x8) DDR5 5600", ram: "DDR5", price: 2400 },
  { id: "d5-32-6400", name: "G.Skill Trident Z5 RGB 32GB (2x16) DDR5 6400", ram: "DDR5", price: 5200 },
  { id: "d5-96", name: "Corsair Vengeance 96GB (2x48) DDR5 6000", ram: "DDR5", price: 13000 },
);
PARTS.gpu.push(
  { id: "arc-b580", name: "Intel Arc B580 12GB", tdp: 190, length: 272, price: 11500 },
  { id: "rx7600", name: "AMD RX 7600 8GB", tdp: 165, length: 204, price: 10000 },
  { id: "rtx4060", name: "NVIDIA RTX 4060 8GB", tdp: 115, length: 240, price: 11000 },
  { id: "rtx5060ti16", name: "NVIDIA RTX 5060 Ti 16GB", tdp: 180, length: 250, price: 19000 },
  { id: "rx9070", name: "AMD RX 9070 16GB", tdp: 220, length: 300, price: 25000 },
);
PARTS.storage.push(
  { id: "ssd05", name: "Kingston NV3 500GB NVMe", price: 1800 },
  { id: "ssd1b", name: "Crucial P3 Plus 1TB NVMe", price: 2600 },
  { id: "ssd2b", name: "Kingston KC3000 2TB NVMe", price: 5500 },
  { id: "hdd4", name: "Seagate BarraCuda 4TB HDD (arşiv)", price: 3500 },
);
PARTS.cooler.push(
  { id: "pure-rock", name: "be quiet! Pure Rock 2", sockets: ["AM4", "AM5", "LGA1700", "LGA1851"], maxTdp: 150, height: 155, price: 1600 },
  { id: "peerless", name: "Thermalright Peerless Assassin 120 SE", sockets: ["AM4", "AM5", "LGA1700", "LGA1851"], maxTdp: 245, height: 155, price: 1800 },
  { id: "aio280", name: "Arctic Liquid Freezer III 280", sockets: ["AM4", "AM5", "LGA1700", "LGA1851"], maxTdp: 280, height: 0, price: 4200 },
  { id: "lowprofile", name: "Noctua NH-L9a (low profile)", sockets: ["AM4", "AM5"], maxTdp: 65, height: 37, price: 2200 },
);
PARTS.case.push(
  { id: "4000d", name: "Corsair 4000D Airflow (ATX)", forms: ["ATX", "mATX", "ITX"], maxGpu: 360, maxCooler: 170, price: 4000 },
  { id: "north", name: "Fractal Design North (ATX)", forms: ["ATX", "mATX", "ITX"], maxGpu: 355, maxCooler: 170, price: 6000 },
  { id: "air903", name: "Montech AIR 903 MAX (ATX)", forms: ["ATX", "mATX", "ITX"], maxGpu: 400, maxCooler: 180, price: 3200 },
  { id: "budget", name: "Cougar MX330-G Air (ATX)", forms: ["ATX", "mATX", "ITX"], maxGpu: 350, maxCooler: 160, price: 1500 },
  { id: "jonsbo", name: "Jonsbo D31 Mesh (mATX)", forms: ["mATX", "ITX"], maxGpu: 400, maxCooler: 168, price: 2800 },
);
PARTS.psu.push(
  { id: "650", name: "MSI MAG A650BN 650W Bronze", watt: 650, price: 2300 },
  { id: "750b", name: "Thermaltake Toughpower GF A3 750W Gold", watt: 750, price: 3300 },
  { id: "1000g", name: "Corsair RM1000x 1000W Gold", watt: 1000, price: 6500 },
);
Object.assign(PERF, { "r5-9600x": 68, "r7-9700x": 74, "r7-5700x3d": 66, "i5-14600k": 72, "i9-14900k": 88, "u5-245k": 74,
  "arc-b580": 44, "rx7600": 38, "rtx4060": 40, "rtx5060ti16": 55, "rx9070": 72 });

// ===== Hazır sistem önerileri (3 seviye) =====
const PRESETS = [
  { id: "giris", name: "Giriş Seviyesi", icon: "🥉", target: "1080p · Yüksek ayar · 60-144 FPS", desc: "Esports oyunları ve popüler oyunlar için uygun fiyatlı başlangıç.",
    build: { cpu: "r5-5600", motherboard: "b550m", ram: "d4-32", gpu: "rtx5060", storage: "ssd1b", cooler: "pure-rock", case: "budget", psu: "650", monitor: "m24-1080", os: "win11-home" } },
  { id: "orta", name: "Orta Seviye", icon: "🥈", target: "1440p · Yüksek/Ultra · 100+ FPS", desc: "Fiyat/performans dengesi en iyi sistem. Yeni oyunları rahat çalıştırır.",
    build: { cpu: "r5-7600", motherboard: "b650", ram: "d5-32", gpu: "rx9070xt", storage: "ssd2", cooler: "peerless", case: "4000d", psu: "750", monitor: "m27-1440", os: "win11-home" } },
  { id: "ust", name: "Üst Seviye", icon: "🥇", target: "4K · Ultra · Ray tracing", desc: "Her oyunu en yüksek ayarda çalıştıran, yayın ve içerik üretimine hazır sistem.",
    build: { cpu: "r7-7800x3d", motherboard: "x870e", ram: "d5-32-6400", gpu: "rtx5080", storage: "ssd4", cooler: "aio360", case: "o11", psu: "1000g", monitor: "m32-4k", os: "win11-pro" } },
];

// ===== Genişletilmiş oyun listesi (FPS ağırlıklı) =====
// type: oyun türü · price: fiyat metni · priceUrl: kaynak · priceNote: açıklama
GAMES.push(
  { name: "Call of Duty: Black Ops 7", type: "FPS", min: { cpu: 40, gpu: 35, ram: 8 }, rec: { cpu: 60, gpu: 55, ram: 16 }, ultra: { cpu: 80, gpu: 80, ram: 16 } },
  { name: "Apex Legends", type: "FPS", min: { cpu: 25, gpu: 20, ram: 6 }, rec: { cpu: 45, gpu: 40, ram: 8 }, ultra: { cpu: 70, gpu: 60, ram: 16 } },
  { name: "Overwatch 2", type: "FPS", min: { cpu: 20, gpu: 15, ram: 6 }, rec: { cpu: 40, gpu: 30, ram: 8 }, ultra: { cpu: 65, gpu: 50, ram: 16 } },
  { name: "Rainbow Six Siege X", type: "FPS", min: { cpu: 25, gpu: 20, ram: 8 }, rec: { cpu: 45, gpu: 40, ram: 16 }, ultra: { cpu: 70, gpu: 60, ram: 16 } },
  { name: "Fortnite", type: "TPS/Battle Royale", min: { cpu: 25, gpu: 15, ram: 8 }, rec: { cpu: 45, gpu: 40, ram: 16 }, ultra: { cpu: 70, gpu: 75, ram: 16 } },
  { name: "PUBG: Battlegrounds", type: "FPS/Battle Royale", min: { cpu: 30, gpu: 25, ram: 8 }, rec: { cpu: 50, gpu: 45, ram: 16 }, ultra: { cpu: 70, gpu: 65, ram: 16 } },
  { name: "Escape from Tarkov", type: "FPS", min: { cpu: 40, gpu: 30, ram: 16 }, rec: { cpu: 65, gpu: 50, ram: 32 }, ultra: { cpu: 88, gpu: 70, ram: 32 } },
  { name: "Marvel Rivals", type: "TPS/Hero shooter", min: { cpu: 30, gpu: 25, ram: 16 }, rec: { cpu: 50, gpu: 45, ram: 16 }, ultra: { cpu: 70, gpu: 75, ram: 16 } },
  { name: "The Finals", type: "FPS", min: { cpu: 30, gpu: 25, ram: 12 }, rec: { cpu: 50, gpu: 45, ram: 16 }, ultra: { cpu: 70, gpu: 68, ram: 16 } },
  { name: "Delta Force", type: "FPS", min: { cpu: 30, gpu: 25, ram: 8 }, rec: { cpu: 50, gpu: 45, ram: 16 }, ultra: { cpu: 70, gpu: 65, ram: 16 } },
  { name: "DOOM: The Dark Ages", type: "FPS", min: { cpu: 45, gpu: 40, ram: 16 }, rec: { cpu: 62, gpu: 60, ram: 32 }, ultra: { cpu: 80, gpu: 85, ram: 32 } },
  { name: "ARC Raiders", type: "TPS/Extraction", min: { cpu: 35, gpu: 30, ram: 12 }, rec: { cpu: 55, gpu: 50, ram: 16 }, ultra: { cpu: 75, gpu: 72, ram: 16 } },
  { name: "Helldivers 2", type: "TPS/Co-op", min: { cpu: 40, gpu: 30, ram: 8 }, rec: { cpu: 60, gpu: 50, ram: 16 }, ultra: { cpu: 80, gpu: 70, ram: 16 } },
  { name: "Hunt: Showdown 1896", type: "FPS", min: { cpu: 40, gpu: 35, ram: 12 }, rec: { cpu: 60, gpu: 55, ram: 16 }, ultra: { cpu: 78, gpu: 75, ram: 32 } },
);
const GAME_TYPES = { "Cyberpunk 2077": "FPS/RPG", "GTA V Enhanced": "Aksiyon/Açık dünya", "Black Myth: Wukong": "Aksiyon/RPG", "Counter-Strike 2": "FPS",
  "Elden Ring": "Aksiyon/RPG", "Microsoft Flight Simulator 2024": "Simülasyon", "Valorant": "FPS", "Battlefield 6": "FPS" };
for (const g of GAMES) g.type ??= GAME_TYPES[g.name] || "Diğer";

// Fiyatlar: Steam Türkiye fiyatları 2023'ten beri USD'dir. "Ücretsiz" = free-to-play.
const F2P = { price: "Ücretsiz", priceNote: "Free-to-play (oyun içi satın alımlar var)" };
const GAME_PRICES = {
  "Valorant": F2P, "Counter-Strike 2": F2P, "Apex Legends": F2P, "Overwatch 2": F2P, "Fortnite": F2P, "Marvel Rivals": F2P,
  "The Finals": F2P, "Delta Force": F2P, "PUBG: Battlegrounds": F2P, "Rainbow Six Siege X": { price: "Ücretsiz / $39,99", priceNote: "Ücretsiz mod + tam erişim paketi" },
  "Battlefield 6": { price: "$69,99", priceNote: "Steam TR, standart sürüm (SteamDB)", priceUrl: "https://steamdb.com/tr/tools/steam-price-history/2807960-battlefield-6" },
  "Call of Duty: Black Ops 7": { price: "$69,99 / 3.199 ₺", priceNote: "Steam $69,99 · PS/Xbox Store 3.199 ₺ (çıkış fiyatı)", priceUrl: "https://www.tamindir.com/haber/call-of-duty-black-ops-7-turkiye-fiyati_98916/" },
  "ARC Raiders": { price: "$39,99", priceNote: "Steam TR standart (Deluxe $59,99)", priceUrl: "https://steamdb.com/tr/tools/steam-price-history/1808500-arc-raiders" },
  "Cyberpunk 2077": { price: "$59,99", priceNote: "Steam liste fiyatı (ABD, SteamDB) · sık indirime girer", priceUrl: "https://steamdb.com/tr/tools/steam-price-history" },
  "Elden Ring": { price: "$59,99", priceNote: "Steam liste fiyatı (ABD, SteamDB)", priceUrl: "https://steamdb.com/tr/tools/steam-price-history" },
  "Helldivers 2": { price: "$39,99", priceNote: "Steam liste fiyatı (ABD, SteamDB)", priceUrl: "https://steamdb.com/tr/tools/steam-price-history" },
  "DOOM: The Dark Ages": { price: "$49,99", priceNote: "Steam fiyatı (2025 indirim haberine göre liste fiyatı)", priceUrl: "https://www.webtekno.com/2025-steam-black-friday-indirimleri-fiyati-dusen-turkce-dil-destekli-oyunlar-h207619.html" },
};
for (const g of GAMES) Object.assign(g, GAME_PRICES[g.name] || {});

// Konsol desteği: platform aileleri
{
  const FAM = {
    ps5: ["PlayStation 5 Pro", "PlayStation 5 Slim", "PlayStation 5 (Standart, disk)"], ps4: ["PlayStation 4 Pro", "PlayStation 4 Slim"],
    xs: ["Xbox Series X", "Xbox Series S"], xone: ["Xbox One X", "Xbox One S"], sw2: ["Nintendo Switch 2"], sw1: ["Nintendo Switch OLED", "Nintendo Switch Lite"],
    deck: ["Steam Deck OLED"], ally: ["ROG Xbox Ally X"],
  };
  const TXT = { ps5: "1440p/4K 60fps+", ps4: "1080p 30-60fps", xs: "1440p/4K 60fps+ (Series S: 1080p)", xone: "1080p 30-60fps", sw2: "1080p 30-60fps", sw1: "720p 30fps", deck: "800p 30-60fps", ally: "1080p 60fps (PC sürümü)" };
  const AV = {
    "Call of Duty: Black Ops 7": ["ps5", "ps4", "xs", "xone", "ally"],
    "Apex Legends": ["ps5", "ps4", "xs", "xone", "sw2", "sw1", "ally"],
    "Overwatch 2": ["ps5", "ps4", "xs", "xone", "sw2", "sw1", "deck", "ally"],
    "Rainbow Six Siege X": ["ps5", "ps4", "xs", "xone", "ally"],
    "Fortnite": ["ps5", "ps4", "xs", "xone", "sw2", "sw1", "ally"],
    "PUBG: Battlegrounds": ["ps5", "ps4", "xs", "xone", "ally"],
    "Escape from Tarkov": ["ally"],
    "Marvel Rivals": ["ps5", "xs", "deck", "ally"],
    "The Finals": ["ps5", "xs", "deck", "ally"],
    "Delta Force": ["ps5", "xs", "ally"],
    "DOOM: The Dark Ages": ["ps5", "xs", "deck", "ally"],
    "ARC Raiders": ["ps5", "xs", "deck", "ally"],
    "Helldivers 2": ["ps5", "xs", "deck", "ally"],
    "Hunt: Showdown 1896": ["ps5", "xs", "ally"],
  };
  const ALL = Object.values(FAM).flat();
  for (const g in AV) { CONSOLE_GAMES[g] = {}; for (const c of ALL) CONSOLE_GAMES[g][c] = null;
    for (const f of AV[g]) for (const c of FAM[f]) CONSOLE_GAMES[g][c] = TXT[f]; }
  for (const g in CONSOLE_GAMES) for (const c of ALL) CONSOLE_GAMES[g][c] ??= null;
}

// ===== Televizyonlar (55" ve üzeri) =====
// Segment: filtre grubu · uses: ekran boyutu filtresi · Fiyat: tahmini (kaynaklı fiyatlar PRICE_SNAPSHOTS'ta)
const TV = (o) => ({ ...o, uses: [o.Boyut.startsWith("55") ? "55 inç" : o.Boyut.startsWith("65") ? "65 inç" : "75 inç ve üzeri"] });
const TVS = [
  TV({ name: "Xiaomi TV A Pro 55\" (2025)", Segment: "Bütçe", Boyut: "55\" (140 cm)", Panel: "QLED (LED arka aydınlatma)", Çözünürlük: "4K UHD", Yenileme: "60 Hz", HDR: "HDR10, HLG", "HDMI 2.1": "Yok", "Oyun Özellikleri": "ALLM", "İşletim Sistemi": "Google TV", Ses: "2x10 W, Dolby Audio", Fiyat: 25000 }),
  TV({ name: "Samsung Crystal UHD 55DU7000", Segment: "Bütçe", Boyut: "55\" (140 cm)", Panel: "LED (Edge)", Çözünürlük: "4K UHD", Yenileme: "50/60 Hz", HDR: "HDR10+, HLG", "HDMI 2.1": "Yok", "Oyun Özellikleri": "ALLM, Auto Game Mode", "İşletim Sistemi": "Tizen", Ses: "20 W, OTS Lite", Fiyat: 36000 }),
  TV({ name: "LG 55UT80 4K UHD", Segment: "Bütçe", Boyut: "55\" (139 cm)", Panel: "LED", Çözünürlük: "4K UHD", Yenileme: "60 Hz", HDR: "HDR10, HLG", "HDMI 2.1": "eARC", "Oyun Özellikleri": "ALLM, HGiG", "İşletim Sistemi": "webOS", Ses: "20 W", Fiyat: 30000 }),
  TV({ name: "TCL 55P755 4K Google TV", Segment: "Bütçe", Boyut: "55\" (139 cm)", Panel: "LED", Çözünürlük: "4K UHD", Yenileme: "60 Hz (DLG 120 Hz)", HDR: "Dolby Vision, HDR10+, HLG", "HDMI 2.1": "eARC", "Oyun Özellikleri": "ALLM, Game Master", "İşletim Sistemi": "Google TV", Ses: "20 W, Dolby Atmos", Fiyat: 22000 }),
  TV({ name: "TCL 65C655 QLED", Segment: "Bütçe", Boyut: "65\" (164 cm)", Panel: "QLED", Çözünürlük: "4K UHD", Yenileme: "60 Hz (DLG 120 Hz)", HDR: "Dolby Vision, HDR10+, HLG", "HDMI 2.1": "eARC", "Oyun Özellikleri": "ALLM, Game Master", "İşletim Sistemi": "Google TV", Ses: "20 W, Dolby Atmos", Fiyat: 33000 }),
  TV({ name: "Xiaomi TV A Pro 65\" (2025)", Segment: "Bütçe", Boyut: "65\" (165 cm)", Panel: "QLED (LED arka aydınlatma)", Çözünürlük: "4K UHD", Yenileme: "60 Hz", HDR: "HDR10, HLG", "HDMI 2.1": "Yok", "Oyun Özellikleri": "ALLM", "İşletim Sistemi": "Google TV", Ses: "2x15 W, Dolby Audio", Fiyat: 35000 }),
  TV({ name: "Samsung 65Q60D QLED", Segment: "Orta", Boyut: "65\" (163 cm)", Panel: "QLED", Çözünürlük: "4K UHD", Yenileme: "50/60 Hz", HDR: "HDR10+, HLG", "HDMI 2.1": "eARC", "Oyun Özellikleri": "ALLM, Motion Xcelerator", "İşletim Sistemi": "Tizen", Ses: "20 W, OTS Lite", Fiyat: 55000 }),
  TV({ name: "Hisense 65U7N Mini-LED", Segment: "Orta", Boyut: "65\" (164 cm)", Panel: "Mini-LED (Full Array)", Çözünürlük: "4K UHD", Yenileme: "144 Hz", HDR: "Dolby Vision IQ, HDR10+", "HDMI 2.1": "2 port (4K 144 Hz)", "Oyun Özellikleri": "VRR, FreeSync Premium Pro, ALLM", "İşletim Sistemi": "VIDAA", Ses: "2.1 kanal 40 W, Dolby Atmos", Fiyat: 65000 }),
  TV({ name: "TCL 65C8K QD-Mini LED", Segment: "Orta", Boyut: "65\" (164 cm)", Panel: "QD-Mini LED", Çözünürlük: "4K UHD", Yenileme: "144 Hz", HDR: "Dolby Vision IQ, HDR10+, HLG", "HDMI 2.1": "2 port (4K 144 Hz)", "Oyun Özellikleri": "VRR, FreeSync Premium Pro, ALLM", "İşletim Sistemi": "Google TV", Ses: "Bang & Olufsen 2.1, Dolby Atmos", Fiyat: 113000 }),
  TV({ name: "TCL 65C7K QD-Mini LED", Segment: "Orta", Boyut: "65\" (164 cm)", Panel: "QD-Mini LED", Çözünürlük: "4K UHD", Yenileme: "144 Hz", HDR: "Dolby Vision IQ, HDR10+, HLG", "HDMI 2.1": "2 port (4K 144 Hz)", "Oyun Özellikleri": "VRR, FreeSync Premium Pro, ALLM", "İşletim Sistemi": "Google TV", Ses: "Onkyo 2.1, Dolby Atmos", Fiyat: 90000 }),
  TV({ name: "LG OLED65C5 (OLED evo)", Segment: "Üst", Boyut: "65\" (164 cm)", Panel: "OLED evo", Çözünürlük: "4K UHD", Yenileme: "144 Hz", HDR: "Dolby Vision, HDR10, HLG", "HDMI 2.1": "4 port (4K 144 Hz)", "Oyun Özellikleri": "VRR, G-Sync, FreeSync Premium, ALLM", "İşletim Sistemi": "webOS", Ses: "40 W 2.2, Dolby Atmos", Fiyat: 126000 }),
  TV({ name: "Samsung 65S90D OLED", Segment: "Üst", Boyut: "65\" (163 cm)", Panel: "QD-OLED", Çözünürlük: "4K UHD", Yenileme: "144 Hz", HDR: "HDR10+, HLG (Dolby Vision yok)", "HDMI 2.1": "4 port (4K 144 Hz)", "Oyun Özellikleri": "VRR, FreeSync Premium Pro, ALLM", "İşletim Sistemi": "Tizen", Ses: "40 W 2.1, Dolby Atmos, OTS Lite", Fiyat: 127000 }),
  TV({ name: "Sony Bravia 8 II 65\"", Segment: "Üst", Boyut: "65\" (164 cm)", Panel: "QD-OLED", Çözünürlük: "4K UHD", Yenileme: "120 Hz", HDR: "Dolby Vision, HDR10, HLG", "HDMI 2.1": "2 port (4K 120 Hz)", "Oyun Özellikleri": "VRR, ALLM, PS5 Auto HDR Tone Mapping", "İşletim Sistemi": "Google TV", Ses: "Acoustic Surface Audio+, Dolby Atmos", Fiyat: 150000 }),
  TV({ name: "Samsung 75QN90D Neo QLED", Segment: "Üst", Boyut: "75\" (189 cm)", Panel: "Neo QLED (Mini LED)", Çözünürlük: "4K UHD", Yenileme: "144 Hz", HDR: "HDR10+, HLG", "HDMI 2.1": "4 port (4K 144 Hz)", "Oyun Özellikleri": "VRR, FreeSync Premium Pro, ALLM", "İşletim Sistemi": "Tizen", Ses: "60 W 4.2.2, Dolby Atmos", Fiyat: 140000 }),
  TV({ name: "TCL 85C855 QD-Mini LED", Segment: "Üst", Boyut: "85\" (215 cm)", Panel: "QD-Mini LED", Çözünürlük: "4K UHD", Yenileme: "144 Hz", HDR: "Dolby Vision IQ, HDR10+, HLG", "HDMI 2.1": "2 port (4K 144 Hz)", "Oyun Özellikleri": "VRR, FreeSync Premium Pro, ALLM", "İşletim Sistemi": "Google TV", Ses: "Onkyo 2.1, Dolby Atmos", Fiyat: 120000 }),
  TV({ name: "LG OLED83C5 (OLED evo)", Segment: "Üst", Boyut: "83\" (210 cm)", Panel: "OLED evo", Çözünürlük: "4K UHD", Yenileme: "144 Hz", HDR: "Dolby Vision, HDR10, HLG", "HDMI 2.1": "4 port (4K 144 Hz)", "Oyun Özellikleri": "VRR, G-Sync, FreeSync Premium, ALLM", "İşletim Sistemi": "webOS", Ses: "40 W 2.2, Dolby Atmos", Fiyat: 280000 }),
];

// ===== Ek televizyonlar (fiyatlar tahmini) =====
TVS.push(
  TV({ name: "Philips 55PUS8009 Ambilight", Segment: "Bütçe", Boyut: "55\" (139 cm)", Panel: "LED", Çözünürlük: "4K UHD", Yenileme: "60 Hz", HDR: "Dolby Vision, HDR10+, HLG", "HDMI 2.1": "eARC", "Oyun Özellikleri": "ALLM, Game Bar", "İşletim Sistemi": "Titan OS", Ses: "20 W, Dolby Atmos", Fiyat: 28000 }),
  TV({ name: "Samsung Crystal UHD 65DU8000", Segment: "Bütçe", Boyut: "65\" (163 cm)", Panel: "LED", Çözünürlük: "4K UHD", Yenileme: "50/60 Hz", HDR: "HDR10+, HLG", "HDMI 2.1": "eARC", "Oyun Özellikleri": "ALLM, Auto Game Mode", "İşletim Sistemi": "Tizen", Ses: "20 W, OTS Lite", Fiyat: 45000 }),
  TV({ name: "LG 65UT91 4K UHD", Segment: "Bütçe", Boyut: "65\" (164 cm)", Panel: "LED", Çözünürlük: "4K UHD", Yenileme: "60 Hz", HDR: "HDR10, HLG", "HDMI 2.1": "eARC", "Oyun Özellikleri": "ALLM, HGiG", "İşletim Sistemi": "webOS", Ses: "20 W", Fiyat: 42000 }),
  TV({ name: "TCL 75P755 4K Google TV", Segment: "Bütçe", Boyut: "75\" (189 cm)", Panel: "LED", Çözünürlük: "4K UHD", Yenileme: "60 Hz (DLG 120 Hz)", HDR: "Dolby Vision, HDR10+, HLG", "HDMI 2.1": "eARC", "Oyun Özellikleri": "ALLM, Game Master", "İşletim Sistemi": "Google TV", Ses: "20 W, Dolby Atmos", Fiyat: 45000 }),
  TV({ name: "Xiaomi TV A Pro 75\" (2025)", Segment: "Bütçe", Boyut: "75\" (190 cm)", Panel: "QLED (LED arka aydınlatma)", Çözünürlük: "4K UHD", Yenileme: "60 Hz", HDR: "HDR10, HLG", "HDMI 2.1": "Yok", "Oyun Özellikleri": "ALLM", "İşletim Sistemi": "Google TV", Ses: "2x15 W, Dolby Audio", Fiyat: 50000 }),
  TV({ name: "LG OLED55B4", Segment: "Orta", Boyut: "55\" (139 cm)", Panel: "OLED", Çözünürlük: "4K UHD", Yenileme: "120 Hz", HDR: "Dolby Vision, HDR10, HLG", "HDMI 2.1": "2 port (4K 120 Hz)", "Oyun Özellikleri": "VRR, G-Sync, FreeSync, ALLM", "İşletim Sistemi": "webOS", Ses: "20 W 2.0, Dolby Atmos", Fiyat: 60000 }),
  TV({ name: "Samsung 65Q80D QLED", Segment: "Orta", Boyut: "65\" (163 cm)", Panel: "QLED (Full Array)", Çözünürlük: "4K UHD", Yenileme: "120 Hz", HDR: "HDR10+, HLG", "HDMI 2.1": "4 port (4K 120 Hz)", "Oyun Özellikleri": "VRR, FreeSync Premium Pro, ALLM", "İşletim Sistemi": "Tizen", Ses: "40 W 2.2, Dolby Atmos, OTS", Fiyat: 70000 }),
  TV({ name: "Sony Bravia 7 65\"", Segment: "Orta", Boyut: "65\" (164 cm)", Panel: "Mini-LED (QLED)", Çözünürlük: "4K UHD", Yenileme: "120 Hz", HDR: "Dolby Vision, HDR10, HLG", "HDMI 2.1": "2 port (4K 120 Hz)", "Oyun Özellikleri": "VRR, ALLM, PS5 Auto HDR Tone Mapping", "İşletim Sistemi": "Google TV", Ses: "X-Balanced Speaker, Dolby Atmos", Fiyat: 95000 }),
  TV({ name: "Philips 65OLED759 Ambilight", Segment: "Orta", Boyut: "65\" (164 cm)", Panel: "OLED", Çözünürlük: "4K UHD", Yenileme: "120 Hz", HDR: "Dolby Vision, HDR10+, HLG", "HDMI 2.1": "2 port (4K 120 Hz)", "Oyun Özellikleri": "VRR, FreeSync Premium, G-Sync, ALLM", "İşletim Sistemi": "Titan OS", Ses: "20 W, Dolby Atmos", Fiyat: 80000 }),
  TV({ name: "Hisense 75U8N Mini-LED", Segment: "Orta", Boyut: "75\" (189 cm)", Panel: "Mini-LED (Full Array)", Çözünürlük: "4K UHD", Yenileme: "144 Hz", HDR: "Dolby Vision IQ, HDR10+", "HDMI 2.1": "2 port (4K 144 Hz)", "Oyun Özellikleri": "VRR, FreeSync Premium Pro, ALLM", "İşletim Sistemi": "VIDAA", Ses: "2.1.2 kanal 50 W, Dolby Atmos", Fiyat: 95000 }),
  TV({ name: "LG OLED65G5 (OLED evo)", Segment: "Üst", Boyut: "65\" (164 cm)", Panel: "OLED evo (MLA+ / Tandem)", Çözünürlük: "4K UHD", Yenileme: "165 Hz", HDR: "Dolby Vision, HDR10, HLG", "HDMI 2.1": "4 port (4K 165 Hz)", "Oyun Özellikleri": "VRR, G-Sync, FreeSync Premium, ALLM", "İşletim Sistemi": "webOS", Ses: "60 W 4.2, Dolby Atmos", Fiyat: 170000 }),
  TV({ name: "Samsung 65S95D OLED (Mat ekran)", Segment: "Üst", Boyut: "65\" (163 cm)", Panel: "QD-OLED (yansımasız mat)", Çözünürlük: "4K UHD", Yenileme: "144 Hz", HDR: "HDR10+, HLG (Dolby Vision yok)", "HDMI 2.1": "4 port (4K 144 Hz)", "Oyun Özellikleri": "VRR, FreeSync Premium Pro, ALLM", "İşletim Sistemi": "Tizen", Ses: "70 W 3.2.2, Dolby Atmos, OTS+", Fiyat: 165000 }),
  TV({ name: "Sony Bravia 9 75\"", Segment: "Üst", Boyut: "75\" (189 cm)", Panel: "Mini-LED (QLED)", Çözünürlük: "4K UHD", Yenileme: "120 Hz", HDR: "Dolby Vision, HDR10, HLG", "HDMI 2.1": "2 port (4K 120 Hz)", "Oyun Özellikleri": "VRR, ALLM, PS5 Auto HDR Tone Mapping", "İşletim Sistemi": "Google TV", Ses: "Acoustic Multi-Audio+, Dolby Atmos", Fiyat: 210000 }),
);

// Her TV için kısa değerlendirme: [artıları, eksileri, kimin için]
const TV_NOTES = {
  "Xiaomi TV A Pro 55\" (2025)": ["Çok uygun fiyat, QLED renkler, Google TV", "60 Hz, HDMI 2.1 yok, sınırlı parlaklık", "Bütçesi kısıtlı, dizi/YouTube izleyen"],
  "Samsung Crystal UHD 55DU7000": ["Güvenilir marka, akıcı Tizen arayüzü", "Kenar aydınlatma, 60 Hz, Dolby Vision yok", "Günlük TV kullanımı"],
  "LG 55UT80 4K UHD": ["webOS, sihirli kumanda, uzun yazılım desteği", "Kontrast düşük, 60 Hz", "Akıllı TV özellikleri önemli olan"],
  "TCL 55P755 4K Google TV": ["Fiyatına göre Dolby Vision + Atmos", "Temel LED panel, düşük parlaklık", "En ucuz Dolby Vision arayan"],
  "TCL 65C655 QLED": ["65\" QLED için çok uygun", "Yerel karartma yok, 60 Hz", "Büyük ekran isteyen bütçe kullanıcısı"],
  "Xiaomi TV A Pro 65\" (2025)": ["Büyük ekran/uygun fiyat", "60 Hz, HDMI 2.1 yok", "Salon için ekonomik büyük ekran"],
  "Samsung 65Q60D QLED": ["Canlı QLED renkler, Samsung ekosistemi", "Edge LED, 60 Hz", "Orta bütçeli genel kullanım"],
  "Hisense 65U7N Mini-LED": ["Mini-LED parlaklığı, 144 Hz, fiyat/performans", "VIDAA uygulama seçenekleri sınırlı", "Oyun + aydınlık oda"],
  "TCL 65C8K QD-Mini LED": ["Çok yüksek parlaklık, 144 Hz, B&O ses", "Geniş açıdan bakışta renk kaybı", "HDR film ve oyun, aydınlık salon"],
  "TCL 65C7K QD-Mini LED": ["Mini-LED + 144 Hz uygun fiyata", "Yansıma kontrolü orta", "Konsol oyuncusu, spor izleyen"],
  "LG OLED65C5 (OLED evo)": ["Mükemmel siyahlar, 4x HDMI 2.1, en iyi oyun TV'lerinden", "Çok aydınlık odada OLED parlaklığı sınırlı", "Film + konsol/PC oyuncusu"],
  "Samsung 65S90D OLED": ["QD-OLED canlı renkler, 144 Hz", "Dolby Vision yok", "Oyun ve film, karanlık/orta ışıklı oda"],
  "Sony Bravia 8 II 65\"": ["Sınıfının en iyi görüntü işlemesi, doğal renkler", "Sadece 2 HDMI 2.1, 120 Hz", "Film tutkunu, PS5 sahibi"],
  "Samsung 75QN90D Neo QLED": ["Çok parlak, yansıma kontrolü iyi, 144 Hz", "Dolby Vision yok, pahalı", "Aydınlık salon, spor ve oyun"],
  "TCL 85C855 QD-Mini LED": ["85\" dev ekran için uygun fiyat, çok parlak", "Büyük boyut yer ister, işleme Sony/LG kadar iyi değil", "Ev sineması, büyük salon"],
  "LG OLED83C5 (OLED evo)": ["83\" OLED sinema deneyimi", "Çok pahalı", "Bütçe sorunu olmayan ev sineması"],
  "Philips 55PUS8009 Ambilight": ["Ambilight arka ışık, Dolby Vision", "60 Hz, Titan OS uygulama desteği yeni", "Atmosfer seven, film izleyen"],
  "Samsung Crystal UHD 65DU8000": ["Büyük ekran, ince tasarım", "60 Hz, temel panel", "Bütçeli 65\" arayan"],
  "LG 65UT91 4K UHD": ["webOS, büyük ekran", "Düşük kontrast, 60 Hz", "Genel TV/dizi"],
  "TCL 75P755 4K Google TV": ["75\" için en uygunlardan, Dolby Vision", "Temel panel, düşük parlaklık", "Ucuz dev ekran"],
  "Xiaomi TV A Pro 75\" (2025)": ["75\" QLED uygun fiyat", "60 Hz, HDMI 2.1 yok", "Salon için ekonomik dev ekran"],
  "LG OLED55B4": ["En uygun fiyatlı OLED, 120 Hz, G-Sync", "Parlaklık C serisinden düşük, 2 HDMI 2.1", "OLED'e uygun fiyatla geçmek isteyen oyuncu"],
  "Samsung 65Q80D QLED": ["Full array karartma, 4 HDMI 2.1, 120 Hz", "Dolby Vision yok, OLED kontrastı yok", "Oyun + aydınlık oda, orta bütçe"],
  "Sony Bravia 7 65\"": ["Sony görüntü işleme, Mini-LED parlaklık", "Fiyatı rakiplerden yüksek, 2 HDMI 2.1", "Film + spor, PS5 sahibi"],
  "Philips 65OLED759 Ambilight": ["OLED + Ambilight, uygun OLED fiyatı", "Titan OS yeni, parlaklık orta", "Film izleyen, atmosfer seven"],
  "Hisense 75U8N Mini-LED": ["75\" Mini-LED, 144 Hz, çok parlak", "VIDAA uygulamaları sınırlı", "Büyük ekranda oyun ve spor"],
  "LG OLED65G5 (OLED evo)": ["En parlak LG OLED, 165 Hz, galeri tasarımı", "Çok pahalı, ayak dahil değil", "En iyiyi isteyen film + oyun tutkunu"],
  "Samsung 65S95D OLED (Mat ekran)": ["Yansımasız mat ekran, çok parlak QD-OLED", "Dolby Vision yok, pahalı", "Aydınlık odada OLED isteyen"],
  "Sony Bravia 9 75\"": ["En parlak Sony, mükemmel işleme ve karartma", "Çok pahalı, 2 HDMI 2.1", "Büyük salonda üst seviye sinema"],
};
for (const t of TVS) { const n = TV_NOTES[t.name]; if (n) { t["Artıları"] = n[0]; t["Eksileri"] = n[1]; t["Kimin İçin"] = n[2]; } }

// ===== Oyun listesi genişletme: farklı türler =====
const G = (name, type, min, rec, ultra) => ({ name, type, min: { cpu: min[0], gpu: min[1], ram: min[2] }, rec: { cpu: rec[0], gpu: rec[1], ram: rec[2] }, ultra: { cpu: ultra[0], gpu: ultra[1], ram: ultra[2] } });
GAMES.push(
  G("Red Dead Redemption 2", "Aksiyon/Açık dünya", [35, 30, 8], [55, 50, 12], [75, 75, 16]),
  G("The Witcher 3: Wild Hunt", "RPG/Açık dünya", [25, 20, 6], [45, 40, 8], [65, 65, 16]),
  G("Baldur's Gate 3", "RPG", [35, 30, 8], [55, 45, 16], [75, 65, 16]),
  G("Hogwarts Legacy", "Aksiyon/RPG", [35, 30, 16], [55, 50, 16], [75, 75, 32]),
  G("Kingdom Come: Deliverance II", "RPG", [40, 30, 16], [60, 50, 16], [78, 72, 32]),
  G("Clair Obscur: Expedition 33", "RPG/Sıra tabanlı", [40, 35, 8], [60, 55, 16], [78, 75, 16]),
  G("Monster Hunter Wilds", "Aksiyon/RPG", [45, 40, 16], [62, 60, 16], [82, 85, 32]),
  G("Ghost of Tsushima", "Aksiyon/Macera", [35, 30, 8], [55, 50, 16], [72, 72, 16]),
  G("Assassin's Creed Shadows", "Aksiyon/Açık dünya", [40, 35, 16], [60, 55, 16], [80, 80, 32]),
  G("Split Fiction", "Macera/Co-op", [35, 30, 8], [55, 45, 16], [70, 65, 16]),
  G("S.T.A.L.K.E.R. 2", "FPS/Hayatta kalma", [45, 40, 16], [65, 60, 16], [85, 85, 32]),
  G("Ready or Not", "FPS/Taktik", [35, 30, 8], [55, 45, 16], [72, 65, 16]),
  G("Forza Horizon 5", "Yarış", [25, 20, 8], [45, 40, 16], [65, 65, 16]),
  G("EA Sports FC 26", "Spor/Futbol", [30, 25, 8], [50, 40, 12], [65, 55, 16]),
  G("Dota 2", "MOBA", [15, 10, 4], [30, 25, 8], [50, 45, 16]),
  G("League of Legends", "MOBA", [15, 8, 4], [25, 20, 8], [45, 35, 16]),
  G("Cities: Skylines II", "Strateji/Şehir kurma", [45, 35, 16], [65, 60, 16], [88, 80, 32]),
  G("Euro Truck Simulator 2", "Simülasyon", [20, 15, 4], [35, 30, 8], [55, 50, 16]),
  G("Minecraft", "Sandbox/Hayatta kalma", [15, 10, 4], [30, 20, 8], [50, 50, 16]),
);
// Türleri netleştir
Object.assign(GAME_TYPES, { "Cyberpunk 2077": "RPG/FPS", "Elden Ring": "Aksiyon/RPG", "Black Myth: Wukong": "Aksiyon/RPG" });
for (const g of GAMES) if (GAME_TYPES[g.name]) g.type = GAME_TYPES[g.name];

// Çıkış tarihleri (gg.aa.yyyy) ve not
const GAME_RELEASE = {
  "Cyberpunk 2077": "10.12.2020", "GTA V Enhanced": "04.03.2025 (orijinali 2013)", "Black Myth: Wukong": "20.08.2024",
  "Counter-Strike 2": "27.09.2023", "Elden Ring": "25.02.2022", "Microsoft Flight Simulator 2024": "19.11.2024",
  "Valorant": "02.06.2020", "Battlefield 6": "10.10.2025", "Call of Duty: Black Ops 7": "14.11.2025",
  "Apex Legends": "04.02.2019", "Overwatch 2": "04.10.2022", "Rainbow Six Siege X": "10.06.2025 (orijinali 2015)",
  "Fortnite": "2017", "PUBG: Battlegrounds": "21.12.2017", "Escape from Tarkov": "15.11.2025 (1.0 sürümü)",
  "Marvel Rivals": "06.12.2024", "The Finals": "07.12.2023", "Delta Force": "05.12.2024", "DOOM: The Dark Ages": "15.05.2025",
  "ARC Raiders": "30.10.2025", "Helldivers 2": "08.02.2024", "Hunt: Showdown 1896": "15.08.2024", "Call of Duty: Warzone": "10.03.2020",
  "Red Dead Redemption 2": "26.10.2018 (PC: 05.11.2019)", "The Witcher 3: Wild Hunt": "19.05.2015", "Baldur's Gate 3": "03.08.2023",
  "Hogwarts Legacy": "10.02.2023", "Kingdom Come: Deliverance II": "04.02.2025", "Clair Obscur: Expedition 33": "24.04.2025",
  "Monster Hunter Wilds": "28.02.2025", "Ghost of Tsushima": "17.07.2020 (PC: 16.05.2024)", "Assassin's Creed Shadows": "20.03.2025",
  "Split Fiction": "06.03.2025", "S.T.A.L.K.E.R. 2": "20.11.2024", "Ready or Not": "13.12.2023", "Forza Horizon 5": "09.11.2021",
  "EA Sports FC 26": "26.09.2025", "Dota 2": "09.07.2013", "League of Legends": "27.10.2009", "Cities: Skylines II": "24.10.2023",
  "Euro Truck Simulator 2": "19.10.2012", "Minecraft": "18.11.2011",
};
const releaseKey = r => { const m = String(r).match(/(\d{2})\.(\d{2})\.(\d{4})/); return m ? +(m[3] + m[2] + m[1]) : +(String(r).match(/\d{4}/)?.[0] || 0) * 10000; };
for (const g of GAMES) { g.release ??= GAME_RELEASE[g.name] || ""; }

Object.assign(GAME_PRICES, {
  "Dota 2": F2P, "League of Legends": F2P,
  "Minecraft": { price: "Ücretli (Microsoft Store)", priceNote: "Java & Bedrock sürümü, Steam'de yok" },
  "EA Sports FC 26": { price: "Mağazada bakın", priceNote: "EA App / Steam / PS / Xbox" },
});
for (const g of GAMES) if (!g.price && GAME_PRICES[g.name]) Object.assign(g, GAME_PRICES[g.name]);

// Yeni oyunların konsol desteği
{
  const FAM = {
    ps5: ["PlayStation 5 Pro", "PlayStation 5 Slim", "PlayStation 5 (Standart, disk)"], ps4: ["PlayStation 4 Pro", "PlayStation 4 Slim"],
    xs: ["Xbox Series X", "Xbox Series S"], xone: ["Xbox One X", "Xbox One S"], sw2: ["Nintendo Switch 2"], sw1: ["Nintendo Switch OLED", "Nintendo Switch Lite"],
    deck: ["Steam Deck OLED"], ally: ["ROG Xbox Ally X"],
  };
  const TXT = { ps5: "1440p/4K 30-60fps", ps4: "1080p 30fps", xs: "1440p/4K 30-60fps (Series S: 1080p)", xone: "900p-1080p 30fps", sw2: "1080p 30-60fps", sw1: "720p 30fps", deck: "800p 30-60fps", ally: "1080p 30-60fps (PC sürümü)" };
  const AV = {
    "Red Dead Redemption 2": ["ps5", "ps4", "xs", "xone", "deck", "ally"],
    "The Witcher 3: Wild Hunt": ["ps5", "ps4", "xs", "xone", "sw2", "sw1", "deck", "ally"],
    "Baldur's Gate 3": ["ps5", "xs", "deck", "ally"],
    "Hogwarts Legacy": ["ps5", "ps4", "xs", "xone", "sw2", "sw1", "deck", "ally"],
    "Kingdom Come: Deliverance II": ["ps5", "xs", "deck", "ally"],
    "Clair Obscur: Expedition 33": ["ps5", "xs", "deck", "ally"],
    "Monster Hunter Wilds": ["ps5", "xs", "ally"],
    "Ghost of Tsushima": ["ps5", "ps4", "deck", "ally"],
    "Assassin's Creed Shadows": ["ps5", "xs", "ally"],
    "Split Fiction": ["ps5", "xs", "sw2", "deck", "ally"],
    "S.T.A.L.K.E.R. 2": ["xs", "ally"],
    "Ready or Not": ["ps5", "xs", "deck", "ally"],
    "Forza Horizon 5": ["ps5", "xs", "xone", "deck", "ally"],
    "EA Sports FC 26": ["ps5", "ps4", "xs", "xone", "sw2", "sw1", "ally"],
    "Dota 2": ["deck", "ally"],
    "League of Legends": ["ally"],
    "Cities: Skylines II": ["ally"],
    "Euro Truck Simulator 2": ["deck", "ally"],
    "Minecraft": ["ps5", "ps4", "xs", "xone", "sw2", "sw1", "deck", "ally"],
  };
  const ALL = Object.values(FAM).flat();
  for (const g in AV) { CONSOLE_GAMES[g] = {}; for (const c of ALL) CONSOLE_GAMES[g][c] = null;
    for (const f of AV[g]) for (const c of FAM[f]) CONSOLE_GAMES[g][c] = TXT[f]; }
}

// ===== Bulunan güncel fiyatlar (Akakçe en ucuz satıcı, 30.11.2026 itibarıyla yapılan arama) =====
// date boş ise sayfa tarihi belirsizdi. Fiyatlar günlük değişir; bağlantıdan kontrol edin.
const PRICE_SNAPSHOTS = {
  "r7-7800x3d": [{ store: "Akakçe", price: 15549, date: "27.11.2026", url: "https://www.akakce.com/islemci/en-ucuz-amd-ryzen-7-7800x3d-sekiz-cekirdek-4-2-ghz-fiyati,334009206.html" }],
  "r5-7600": [{ store: "Akakçe", price: 7460, date: "", url: "https://www.akakce.com/islemci/en-ucuz-amd-ryzen-5-7600-alti-cekirdek-3-80-ghz-fiyati,247422653.html" }],
  "rtx5070": [{ store: "Akakçe (Inno3D Twin X2)", price: 32555, date: "", url: "https://www.akakce.com/ekran-karti/en-ucuz-inno3d-rtx-5070-twin-x2-oc-n50702-12d7x-195064w-192-bit-gddr7-12-gb-fiyati,976012009.html" }],
  "rtx5060": [{ store: "Akakçe (Gigabyte Windforce)", price: 19780, date: "", url: "https://www.akakce.com/ekran-karti/en-ucuz-gigabyte-rtx-5060-windforce-8g-gv-n5060wf2-8gd-128-bit-gddr7-8-gb-fiyati,1017819856.html" }],
  "PlayStation 5 Pro": [{ store: "Akakçe", price: 91604, date: "30.11.2026", url: "https://www.akakce.com/ps5/en-ucuz-pro-2-tb-oyun-konsolu-fiyati,760463233.html" }],
  "Nintendo Switch 2": [{ store: "Akakçe", price: 28499, date: "29.11.2026", url: "https://www.akakce.com/nintendo-switch/en-ucuz-2-oyun-konsolu-fiyati,766305169.html" }],
  "Xbox Series X": [{ store: "Akakçe", price: 79999, date: "29.11.2026", url: "https://www.akakce.com/xbox-series/en-ucuz-x-siyah-1-tb-ssd-oyun-konsolu-fiyati,1016677811.html" }],
  "Apple iPad Air 11\" (M3)": [{ store: "Akakçe", price: 30699, date: "", url: "https://www.akakce.com/tablet/en-ucuz-ipad-air-m3-wi-fi-128-gb-11-mc9x4tu-a-mavi-fiyati,967253054.html" }],
  "JBL Charge 5": [{ store: "Akakçe", price: 6299, date: "26.11.2026", url: "https://www.akakce.com/bluetooth-hoparlor/en-ucuz-jbl-charge-5-fiyati,1134112198.html" }],
};
for (const list of [...Object.values(PARTS), TABLETS, CONSOLES, SPEAKERS, TVS])
  for (const p of list) { const s = PRICE_SNAPSHOTS[p.id] || PRICE_SNAPSHOTS[p.name]; if (s) p.sources = s; }
