// ag.js — AĞ KATMANI: uygulamanın buluta konuşan tek parçası
// Ekran (ekran.js) HTTP bilmez; sadece bu dosyadaki fonksiyonları çağırır.

class BulutHatasi extends Error {
  constructor(mesaj, kod) {
    super(mesaj);
    this.name = "BulutHatasi";
    this.kod = kod;
  }
}

class BulutaUlasilamadi extends BulutHatasi {
  constructor(mesaj) {
    super(mesaj, null);
    this.name = "BulutaUlasilamadi";
  }
}

function bekle(ms) {
  return new Promise(coz => setTimeout(coz, ms));
}

// ------------------------------------------------------- B1: adres üretimi
async function adresYap(yol) {
  return `${AYAR.DB_URL}/${yol}.json`;
}

async function arizaBildir(lab, cihaz, aciklama) {
  const kimlik = "ariza-" + crypto.randomUUID().replaceAll("-", "").slice(0, 12);
  const kayit = { lab, cihaz, aciklama, durum: "acik", zaman: new Date().toISOString() };
  await istekGonder("PUT", `${AYAR.DUGUM}/${kimlik}`, kayit);
  return kimlik;
}

// ------------------------------------------------------- B2-B5: CRUD
async function arizaBildir(lab, cihaz, aciklama) {
  const kayit = { lab, cihaz, aciklama, durum: "acik", zaman: new Date().toISOString() };
  const cevap = await istekGonder("POST", AYAR.DUGUM, kayit);
  return cevap.name;
}

async function arizalariListele() {
  return (await istekGonder("GET", AYAR.DUGUM)) || {};
}

async function durumGuncelle(kimlik, durum) {
  return istekGonder("PATCH", `${AYAR.DUGUM}/${kimlik}`, { durum });
}

async function arizaSil(kimlik) {
  await istekGonder("DELETE", `${AYAR.DUGUM}/${kimlik}`);
}
