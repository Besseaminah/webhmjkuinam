import { aman, jawab, isi, muat, ubah, pemilikKode } from '../lib/gudang.mjs';
import { tambahAspirasi, raporPribadi, rapikanKode, Salah } from '../../public/inti.js';

/* Dua layanan tanpa login: kirim aspirasi dan buka rapor sendiri. Dibatasi per alamat internet. */
export default aman(async req => {
  const b = await isi(req);
  if (new URL(req.url).pathname === '/api/aspirasi') {
    if (b.situs) return jawab({ ok: 1 }); /* kolom jebakan untuk robot */
    await ubah('aspirasi', db => tambahAspirasi(db, b, new Date().toISOString())); return jawab({ ok: 1 });
  }
  const k = rapikanKode(b.kode), id = k.length === 10 && await pemilikKode(k); if (!id) throw new Salah(403, 'Kode tidak dikenal.');
  /* Rapor periode terakhir masih bisa dibuka selama satu periode sesudahnya. */
  const { db, per } = await muat(), lalu = per.daftar.at(-1); if (db.pengurus.some(p => p.id === id) || !lalu) return jawab(raporPribadi(db, id));
  return jawab(raporPribadi((await muat(lalu.id)).db, id));
});
export const config = { path: ['/api/aspirasi', '/api/rapor'], method: 'POST', rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 15 } };
