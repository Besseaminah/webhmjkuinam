import { randomUUID } from 'node:crypto';
import { penunjuk, aman, jawab, isi, muat, ubah, tutupPeriode, batalTutup, buatKodeRapor, tutupFoto, bukaFoto, buangFoto, tulisCatatan, bacaCatatan, buatCadangan, muatCadangan, ubahAkun, bacaAkun, gudang, siapa, profilAkun, acakSandi, cocokSandi, cekSandi, sandiBaru, kueMasuk, kueKeluar } from '../lib/gudang.mjs';
import { publik, kerja, kerjaArsip, urusRapor, simpan, hapus, sebagai, putuskan, pulihkan, sampah, catatan, catatanUntuk, intiKah, bolehRapor, isiRaker, kunciSemua, tutupKah, kelolaAkun, NAMA_KOL, Salah } from '../../public/inti.js';

const luar = (db, per) => ({ ...publik(db), arsip: per.daftar.map(({ id, periode, kabinet }) => ({ id, periode, kabinet })) });
const CDN = d => ({ 'cache-control': 'public, max-age=0, must-revalidate', 'netlify-cdn-cache-control': 'public, max-age=' + d });
export default aman(async req => {
  const p = new URL(req.url).pathname.replace(/^\/api\//, ''), baca = req.method === 'GET';
  if (baca && p === 'publik') { const { db, per } = await muat(); return jawab(luar(db, per), 200, CDN(10)); }
  if (baca && p.startsWith('arsip/')) { const { db, per } = await muat(p.slice(6) || '-'); return jawab(luar(db, per), 200, CDN(60)); }
  if (baca && p.startsWith('foto/')) {
    const id = p.slice(5); if (!/^[\w-]{36}$/.test(id)) throw new Salah(404, 'Foto tidak ada.');
    const [d, tutup] = await Promise.all([gudang().get('foto/' + id, { type: 'arrayBuffer' }), gudang().get('foto-tutup/' + id)]); if (!d || tutup) throw new Salah(404, 'Foto tidak ada.');
    return new Response(d, { headers: { 'content-type': new Uint8Array(d)[0] === 0x89 ? 'image/png' : 'image/jpeg', 'cache-control': 'public, max-age=3600', 'netlify-cdn-cache-control': 'public, max-age=300', 'x-content-type-options': 'nosniff' } });
  }
  const b = baca ? {} : await isi(req);
  if (p === 'keluar' && !baca) return jawab({ ok: 1 }, 200, { 'set-cookie': kueKeluar });
  const u = await siapa(req);
  if (p === 'saya' && baca) return jawab({ akun: u && profilAkun(u) });
  if (!u) throw new Salah(401, 'Silakan masuk lagi.');
  if (p === 'sandi' && !baca) {
    if (u.peran === 'departemen') throw new Salah(403, 'Kata sandi akun departemen diganti oleh inti.');
    cekSandi(b.baru); if (!cocokSandi(b.lama || '', u)) throw new Salah(400, 'Kata sandi lama salah.');
    const a = await ubahAkun(l => { const x = l.find(y => y.username === u.username); Object.assign(x, acakSandi(b.baru), { ganti: false, versi: x.versi + 1 }); return x; });
    return jawab({ akun: profilAkun(a) }, 200, { 'set-cookie': await kueMasuk(a) });
  }
  if (u.ganti) throw new Salah(403, 'Ganti kata sandi awal dulu.');
  if (p === 'kerja' && baca) return jawab(kerja((await muat()).db, u));
  const kini = new Date().toISOString(), selesai = ({ db, per }, x = {}) => jawab({ ...x, publik: luar(db, per), kerja: kerja(db, u) });
  if (!baca && ['simpan', 'hapus', 'pulihkan'].includes(p) && !NAMA_KOL.includes(b.kol)) throw new Salah(400, 'Permintaan tidak dikenal.');
  if (p === 'simpan' && !baca) {
    const kol = String(b.kol); let lama, dulu, c;
    const h = await ubah(kol, d => { const a = sebagai(d, u, b.siapa); lama = structuredClone(kol === 'profil' ? d.profil : d[kol]?.find(r => r.id === b.rec?.id)); dulu = d[kol]?.length; const r = simpan(d, a, kol, b.rec, kini); c = catatan(d, a, kol, lama ? 'mengubah' : 'menambah', lama, r, kini); if (d[kol].length - dulu > 1) c.beda = `${d[kol].length - dulu} kegiatan berulang`; return r; });
    if (lama?.foto && lama.foto !== h.hasil.foto) await buangFoto(lama.foto);
    await tulisCatatan(h.lembar, [c]); return selesai(h, { rec: h.hasil });
  }
  if (p === 'hapus' && !baca) {
    const kol = String(b.kol); let c; const h = await ubah(kol, d => { const a = sebagai(d, u, b.siapa), r = hapus(d, a, kol, b.id, b.rev, kini); c = r && catatan(d, a, kol, 'menghapus', r, null, kini); return r; });
    await tutupFoto(h.hasil?.foto); if (c) await tulisCatatan(h.lembar, [c]); return selesai(h);
  }
  if (p === 'pulihkan' && !baca) {
    const kol = String(b.kol); let c; const h = await ubah(kol, d => { const a = sebagai(d, u, b.siapa), r = pulihkan(d, a, kol, b.id, kini); c = catatan(d, a, kol, 'memulihkan', null, r, kini); return r; });
    await bukaFoto(h.hasil.foto); await tulisCatatan(h.lembar, [c]); return selesai(h);
  }
  if (p === 'putuskan' && !baca) { let c; const h = await ubah('kegiatan', d => { const a = sebagai(d, u, b.siapa), l = putuskan(d, a, b.ids, b.setuju === true, kini); c = l.map(r => catatan(d, a, 'kegiatan', b.setuju === true ? 'menyetujui jadwal' : 'menolak jadwal', null, r, kini)); }); await tulisCatatan(h.lembar, c); return selesai(h); }
  if (p === 'raker' && !baca) {
    /* Seluruh baris diperiksa dulu, lalu proker ditulis, lalu KPI. Kalau diulang, yang sudah ada dilewati. */
    let a, n1; await ubah('proker', d => { a = sebagai(d, u, b.siapa); n1 = isiRaker(d, a, b, kini); }); let n2; const h = await ubah('indikator', d => { n2 = isiRaker(d, a, b, kini); });
    const n = { proker: n1.proker, kpi: n2.kpi, lewat: n2.lewat }; if (n.proker + n.kpi) await tulisCatatan(h.lembar, [{ pada: kini, oleh: a.nama, aksi: 'mengisi raker', kol: 'indikator', dep: String(b.dep), nama: `${n.proker} proker dan ${n.kpi} KPI`, beda: '' }]); return selesai(h, { n });
  }
  if (p === 'kunci-semua' && !baca) { let c; const h = await ubah('indikator', d => { const a = sebagai(d, u, b.siapa), l = kunciSemua(d, a, String(b.tw), b.dep ? String(b.dep) : '', kini); c = l.map(r => catatan(d, a, 'indikator', 'mengunci target', null, r, kini)); }); await tulisCatatan(h.lembar, c); return selesai(h, { n: c.length }); }
  if (p === 'riwayat' && baca) { const { db, lembar } = await muat(); return jawab({ catatan: catatanUntuk(await bacaCatatan(lembar), u), sampah: sampah(db, u, kini) }); }
  if (p === 'cadangan' && baca) { if (!kelolaAkun(u)) throw new Salah(403, 'Hanya inti yang mengunduh cadangan.'); return jawab(await buatCadangan(), 200, { 'content-disposition': `attachment; filename="cadangan-hmjk-${kini.slice(0, 10)}.json"` }); }
  if (p === 'muat-cadangan' && !baca) { if (!kelolaAkun(u)) throw new Salah(403, 'Hanya inti yang memuat cadangan.'); await muatCadangan(b.cadangan); return selesai(await muat()); }
  if (p === 'turunkan-foto' && !baca) { if (!intiKah(u)) throw new Salah(403, 'Hanya inti yang menurunkan foto arsip.'); await tutupFoto(String(b.url)); return jawab({ ok: 1 }); }
  if (baca && p.startsWith('arsip-kerja/')) return jawab(kerjaArsip((await muat(p.slice(12) || '-')).db, u));
  if (p === 'kode-rapor' && !baca) { if (!urusRapor(u)) throw new Salah(403, 'Hanya inti dan Hubin yang membuat kode rapor.'); const o = (await muat()).db.pengurus.find(x => x.id === b.id); if (!o) throw new Salah(404, 'Pengurus tidak ada.'); if (!bolehRapor(u, o.dep)) throw new Salah(403, 'Kode untuk anggota Hubin dibuat oleh inti.'); return jawab({ nama: o.nama, kode: await buatKodeRapor(o.id) }); }
  if (p === 'tutup' && !baca) {
    await tutupPeriode(u, b, new Date().toISOString());
    /* Anggota lama tidak boleh ikut masuk ke periode baru. */
    if (b.kunci) await ubahAkun(l => { for (const x of l) if (x.peran === 'departemen') Object.assign(x, acakSandi(sandiBaru()), { versi: Date.now() }); });
    const { db, per } = await muat(); return jawab({ publik: luar(db, per), kerja: kerja(db, u) });
  }
  if (p === 'batal-tutup' && !baca) { await batalTutup(u); const { db, per } = await muat(); return jawab({ publik: luar(db, per), kerja: kerja(db, u) }); }
  if (p === 'foto' && !baca) {
    const m = /^data:image\/(?:jpeg|png);base64,([A-Za-z0-9+/=]+)$/.exec(b.data || ''), d = m && Buffer.from(m[1], 'base64');
    if (!d || !((d[0] === 0xff && d[1] === 0xd8) || d.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') || d.length > 1.5e6) throw new Salah(400, 'Foto harus JPEG atau PNG di bawah 1,5 MB.');
    const id = randomUUID(); await gudang().set('foto/' + id, new Blob([d])); return jawab({ url: '/api/foto/' + id });
  }
  if (p.startsWith('akun')) {
    if (!kelolaAkun(u)) throw new Salah(403, 'Hanya inti yang mengelola akun.');
    const akunDicatat = async (aksi, nama) => tulisCatatan((await penunjuk()).per.aktif, [{ pada: new Date().toISOString(), oleh: u.nama, aksi, kol: 'akun', dep: 'inti', nama, beda: '' }]);
    if (p === 'akun' && baca) return jawab({ akun: (await bacaAkun()).map(profilAkun) });
    if (p === 'akun') {
      const peran = String(b.peran), { db } = await muat(), D = peran === 'departemen' && db.departemen.find(d => d.id === b.dep);
      if (peran === 'departemen') {
        if (!D) throw new Salah(400, 'Departemen tidak dikenal.');
        const sandi = sandiBaru();
        await ubahAkun(l => { if (l.some(x => x.username === D.id || (x.peran === 'departemen' && x.dep === D.id))) throw new Salah(400, 'Departemen ini sudah punya akun.'); l.push({ username: D.id, nama: D.nama, peran, dep: D.id, versi: Date.now(), ganti: false, ...acakSandi(sandi) }); });
        await akunDicatat('membuat akun', D.id); return jawab({ username: D.id, sandi });
      }
      const username = String(b.username || '').trim().toLowerCase(), nama = String(b.nama || '').trim().slice(0, 100);
      if (!nama || !/^[a-z0-9._-]{3,40}$/.test(username)) throw new Salah(400, 'Isi nama. Username 3 sampai 40 huruf kecil atau angka.');
      if (peran === 'wakil' && !tutupKah(u)) throw new Salah(403, 'Akun Wakil Ketua Internal hanya bisa dibuat oleh Wakil Ketua Internal.');
      if (!['wakil', 'inti', 'bendahara'].includes(peran)) throw new Salah(400, 'Peran tidak dikenal.');
      if (db.departemen.some(d => d.id === username)) throw new Salah(400, 'Username itu disiapkan untuk akun departemen.');
      const sandi = sandiBaru();
      await ubahAkun(l => { if (l.some(x => x.username === username)) throw new Salah(400, 'Username sudah dipakai.'); l.push({ username, nama, peran, dep: 'inti', versi: Date.now(), ganti: true, ...acakSandi(sandi) }); });
      await akunDicatat('membuat akun', username); return jawab({ username, sandi });
    }
    if (b.username === u.username) throw new Salah(400, 'Tidak bisa untuk akunmu sendiri.');
    if (!tutupKah(u) && (await bacaAkun()).some(x => x.username === b.username && x.peran === 'wakil')) throw new Salah(403, 'Akun Wakil Ketua Internal hanya bisa diubah oleh Wakil Ketua Internal.');
    if (p === 'akun-reset') { const sandi = sandiBaru(); await ubahAkun(l => { const x = l.find(y => y.username === b.username); if (!x) throw new Salah(404, 'Akun tidak ada.'); Object.assign(x, acakSandi(sandi), { ganti: x.peran !== 'departemen', versi: Date.now() }); }); await akunDicatat('mengganti kata sandi', b.username); return jawab({ username: b.username, sandi }); }
    if (p === 'akun-hapus') { await ubahAkun(l => { const i = l.findIndex(y => y.username === b.username); if (i >= 0) l.splice(i, 1); }); await akunDicatat('menghapus akun', String(b.username)); return jawab({ ok: 1 }); }
  }
  throw new Salah(404, 'Alamat tidak dikenal.');
});
export const config = { path: '/api/*', excludedPath: ['/api/masuk', '/api/mulai', '/api/aspirasi', '/api/rapor'], method: ['GET', 'POST'] };
