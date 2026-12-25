import { getStore } from '@netlify/blobs';
import { scryptSync, randomBytes, timingSafeEqual, createHmac, createHash } from 'node:crypto';
import { awal, NAMA_KOL, Salah, lembarBaru, ringkasPeriode, cekBatalTutup, masihDisimpan, periksaCadangan, kosongKah } from '../../public/inti.js';

export const gudang = () => getStore({ name: 'hmjk', consistency: 'strong' });
export const jawab = (o, status = 200, h = {}) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...h } });
/* Penunjuk periode. Tiap periode punya lembar data sendiri, jadi menutup periode cukup memindahkan penunjuk. */
export async function penunjuk() { const r = await gudang().getWithMetadata('periode', { type: 'json' }); return { per: r?.data || { aktif: 'awal', daftar: [] }, tag: r?.etag }; }
const tulisJika = (k, v, tag) => gudang().setJSON(k, v, tag ? { onlyIfMatch: tag } : { onlyIfNew: true });
export async function muat(id) {
  const { per } = await penunjuk(), g = gudang(), a = awal(), db = { buang: {} }, tag = {}, lembar = id || per.aktif;
  if (id && !per.daftar.some(d => d.id === id)) throw new Salah(404, 'Arsip tidak ada.');
  await Promise.all(NAMA_KOL.map(async k => { const r = await g.getWithMetadata(`data/${lembar}/${k}`, { type: 'json' }); const v = r ? r.data : a[k]; tag[k] = r?.etag; if (k === 'profil') db[k] = v; else { db[k] = v.filter(x => !x.dihapus); db.buang[k] = v.filter(x => x.dihapus); } }));
  return { db, tag, per, lembar };
}
/* Baca, ubah, lalu tulis hanya kalau belum ada yang menulis lebih dulu. */
export async function ubah(kol, kerjakan) {
  for (let n = 0; n < 6; n++) {
    const { db, tag, per, lembar } = await muat(), hasil = kerjakan(db);
    if (!NAMA_KOL.includes(kol)) throw new Salah(400, 'Permintaan tidak dikenal.');
    /* Data yang dihapus disimpan 30 hari di tempat yang sama, lalu dibuang beserta fotonya. */
    const kini = new Date().toISOString(), b = db.buang[kol] || [], tua = b.filter(r => !masihDisimpan(r, kini)), isi = kol === 'profil' ? db.profil : [...db[kol], ...b.filter(r => masihDisimpan(r, kini))];
    const { modified } = await tulisJika(`data/${lembar}/${kol}`, isi, tag[kol]);
    if (modified) { await Promise.all(tua.map(r => buangFoto(r.foto))); return { db, hasil, per, lembar }; }
    await new Promise(r => setTimeout(r, 40 + Math.random() * 120 * (n + 1)));
  }
  throw new Salah(409, 'Server sedang ramai. Coba simpan lagi.');
}
const idFoto = u => /^\/api\/foto\/([\w-]{36})$/.exec(u || '')?.[1];
export const tutupFoto = async u => { const i = idFoto(u); if (i) await gudang().set('foto-tutup/' + i, '1'); };
export const bukaFoto = async u => { const i = idFoto(u); if (i) await gudang().delete('foto-tutup/' + i); };
export const buangFoto = async u => { const i = idFoto(u); if (i) { await gudang().delete('foto/' + i); await gudang().delete('foto-tutup/' + i); } };
/* Catatan perubahan. Kalau gagal ditulis, perubahan datanya tetap berlaku. */
export async function tulisCatatan(lembar, c) { try { await ubahDok('catatan/' + lembar, () => [], l => { l.unshift(...c); l.length = Math.min(l.length, 1500); }, 12); } catch (e) { console.error('catatan gagal', e); } }
export const bacaCatatan = async lembar => (await gudang().get('catatan/' + lembar, { type: 'json' })) || [];
export async function buatCadangan() {
  const { per } = await penunjuk(), data = {};
  for (const id of [per.aktif, ...per.daftar.map(d => d.id)]) { const { db } = await muat(id === per.aktif ? undefined : id); data[id] = Object.fromEntries(NAMA_KOL.map(k => [k, db[k]])); }
  return { jenis: 'cadangan-hmjk', dibuat: new Date().toISOString(), periode: per, data };
}
export async function muatCadangan(c) {
  const o = periksaCadangan(c), { per, tag } = await penunjuk(), { db } = await muat(); if (!kosongKah(db, per.daftar)) throw new Salah(400, 'Cadangan hanya bisa dimuat ke web yang masih kosong.');
  /* Lembar aktif diberi nama baru supaya tidak bercampur dengan lembar kosong yang ada. */
  const lembarAktif = 'c' + randomBytes(6).toString('hex'), nama = i => i === o.periode.aktif ? lembarAktif : i;
  for (const [i, d] of Object.entries(o.data)) await Promise.all(NAMA_KOL.map(k => gudang().setJSON(`data/${nama(i)}/${k}`, d[k])));
  const { modified } = await tulisJika('periode', { aktif: nama(o.periode.aktif), daftar: o.periode.daftar }, tag); if (!modified) throw new Salah(409, 'Coba lagi.');
}
export async function tutupPeriode(u, b, kini) {
  const { tag } = await penunjuk(), { db, per } = await muat(), baru = lembarBaru(db, per.daftar, u, b, kini), id = 'p' + randomBytes(6).toString('hex');
  await Promise.all(NAMA_KOL.map(k => gudang().setJSON(`data/${id}/${k}`, baru[k])));
  const { modified } = await tulisJika('periode', { aktif: id, daftar: [...per.daftar, ringkasPeriode(per.aktif, db, kini, u.nama)] }, tag);
  if (!modified) throw new Salah(409, 'Periode baru saja diubah orang lain. Muat ulang.');
}
export async function batalTutup(u) {
  const { tag } = await penunjuk(), { db, per } = await muat(); cekBatalTutup(db, per.daftar, u);
  const { modified } = await tulisJika('periode', { aktif: per.daftar.at(-1).id, daftar: per.daftar.slice(0, -1) }, tag);
  if (!modified) throw new Salah(409, 'Periode baru saja diubah orang lain. Muat ulang.');
}
async function ubahDok(kunci, kosong, kerjakan, kali = 6) {
  for (let n = 0; n < kali; n++) {
    if (n) await new Promise(r => setTimeout(r, Math.random() * 80 * n));
    const r = await gudang().getWithMetadata(kunci, { type: 'json' }), a = r?.data || kosong(), hasil = kerjakan(a);
    const { modified } = await tulisJika(kunci, a, r?.etag); if (modified) return hasil;
  }
  throw new Salah(409, 'Server sedang ramai. Coba lagi.');
}
/* Akun dari versi lama belum mengenal peran wakil. Akun inti pertama, yaitu yang dibuat dengan kode awal, mendapat peran itu. */
const denganWakil = l => { if (!l.some(a => a.peran === 'wakil')) { const a = l.find(a => a.peran === 'inti'); if (a) a.peran = 'wakil'; } return l; };
export const ubahAkun = fn => ubahDok('akun', () => [], l => fn(denganWakil(l)));
/* Kode rapor: hanya sidiknya yang disimpan. */
export async function buatKodeRapor(id) {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', k = [...randomBytes(10)].map(b => A[b % 32]).join('');
  await ubahDok('kode-rapor', () => ({}), o => { o[id] = sidik(k); }); return k.slice(0, 5) + '-' + k.slice(5);
}
export async function pemilikKode(kode) { const s = sidik(kode), o = (await gudang().get('kode-rapor', { type: 'json' })) || {}; return Object.keys(o).find(i => o[i] === s); }
export const bacaAkun = async () => denganWakil((await gudang().get('akun', { type: 'json' })) || []);
export const sidik = s => createHash('sha256').update(s).digest('hex');
export function acakSandi(s) { const garam = randomBytes(16).toString('hex'); return { garam, hash: scryptSync(s, garam, 64).toString('hex') }; }
export const cocokSandi = (s, a) => { const h = scryptSync(String(s), a?.garam || 'kosong', 64); return !!a && timingSafeEqual(h, Buffer.from(a.hash, 'hex')); };
export const sandiBaru = () => randomBytes(9).toString('base64url');
export function cekSandi(s) { if (typeof s !== 'string' || s.length < 10 || s.length > 200) throw new Salah(400, 'Kata sandi minimal 10 karakter.'); }

