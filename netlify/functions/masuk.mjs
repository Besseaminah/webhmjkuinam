import { aman, jawab, isi, bacaAkun, ubahAkun, cocokSandi, acakSandi, cekSandi, kueMasuk, profilAkun, sidik } from '../lib/gudang.mjs';
import { Salah } from '../../public/inti.js';
import { SIDIK_KODE_AWAL } from '../lib/kode-awal.mjs';

export default aman(async req => {
  const b = await isi(req);
  if (new URL(req.url).pathname === '/api/mulai') {
    /* Hanya bisa sekali, selama belum ada akun. */
    if (sidik(String(b.kode || '').trim()) !== SIDIK_KODE_AWAL) throw new Salah(403, 'Kode awal salah.');
    cekSandi(b.sandi); const nama = String(b.nama || '').trim().slice(0, 100), username = String(b.username || '').trim().toLowerCase();
    if (!nama || !/^[a-z0-9._-]{3,40}$/.test(username)) throw new Salah(400, 'Isi nama. Username 3 sampai 40 huruf kecil atau angka.');
    const a = await ubahAkun(l => { if (l.length) throw new Salah(403, 'Akun pertama sudah dibuat.'); const x = { username, nama, peran: 'wakil', dep: 'inti', versi: 1, ...acakSandi(b.sandi) }; l.push(x); return x; });
    return jawab({ akun: profilAkun(a) }, 200, { 'set-cookie': await kueMasuk(a) });
  }
  const a = (await bacaAkun()).find(x => x.username === String(b.username || '').trim().toLowerCase());
  if (!cocokSandi(b.sandi || '', a)) throw new Salah(401, 'Username atau kata sandi salah.');
  return jawab({ akun: profilAkun(a) }, 200, { 'set-cookie': await kueMasuk(a) });
});
export const config = { path: ['/api/masuk', '/api/mulai'], method: 'POST', rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 20 } };
