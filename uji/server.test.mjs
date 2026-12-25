import test from 'node:test'; import assert from 'node:assert/strict'; import { mkdtempSync, readFileSync } from 'node:fs'; import { tmpdir } from 'node:os';
import { BlobsServer } from '@netlify/blobs/server';
const srv = new BlobsServer({ directory: mkdtempSync(tmpdir() + '/b'), token: 't' }), { port } = await srv.start();
/* Tiruan lokal memeriksa versi dan menulis dalam dua langkah. Antrean ini membuatnya utuh, seperti yang dijanjikan onlyIfMatch. */
const putAsli = srv.put.bind(srv); let antre = Promise.resolve(); srv.put = r => (antre = antre.then(() => putAsli(r)));
process.env.NETLIFY_BLOBS_CONTEXT = Buffer.from(JSON.stringify({ edgeURL: `http://localhost:${port}`, uncachedEdgeURL: `http://localhost:${port}`, siteID: 's', token: 't' })).toString('base64');
const api = (await import('../netlify/functions/api.mjs')).default, masuk = (await import('../netlify/functions/masuk.mjs')).default, umum = (await import('../netlify/functions/umum.mjs')).default, B = 'https://hmjk.test';
const KODE = process.env.KODE || readFileSync(new URL('../KODE-AWAL.txt', import.meta.url), 'utf8').match(/(?:[0-9a-f]{6}-){4}[0-9a-f]{6}/)[0];
async function call(p, body, kue, h = {}) { const r = await (/^(masuk|mulai)$/.test(p) ? masuk : /^(aspirasi|rapor)$/.test(p) ? umum : api)(new Request(B + '/api/' + p, body ? { method: 'POST', body: JSON.stringify(body), headers: { origin: B, 'content-type': 'application/json', cookie: kue || '', ...h } } : { headers: { cookie: kue || '' } })); return { s: r.status, j: r.headers.get('content-type')?.includes('json') ? await r.json() : null, kue: r.headers.get('set-cookie')?.split(';')[0] }; }
const S = 'sandi-panjang-1'; let inti, p2, hubin, bend;
async function buat(peran, dep) { const { j } = await call('akun', { username: 'bend', nama: 'Bendahara', peran, dep }, inti), m = await call('masuk', { username: j.username, sandi: j.sandi }); if (peran === 'departemen') return m.kue; assert.equal((await call('kerja', null, m.kue)).s, 403); return (await call('sandi', { lama: j.sandi, baru: S }, m.kue)).kue; }
const proker = async k => (await call('kerja', null, k)).j.proker.find(x => x.nama === 'Kelas');
test('akun awal sekali saja', async () => { assert.equal((await call('mulai', { kode: 'x', nama: 'A', username: 'wakil', sandi: S })).s, 403); const r = await call('mulai', { kode: KODE, nama: 'Wakil', username: 'wakil', sandi: S }); assert.equal(r.s, 200); inti = r.kue; assert.equal((await call('mulai', { kode: KODE, nama: 'B', username: 'maling', sandi: S })).s, 403); });
test('buat akun', async () => { p2 = await buat('departemen', 'p2'); hubin = await buat('departemen', 'hubin'); bend = await buat('bendahara'); assert.equal((await call('akun', { peran: 'departemen', dep: 'p2' }, inti)).s, 400); assert.equal((await call('akun', { username: 'danus', nama: 'x', peran: 'inti' }, inti)).s, 400); assert.equal((await call('sandi', { lama: 'x', baru: S }, p2)).s, 403); assert.equal((await call('akun', { username: 'x12', nama: 'x', peran: 'inti' }, p2)).s, 403); assert.equal((await call('masuk', { username: 'p2', sandi: 'salah' })).s, 401); });
const keg = async k => (await call('kerja', null, k)).j.kegiatan;
let PK;
test('proker departemen langsung publik, catatan tidak', async () => { const r = await call('simpan', { kol: 'proker', rec: { nama: 'Kelas', dep: 'p2', status: 'Berjalan', catatan: 'RAHASIA' } }, p2); assert.equal(r.s, 200); PK = r.j.rec.id; const t = JSON.stringify((await call('publik')).j); assert.match(t, /"Kelas"/); assert.doesNotMatch(t, /RAHASIA|usul|riwayat|hash/); });
test('banyak kegiatan per proker, usul disetujui sekaligus', async () => {
  const r = await call('simpan', { kol: 'kegiatan', rec: { proker: PK, mulai: '2027-01-31', status: 'Rencana', ulang: 'bulan', kali: 3 } }, p2); assert.equal(r.s, 200); assert.equal((await call('publik')).j.kegiatan.length, 0);
  const l = await keg(hubin), ids = l.map(x => x.id); assert.deepEqual(l.map(x => x.usul.mulai), ['2027-01-31', '2027-02-28', '2027-03-31']); assert.equal((await call('putuskan', { ids, setuju: true }, p2)).s, 403);
  assert.equal((await call('putuskan', { ids, setuju: true }, hubin)).s, 200); assert.equal((await call('putuskan', { ids, setuju: true }, hubin)).s, 409); const p = (await call('publik')).j.kegiatan; assert.deepEqual(p.map(x => x.mulai), ['2027-01-31', '2027-02-28', '2027-03-31']); assert.deepEqual(p.map(x => x.nama), ['Pertemuan 1', 'Pertemuan 2', 'Pertemuan 3']);
  assert.equal((await call('simpan', { kol: 'kegiatan', rec: { ...l[0], rev: 2, usul: undefined, mulai: '2027-02-01' } }, hubin)).s, 400);
  assert.equal((await call('simpan', { kol: 'kegiatan', rec: { proker: PK, mulai: '2027-01-01', ulang: 'pekan', kali: 500 } }, hubin)).s, 400);
});
test('target KPI terkunci', async () => {
  assert.equal((await call('cadangan', null, hubin)).s, 403); assert.equal((await call('turunkan-foto', { url: 'x' }, p2)).s, 403);
  const r = (await call('simpan', { kol: 'indikator', rec: { nama: 'Peserta', dep: 'p2', tw: '1', target: 60, hasil: 45, kunci: 'on' } }, p2)).j.rec; assert.equal(r.kunci, false);
  const k = (await call('simpan', { kol: 'indikator', rec: { ...r, kunci: 'on' } }, inti)).j.rec; assert.equal(k.kunci, true);
  const x = (await call('simpan', { kol: 'indikator', rec: { id: k.id, rev: k.rev, target: 45, hasil: 50 } }, p2)).j.rec; assert.equal(x.target, 60); assert.equal(x.hasil, 50); assert.equal(x.kunci, true); assert.equal((await call('hapus', { kol: 'indikator', id: x.id, rev: x.rev }, p2)).s, 403);
  const y = (await call('simpan', { kol: 'indikator', rec: { ...x, target: 50 } }, inti)).j.rec; assert.deepEqual([y.ubahTarget[0].dari, y.ubahTarget[0].ke], [60, 50]);
});
test('hapus, foto tertutup, pulihkan, catatan', async () => {
  const f = (await call('foto', { data: 'data:image/jpeg;base64,' + Buffer.from([255, 216, 255, 2]).toString('base64') }, p2)).j.url, r = (await call('simpan', { kol: 'dokumentasi', rec: { judul: 'DOKHAPUS', dep: 'p2', foto: f } }, p2)).j.rec, u = f.slice(5);
  assert.equal((await call(u)).s, 200); assert.equal((await call('hapus', { kol: 'dokumentasi', id: r.id, rev: r.rev }, p2)).s, 200); assert.equal((await call(u)).s, 404); assert.doesNotMatch(JSON.stringify([(await call('publik')).j, (await call('kerja', null, inti)).j]), /DOKHAPUS/);
  assert.equal((await call('riwayat', null, p2)).j.sampah[0].nama, 'DOKHAPUS'); assert.equal((await call('pulihkan', { kol: 'dokumentasi', id: r.id }, hubin)).s, 403); assert.equal((await call('pulihkan', { kol: 'dokumentasi', id: r.id }, p2)).s, 200); assert.equal((await call(u)).s, 200); assert.match(JSON.stringify((await call('publik')).j), /DOKHAPUS/);
  const c = (await call('riwayat', null, inti)).j.catatan; assert.deepEqual(c.slice(0, 3).map(x => x.aksi), ['memulihkan', 'menghapus', 'menambah']); assert.ok(c.some(x => /Target: 60 menjadi 50/.test(x.beda))); assert.ok(c.some(x => x.kol === 'akun')); const d = (await call('riwayat', null, p2)).j.catatan; assert.ok(d.every(x => x.dep === 'p2' && x.kol !== 'akun'));
  const g = (await call('foto', { data: 'data:image/jpeg;base64,' + Buffer.from([255, 216, 255, 3]).toString('base64') }, p2)).j.url, s = (await call('kerja', null, p2)).j.dokumentasi.find(x => x.id === r.id); await call('simpan', { kol: 'dokumentasi', rec: { ...s, foto: g } }, p2); assert.equal((await call(u)).s, 404); assert.equal((await call(g.slice(5))).s, 200);
});
test('hapus proker menyembunyikan kegiatannya, pulih mengembalikan', async () => { const n = (await call('publik')).j.kegiatan.length, r = await proker(p2); await call('hapus', { kol: 'proker', id: r.id, rev: r.rev }, p2); assert.equal((await call('publik')).j.kegiatan.length, n - 3); await call('pulihkan', { kol: 'proker', id: r.id }, p2); assert.equal((await call('publik')).j.kegiatan.length, n); });
test('hak akses', async () => { for (const [k, rec, kue] of [['proker', { nama: 'X', dep: 'danus' }, p2], ['kas', { tanggal: '2027-01-01', ket: 'x', jumlah: 1, dep: 'p2' }, p2], ['kas', { tanggal: '2027-01-01', ket: 'x', jumlah: 1, dep: 'inti' }, inti], ['surat', { nomor: '1', tanggal: '2027-01-01', perihal: 'x', dep: 'p2' }, p2], ['profil', { kabinet: 'x' }, p2]]) assert.equal((await call('simpan', { kol: k, rec }, kue)).s, 403, k); assert.equal((await call('simpan', { kol: 'kas', rec: { tanggal: '2027-01-01', ket: 'x', jumlah: 1, dep: 'inti' } }, bend)).s, 200); const k = (await call('kerja', null, p2)).j; assert.equal(k.kas, undefined); assert.equal(k.profil, undefined); assert.equal((await call('simpan', { kol: '__proto__', rec: {} }, inti)).s, 400); });
test('verifikasi hanya inti', async () => { const r = await call('simpan', { kol: 'indikator', rec: { nama: 'i', dep: 'p2', tw: '2', target: 10, hasil: 5, verif: 'on' } }, p2); assert.equal(r.j.rec.verif, false); });
test('tanpa login, asal lain, sesi palsu', async () => { assert.equal((await call('kerja')).s, 401); assert.equal((await call('simpan', { kol: 'proker', rec: {} }, inti, { origin: 'https://jahat.test' })).s, 403); assert.equal((await call('kerja', null, p2 + 'x')).s, 401); });
test('beberapa simpan bersamaan tidak saling menimpa', async () => { const n = (await call('publik')).j.dokumentasi.length, a = await Promise.all([...Array(5)].map((_, i) => call('simpan', { kol: 'dokumentasi', rec: { judul: 'd' + i, dep: 'p2', foto: 'https://a.b/c.jpg' } }, p2))); const ok = a.filter(x => x.s === 200).length; assert.equal((await call('publik')).j.dokumentasi.length, n + ok); assert.ok(ok >= 1); console.log('berhasil', ok, 'dari 5'); });
test('bentrok versi ditolak', async () => { const r = await proker(p2); assert.equal((await call('simpan', { kol: 'proker', rec: { ...r, deskripsi: 'a' } }, p2)).s, 200); assert.equal((await call('simpan', { kol: 'proker', rec: { ...r, deskripsi: 'b' } }, p2)).s, 409); });
test('foto', async () => { assert.equal((await call('foto', { data: 'data:image/jpeg;base64,' + Buffer.from('<svg>').toString('base64') }, p2)).s, 400); const r = await call('foto', { data: 'data:image/jpeg;base64,' + Buffer.from([255, 216, 255, 1]).toString('base64') }, p2); assert.equal((await call(r.j.url.slice(5))).s, 200); });
test('akun dihapus langsung keluar', async () => { await call('akun-hapus', { username: 'bend' }, inti); assert.equal((await call('kerja', null, bend)).s, 401); });
test('nama pengisi dari akun bersama', async () => { const o = await call('simpan', { kol: 'pengurus', rec: { nama: 'Rani', jabatan: 'Anggota', dep: 'p2' } }, p2), i = o.j.rec.id, h = await call('simpan', { kol: 'pengurus', rec: { nama: 'Dimas', jabatan: 'Anggota', dep: 'hubin' } }, hubin); const isi = async siapa => (await call('simpan', { kol: 'proker', rec: { ...await proker(p2) }, siapa }, p2)).j.rec.oleh; assert.equal(await isi(i), 'Rani, Pendidikan dan Penelitian'); assert.equal(await isi(h.j.rec.id), 'Pendidikan dan Penelitian'); });
test('ganti sandi departemen memutus semua sesi lama', async () => { const r = await call('akun-reset', { username: 'p2' }, inti); assert.equal((await call('kerja', null, p2)).s, 401); const m = await call('masuk', { username: 'p2', sandi: r.j.sandi }); assert.equal((await call('kerja', null, m.kue)).s, 200); });
test('kegiatan masa depan dan proker belum selesai tidak bisa Terlaksana', async () => {
  const p = (await call('simpan', { kol: 'proker', rec: { nama: 'Cek', dep: 'inti', status: 'Rencana' } }, inti)).j.rec, K = m => ({ kol: 'kegiatan', rec: { proker: p.id, mulai: m, status: 'Terlaksana' } });
  assert.equal((await call('simpan', K('2999-01-01'), inti)).s, 400); assert.equal((await call('simpan', K(''), inti)).s, 400); assert.equal((await call('simpan', K('2026-01-01'), inti)).s, 200);
  const k = (await call('simpan', { kol: 'kegiatan', rec: { proker: p.id, mulai: '2026-02-01', status: 'Rencana' } }, inti)).j.rec, sel = async () => (await call('simpan', { kol: 'proker', rec: { ...p, status: 'Terlaksana' } }, inti)).s;
  assert.equal(await sel(), 400); await call('simpan', { kol: 'kegiatan', rec: { ...k, status: 'Batal' } }, inti); assert.equal(await sel(), 200);
});
test('KPI inti diperiksa Hubin', async () => {
  const a = (await call('simpan', { kol: 'indikator', rec: { nama: 'KPIINTI', dep: 'inti', tw: '3', target: 10, hasil: 9, kunci: 'on', verif: 'on' } }, inti)).j.rec; assert.equal(a.verif, false); assert.equal(a.kunci, false);
  const h = (await call('simpan', { kol: 'indikator', rec: { ...a, hasil: 1, target: 1, verif: 'on' } }, hubin)).j.rec; assert.deepEqual([h.verif, h.kunci, h.hasil, h.target], [true, true, 9, 10]);
  const b = (await call('simpan', { kol: 'indikator', rec: { ...h, target: 5, hasil: 10 } }, inti)).j.rec; assert.deepEqual([b.target, b.verif, b.kunci], [10, false, true]); assert.equal((await call('hapus', { kol: 'indikator', id: b.id, rev: b.rev }, inti)).s, 403); assert.equal((await call('hapus', { kol: 'indikator', id: b.id, rev: b.rev }, hubin)).s, 403);
  assert.equal((await call('simpan', { kol: 'indikator', rec: { nama: 'x', dep: 'inti', target: 1 } }, hubin)).s, 403);
});
test('logo PNG diterima', async () => { const r = await call('foto', { data: 'data:image/png;base64,' + Buffer.from('89504e470d0a1a0a00', 'hex').toString('base64') }, inti); assert.equal(r.s, 200); const x = await api(new Request(B + r.j.url)); assert.equal(x.headers.get('content-type'), 'image/png'); });
test('hanya Wakil Ketua Internal yang menutup periode dan memberi peran itu', async () => {
  const j = (await call('akun', { username: 'sekum', nama: 'Sekum', peran: 'inti' }, inti)).j, m = await call('masuk', { username: 'sekum', sandi: j.sandi }), sekum = (await call('sandi', { lama: j.sandi, baru: S }, m.kue)).kue;
  for (const [p, b] of [['tutup', { periode: '2028', ketik: '2027' }], ['batal-tutup', {}], ['akun', { username: 'palsu', nama: 'x', peran: 'wakil' }], ['akun-reset', { username: 'wakil' }], ['akun-hapus', { username: 'wakil' }]]) assert.equal((await call(p, b, sekum)).s, 403, p);
  { const q = (await call('akun', { username: 'bend2', nama: 'B', peran: 'bendahara' }, inti)).j, w = await call('masuk', { username: 'bend2', sandi: q.sandi }), b2 = (await call('sandi', { lama: q.sandi, baru: S }, w.kue)).kue; assert.equal((await call('tutup', { periode: '2028', ketik: '2027' }, b2)).s, 403); }
  assert.equal((await call('cadangan', null, sekum)).s, 200); assert.equal((await call('kerja', null, inti)).s, 200);
  assert.equal((await call('akun', { username: 'wakilbaru', nama: 'Baru', peran: 'wakil' }, inti)).s, 200);
});
test('hasil raker: sekali simpan, aman diulang, ditolak utuh kalau ada baris salah', async () => {
  { const m = (await call('akun-reset', { username: 'p2' }, inti)).j; p2 = (await call('masuk', { username: 'p2', sandi: m.sandi })).kue; }
  const L = [{ proker: 'Raker A', pj: 'X', nama: 'Peserta', target: '80', satuan: 'orang', tw: '1' }, { proker: 'raker a ', nama: 'Nilai naik', target: '70', satuan: '%', tw: '2' }, { proker: 'Raker B' }, { nama: 'Lama surat', target: '3', satuan: 'hari', arah: 'Maksimal', tw: '1' }];
  const sblm = (await call('kerja', null, p2)).j.proker.length, x = await call('raker', { dep: 'p2', baris: [...L, { proker: 'Raker C', nama: 'Tanpa target', tw: '1' }] }, p2); assert.equal(x.s, 400); assert.match(x.j.salah, /Baris 5/); assert.equal((await call('kerja', null, p2)).j.proker.length, sblm);
  assert.deepEqual((await call('raker', { dep: 'p2', baris: L }, p2)).j.n, { proker: 2, kpi: 3, lewat: 0 }); assert.deepEqual((await call('raker', { dep: 'p2', baris: L }, p2)).j.n, { proker: 0, kpi: 0, lewat: 3 });
  assert.equal((await call('raker', { dep: 'danus', baris: L }, p2)).s, 403); const k = (await call('kerja', null, p2)).j, a = k.indikator.filter(i => i.proker === k.proker.find(p => p.nama === 'Raker A').id); assert.equal(a.length, 2); assert.equal(a[0].hasil, null);
  assert.equal((await call('kunci-semua', { tw: '1', dep: 'p2' }, p2)).s, 400); assert.ok((await call('kunci-semua', { tw: '1', dep: 'p2' }, inti)).j.n >= 2);
  const { persen, persenLangkah } = await import('../public/inti.js'); assert.deepEqual([persen({ target: 3, hasil: 2, arah: 'Maksimal' }), persen({ target: 3, hasil: 6, arah: 'Maksimal' }), persen({ target: 3, hasil: null, arah: 'Maksimal' }), persen({ target: 200, hasil: 199 }), persenLangkah({ langkah: [{ s: 1 }, { s: .5 }, { s: 0 }] })], [100, 50, 0, 99, 50]);
});
test('draf pengumuman tidak bocor', async () => { const s = (judul, draf) => call('simpan', { kol: 'berita', rec: { judul, dep: 'hubin', tanggal: '2027-01-01', isi: 'isi', draf } }, hubin); assert.equal((await s('BERITA', '')).s, 200); await s('RAHASIADRAF', 'on'); const t = JSON.stringify((await call('publik')).j); assert.match(t, /BERITA/); assert.doesNotMatch(t, /RAHASIADRAF/); const m = (await call('akun-reset', { username: 'p2' }, inti)).j; p2 = (await call('masuk', { username: 'p2', sandi: m.sandi })).kue; assert.doesNotMatch(JSON.stringify((await call('kerja', null, p2)).j), /RAHASIADRAF/); });
test('aspirasi: anonim masuk, isi asli tidak publik, tidak bisa diubah', async () => {
  assert.equal((await call('aspirasi', { isi: 'pendek' })).s, 400); assert.equal((await call('aspirasi', { isi: 'ISIASLI yang cukup panjang', topik: 'Akademik', kontak: '0800' })).s, 200); assert.equal((await call('aspirasi', { isi: 'robot robot robot', situs: 'x' })).s, 200);
  assert.equal((await call('kerja', null, p2)).j.aspirasi, undefined); const a = (await call('kerja', null, inti)).j.aspirasi; assert.equal(a.length, 1);
  assert.equal((await call('simpan', { kol: 'aspirasi', rec: a[0] }, p2)).s, 403); assert.equal((await call('simpan', { kol: 'aspirasi', rec: { ...a[0], tampil: 'on' } }, inti)).s, 400);
  const r = await call('simpan', { kol: 'aspirasi', rec: { ...a[0], isi: 'DIGANTI', tampil: 'on', ringkas: 'Ringkas', tanggapan: 'Jawab', status: 'Diproses' } }, inti); assert.equal(r.j.rec.isi, 'ISIASLI yang cukup panjang'); const t = JSON.stringify((await call('publik')).j); assert.match(t, /Ringkas/); assert.doesNotMatch(t, /ISIASLI|0800/);
});
test('rapor: hanya pemilik kode, inti, dan Hubin', async () => {
  const o = (await call('kerja', null, inti)).j.pengurus.find(x => x.dep === 'p2').id, R = { orang: o, tw: '1', n1: '5', n2: '4', n3: '4', n4: '3', n5: '4', catatan: 'CATATANRAPOR' };
  assert.equal((await call('simpan', { kol: 'rapor', rec: R }, p2)).s, 403); assert.equal((await call('simpan', { kol: 'rapor', rec: { ...R, n1: '9' } }, hubin)).s, 400); const x = await call('simpan', { kol: 'rapor', rec: R }, hubin); assert.equal(x.s, 200); assert.equal((await call('simpan', { kol: 'rapor', rec: R }, hubin)).s, 400);
  assert.equal((await call('kode-rapor', { id: o }, p2)).s, 403); const k1 = (await call('kode-rapor', { id: o }, hubin)).j.kode; assert.equal((await call('rapor', { kode: k1.toLowerCase() })).j.rapor.length, 0);
  await call('simpan', { kol: 'rapor', rec: { ...x.j.rec, terbit: 'on' } }, hubin); assert.equal((await call('rapor', { kode: k1 })).j.rapor[0].catatan, 'CATATANRAPOR');
  const k2 = (await call('kode-rapor', { id: o }, inti)).j.kode; assert.equal((await call('rapor', { kode: k1 })).s, 403); assert.equal((await call('rapor', { kode: k2 })).s, 200); assert.equal((await call('rapor', { kode: '' })).s, 403);
  assert.doesNotMatch(JSON.stringify([(await call('publik')).j, (await call('kerja', null, p2)).j]), /CATATANRAPOR/);
});
test('rapor anggota Hubin hanya lewat inti', async () => {
  const o = (await call('kerja', null, inti)).j.pengurus.find(x => x.dep === 'hubin').id, R = { orang: o, tw: '1', n1: '5', n2: '5', n3: '5', n4: '5', n5: '5', catatan: 'RAPORHUBIN' };
  assert.equal((await call('simpan', { kol: 'rapor', rec: R }, hubin)).s, 403); assert.equal((await call('simpan', { kol: 'rapor', rec: R }, inti)).s, 200); assert.equal((await call('kode-rapor', { id: o }, hubin)).s, 403); assert.doesNotMatch(JSON.stringify([(await call('kerja', null, hubin)).j, (await call('riwayat', null, hubin)).j]), /RAPORHUBIN/);
});
let KR;
test('tutup periode: arsip utuh, lembar baru kosong, saldo dibawa', async () => {
  const lama = (await call('publik')).j, saldo = (await call('kerja', null, inti)).j.kas; assert.ok(lama.proker.length);
  const m = (await call('akun-reset', { username: 'p2' }, inti)).j; p2 = (await call('masuk', { username: 'p2', sandi: m.sandi })).kue;
  const B = { periode: '2028', kabinet: 'Kabinet Uji', ketik: '2027', kunci: true };
  assert.equal((await call('tutup', B, p2)).s, 403); assert.equal((await call('tutup', { ...B, ketik: 'x' }, inti)).s, 400); assert.equal((await call('tutup', { ...B, periode: '2027' }, inti)).s, 400);
  { const o = (await call('kerja', null, inti)).j.pengurus.find(x => x.dep === 'p2').id; KR = (await call('kode-rapor', { id: o }, inti)).j.kode; }
  assert.equal((await call('tutup', B, inti)).s, 200); assert.equal((await call('rapor', { kode: KR })).j.rapor[0].catatan, 'CATATANRAPOR');
  const k = (await call('publik')).j, id = k.arsip[0].id; assert.equal(k.proker.length + k.pengurus.length + k.dokumentasi.length, 0); assert.equal(k.departemen.length, 10); assert.equal(k.profil.periode, '2028');
  assert.equal((await call('kerja', null, inti)).j.kas[0].jumlah, saldo[0].jumlah);
  assert.equal((await call('kerja', null, p2)).s, 401);
  const a = await call('arsip/' + id); assert.deepEqual(a.j.proker, lama.proker); assert.doesNotMatch(JSON.stringify(a.j), /RAHASIA|riwayat/);
  assert.equal((await call('arsip-kerja/' + id)).s, 401); assert.match(JSON.stringify((await call('arsip-kerja/' + id, null, inti)).j), /RAHASIA/); assert.doesNotMatch(JSON.stringify((await call('arsip-kerja/' + id, null, inti)).j), /CATATANRAPOR|ISIASLI/); assert.equal((await call('kerja', null, inti)).j.aspirasi.length, 1); assert.equal((await call('arsip/lain')).s, 404); assert.equal((await call('arsip/' + 'awal/../x')).s, 404);
  assert.equal((await call('batal-tutup', {}, inti)).s, 200); assert.deepEqual((await call('publik')).j.proker, lama.proker);
  assert.equal((await call('tutup', B, inti)).s, 200); await call('simpan', { kol: 'proker', rec: { nama: 'Baru', dep: 'inti' } }, inti); assert.equal((await call('batal-tutup', {}, inti)).s, 400);
  assert.equal((await call('arsip/' + (await call('publik')).j.arsip[0].id)).j.proker.length, lama.proker.length);
});
test('cadangan: unduh, tolak kalau tidak kosong, muat ke web kosong', async () => {
  assert.equal((await call('cadangan', null, hubin)).s, 401); const c = (await call('cadangan', null, inti)).j, t = JSON.stringify(c); assert.doesNotMatch(t, /"hash"|garam/); assert.equal(Object.keys(c.data).length, 2);
  assert.equal((await call('muat-cadangan', { cadangan: c }, inti)).s, 400); const { gudang } = await import('../netlify/lib/gudang.mjs'), g = gudang(), sblm = (await call('publik')).j;
  await g.delete('periode'); for (const x of (await g.list({ prefix: 'data/' })).blobs) await g.delete(x.key); assert.equal((await call('publik')).j.proker.length, 0);
  assert.equal((await call('muat-cadangan', { cadangan: { jenis: 'lain' } }, inti)).s, 400); assert.equal((await call('muat-cadangan', { cadangan: c }, inti)).s, 200); assert.deepEqual((await call('publik')).j, sblm); assert.equal((await call('arsip/' + sblm.arsip[0].id)).s, 200); await call('simpan', { kol: 'proker', rec: { nama: 'Lagi', dep: 'inti' } }, inti);
});
test('dua orang menutup bersamaan, hanya satu yang berhasil', async () => { const r = await Promise.all(['2029', '2030'].map(periode => call('tutup', { periode, ketik: '2028' }, inti))); assert.deepEqual(r.map(x => x.s).sort(), [200, 409]); assert.equal((await call('publik')).j.arsip.length, 2); });
test('kode awal berlaku lagi kalau daftar akun kosong', async () => { const { gudang } = await import('../netlify/lib/gudang.mjs'); await gudang().delete('akun'); assert.equal((await call('mulai', { kode: KODE, nama: 'Baru', username: 'baru', sandi: S })).s, 200); });
test('akun pertama dari versi lama menjadi Wakil Ketua Internal', async () => {
  const { gudang } = await import('../netlify/lib/gudang.mjs'), g = gudang(), k = (await call('masuk', { username: 'baru', sandi: S })).kue, l = await g.get('akun', { type: 'json' }); l[0].peran = 'inti'; await g.setJSON('akun', l);
  assert.equal((await call('saya', null, k)).j.akun.peran, 'wakil'); const n = (await call('akun', { username: 'sekum', nama: 'Sekum', peran: 'inti' }, k)).j;
  assert.deepEqual((await call('akun', null, k)).j.akun.map(a => a.peran), ['wakil', 'inti']); assert.equal((await call('masuk', { username: 'sekum', sandi: n.sandi })).j.akun.peran, 'inti');
});
test.after(() => srv.stop());