async function kunci() {
  const g = gudang(); let k = await g.get('rahasia'); if (k) return k;
  await g.set('rahasia', randomBytes(32).toString('hex'), { onlyIfNew: true }); return g.get('rahasia');
}
const tanda = async p => createHmac('sha256', await kunci()).update(p).digest('base64url');
export async function kueMasuk(a) { const p = Buffer.from(JSON.stringify({ u: a.username, v: a.versi, x: Date.now() + 12 * 3600e3 })).toString('base64url'); return `sesi=${p}.${await tanda(p)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=43200`; }
export const kueKeluar = 'sesi=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0';
export async function siapa(req) {
  const m = /(?:^|;\s*)sesi=([\w-]+)\.([\w-]+)/.exec(req.headers.get('cookie') || ''); if (!m) return null;
  const t = Buffer.from(await tanda(m[1])), s = Buffer.from(m[2]); if (t.length !== s.length || !timingSafeEqual(t, s)) return null;
  const p = JSON.parse(Buffer.from(m[1], 'base64url')); if (p.x < Date.now()) return null;
  return (await bacaAkun()).find(a => a.username === p.u && a.versi === p.v) || null;
}
export const profilAkun = a => ({ username: a.username, nama: a.nama, peran: a.peran, dep: a.dep, ganti: !!a.ganti });
/* Tolak permintaan tulis dari situs lain. */
export async function isi(req) {
  const o = req.headers.get('origin'); if (!o || new URL(o).host !== new URL(req.url).host) throw new Salah(403, 'Asal permintaan ditolak.');
  if (!(req.headers.get('content-type') || '').startsWith('application/json')) throw new Salah(415, 'Format salah.');
  try { return (await req.json()) || {}; } catch { throw new Salah(400, 'Format salah.'); }
}
export const aman = fn => async (req, ctx) => { try { return await fn(req, ctx); } catch (e) { if (e instanceof Salah) return jawab({ salah: e.message }, e.kode); console.error(e); return jawab({ salah: 'Server bermasalah. Coba lagi.' }, 500); } };
