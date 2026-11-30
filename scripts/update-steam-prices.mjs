// Steam Türkiye fiyatlarını Steam'in herkese açık mağaza servisinden çekip updates.json'a yazar.
// Kullanım: node scripts/update-steam-prices.mjs   (GitHub Actions her gün çalıştırır)
import { readFile, writeFile } from "node:fs/promises";

// Uygulamadaki oyun adı -> Steam uygulama numarası
const STEAM_IDS = {
  "Battlefield 6": 2807960,
  "ARC Raiders": 1808500,
  "Cyberpunk 2077": 1091500,
  "Elden Ring": 1245620,
  "Helldivers 2": 553850,
  "DOOM: The Dark Ages": 3017860,
  "Black Myth: Wukong": 2358720,
  "GTA V Enhanced": 3240220,
  "Microsoft Flight Simulator 2024": 2537590,
  "Hunt: Showdown 1896": 594650,
  "Call of Duty: Black Ops 7": 3606480,
  "Counter-Strike 2": 730,
  "Apex Legends": 1172470,
  "Overwatch 2": 2357570,
  "Marvel Rivals": 2767030,
  "The Finals": 2073850,
  "Delta Force": 2507950,
  "PUBG: Battlegrounds": 578080,
  "Red Dead Redemption 2": 1174180,
  "The Witcher 3: Wild Hunt": 292030,
  "Baldur's Gate 3": 1086940,
  "Hogwarts Legacy": 990080,
  "Kingdom Come: Deliverance II": 1771300,
  "Clair Obscur: Expedition 33": 1903340,
  "Monster Hunter Wilds": 2246340,
  "Ghost of Tsushima": 2215430,
  "Assassin's Creed Shadows": 3159330,
  "Split Fiction": 2001120,
  "S.T.A.L.K.E.R. 2": 1643320,
  "Ready or Not": 1144200,
  "Forza Horizon 5": 1551360,
  "Dota 2": 570,
  "Cities: Skylines II": 949230,
  "Euro Truck Simulator 2": 227300,
};

const FILE = new URL("../updates.json", import.meta.url);
const today = new Date().toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" });
const money = cents => "$" + (cents / 100).toFixed(2).replace(".", ",");

async function fetchPrice(name, id) {
  const url = `https://store.steampowered.com/api/appdetails?appids=${id}&cc=tr&l=turkish&filters=basic,price_overview`;
  const res = await fetch(url, { headers: { "User-Agent": "wizard-price-bot" } });
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const d = (await res.json())[id]?.data;
  if (!d) throw new Error(`${name}: veri yok`);
  const storeUrl = `https://store.steampowered.com/app/${id}/`;
  const steamName = d.name;
  if (d.is_free) return { price: "Ücretsiz", priceNote: `Steam · free-to-play · ${today}`, priceUrl: storeUrl, steamName };
  const p = d.price_overview;
  if (!p) return null; // fiyat yayınlanmamış: mevcut bilgiyi koru
  const sale = p.discount_percent > 0;
  return {
    price: money(p.final),
    priceNote: sale ? `Steam TR · %${p.discount_percent} indirim (normal ${money(p.initial)}) · ${today}` : `Steam TR · ${today}`,
    priceUrl: storeUrl,
    steamName,
  };
}

const data = JSON.parse(await readFile(FILE, "utf8"));
const before = JSON.stringify(data.gamePrices || {});
const gamePrices = { ...(data.gamePrices || {}) };
let ok = 0, fail = 0;
for (const [name, id] of Object.entries(STEAM_IDS)) {
  try {
    const p = await fetchPrice(name, id);
    if (p) { gamePrices[name] = p; ok++; }
    console.log(`${name}: ${p ? p.price : "fiyat yok (atlandı)"}${p?.steamName ? "  [Steam: " + p.steamName + "]" : ""}`);
    if (p) delete p.steamName;
  } catch (e) { fail++; console.warn("UYARI", e.message); }
  await new Promise(r => setTimeout(r, 1500)); // Steam'i yormamak için
}

// Yalnızca fiyat değiştiyse (tarih hariç) dosyayı güncelle ve sürümü artır
const strip = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { ...v, priceNote: v.priceNote.replace(/ · [\d.]+$/, "") }])));
if (strip(gamePrices) !== strip(JSON.parse(before))) {
  data.gamePrices = gamePrices;
  data.version = (data.version || 0) + 1;
  data.date = new Date().toISOString().slice(0, 10);
  await writeFile(FILE, JSON.stringify(data, null, 2) + "\n");
  console.log(`updates.json güncellendi → sürüm ${data.version} (${ok} oyun, ${fail} hata)`);
} else {
  console.log(`Fiyat değişikliği yok (${ok} oyun, ${fail} hata)`);
}
if (ok === 0) process.exit(1);
