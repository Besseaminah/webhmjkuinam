/* Aturan data dan hak akses. Dipakai server (yang menentukan) dan mode contoh di browser. */
export const STATUS = ['Rencana', 'Berjalan', 'Terlaksana', 'Ditunda', 'Batal'], STATUS_KEG = ['Rencana', 'Terlaksana', 'Ditunda', 'Batal'], SIMPAN_HARI = 30;
export const TOPIK = ['Akademik', 'Fasilitas', 'Kegiatan himpunan', 'Lainnya'], NILAI = ['', '1', '2', '3', '4', '5'];
const N = { req: 1, o: NILAI };
const f = (k, l, t = 'teks', x = {}) => ({ k, l, t, ...x }), P = { pub: 1 }, W = { pub: 1, req: 1 };
export const KOL = {
  proker: { l: 'Program Kerja', satu: 'proker', f: [
    f('nama', 'Nama program kerja', 'teks', W), f('dep', 'Departemen', 'dep', W), f('status', 'Status', 'pilih', { ...P, o: STATUS }), f('pj', 'Penanggung jawab', 'teks', P), f('deskripsi', 'Deskripsi', 'area', P),
    f('catatan', 'Catatan internal', 'area'), f('bukti', 'Tautan bukti atau LPJ', 'url'), f('lpj', 'LPJ sudah masuk', 'cek')] },
  /* Satu proker bisa punya banyak kegiatan, masing-masing dengan tanggal dan presensi sendiri. */
  kegiatan: { l: 'Kegiatan', satu: 'kegiatan', f: [
    f('proker', 'Program kerja', 'proker', W), f('nama', 'Nama kegiatan, misalnya Hari 1 (boleh kosong)', 'teks', P), f('mulai', 'Tanggal mulai', 'tgl', P), f('selesai', 'Tanggal selesai', 'tgl', P), f('tempat', 'Tempat', 'teks', P), f('status', 'Status', 'pilih', { ...P, o: STATUS_KEG }),
    f('catatan', 'Catatan internal', 'area'), f('hadir', 'Kehadiran pengurus', 'hadir')] },
  berita: { l: 'Pengumuman', satu: 'pengumuman', f: [
    f('judul', 'Judul', 'teks', W), f('dep', 'Dari', 'dep', W), f('tanggal', 'Tanggal', 'tgl', W), f('isi', 'Isi', 'area', W), f('tautan', 'Tautan, misalnya formulir', 'url', P), f('foto', 'Gambar atau poster', 'foto', P), f('draf', 'Simpan sebagai draf, jangan tampilkan dulu', 'cek')] },
  /* Mengikuti hasil raker: proker, lalu indikator dan target, lalu langkahnya. */
  indikator: { l: 'KPI', satu: 'KPI', f: [
    f('proker', 'Program kerja', 'proker'), f('dep', 'Departemen', 'dep', { req: 1 }), f('nama', 'Indikator keberhasilan', 'teks', { req: 1 }), f('jenis', 'Mengukur', 'pilih', { o: ['Output', 'Dampak'] }), f('tw', 'Triwulan', 'pilih', { o: ['1', '2', '3', '4'] }),
    f('arah', 'Sifat target', 'pilih', { o: ['Minimal', 'Maksimal'] }), f('target', 'Target', 'angka', { req: 1 }), f('satuan', 'Satuan, misalnya orang atau %'), f('hasil', 'Hasil sekarang (kosongkan kalau belum diukur)', 'angka', { kosong: 1 }), f('langkah', 'Langkah pencapaian', 'langkah'),
    f('bukti', 'Tautan bukti', 'url'), f('evaluasi', 'Catatan evaluasi: kendala dan tindak lanjut', 'area'), f('kunci', 'Target disepakati dan dikunci', 'cek'), f('verif', 'Hasil sudah diverifikasi', 'cek')] },
  pengurus: { l: 'Pengurus', satu: 'pengurus', f: [
    f('nama', 'Nama lengkap', 'teks', W), f('jabatan', 'Jabatan', 'teks', W), f('dep', 'Departemen', 'dep', W), f('angkatan', 'Angkatan', 'teks', P), f('urutan', 'Urutan tampil', 'angka', P), f('foto', 'Foto', 'foto', P)] },
  dokumentasi: { l: 'Dokumentasi', satu: 'dokumentasi', f: [
    f('judul', 'Judul kegiatan', 'teks', W), f('dep', 'Departemen', 'dep', W), f('tanggal', 'Tanggal', 'tgl', P), f('foto', 'Foto', 'foto', W), f('keterangan', 'Keterangan', 'area', P)] },
  departemen: { l: 'Departemen', satu: 'departemen', f: [
    f('nama', 'Nama departemen', 'teks', W), f('singkatan', 'Singkatan', 'teks', W), f('deskripsi', 'Deskripsi singkat', 'area', P), f('tugas', 'Tugas dan fokus, satu per baris', 'area', P), f('urutan', 'Urutan tampil', 'angka', P), f('foto', 'Foto bersama', 'foto', P)] },
  aspirasi: { l: 'Aspirasi', satu: 'aspirasi', f: [
    f('topik', 'Topik', 'tetap', P), f('isi', 'Isi aspirasi', 'tetap'), f('kontak', 'Kontak pengirim', 'tetap'), f('status', 'Status', 'pilih', { o: ['Baru', 'Diproses', 'Selesai'] }), f('tampil', 'Tampilkan ringkasan dan tanggapan di web utama', 'cek'),
    f('ringkas', 'Ringkasan untuk umum, tanpa data pribadi', 'area', P), f('tanggapan', 'Tanggapan', 'area', P)] },
  rapor: { l: 'Rapor', satu: 'rapor', f: [
    f('orang', 'Pengurus', 'orang', { req: 1 }), f('tw', 'Triwulan', 'pilih', { o: ['1', '2', '3', '4'] }), f('n1', 'Kehadiran rapat internal', 'pilih', N), f('n2', 'Keaktifan rapat internal', 'pilih', N), f('n3', 'Keaktifan grup dan membalas chat', 'pilih', N), f('n4', 'Tanggung jawab sebelum proker', 'pilih', N), f('n5', 'Tanggung jawab saat proker', 'pilih', N),
    f('catatan', 'Catatan untuk pengurus ini', 'area'), f('terbit', 'Boleh dibuka oleh pengurusnya', 'cek')] },
  surat: { l: 'Surat', satu: 'surat', f: [
    f('nomor', 'Nomor surat', 'teks', { req: 1 }), f('jenis', 'Jenis', 'pilih', { o: ['Keluar', 'Masuk'] }), f('tanggal', 'Tanggal', 'tgl', { req: 1 }), f('perihal', 'Perihal', 'teks', { req: 1 }), f('pihak', 'Tujuan atau pengirim'), f('dep', 'Departemen', 'dep', { req: 1 }), f('status', 'Status', 'pilih', { o: ['Diproses', 'Menunggu balasan', 'Selesai'] }), f('bukti', 'Tautan berkas', 'url')] },
  kas: { l: 'Keuangan', satu: 'transaksi', f: [
    f('tanggal', 'Tanggal', 'tgl', { req: 1 }), f('ket', 'Keterangan', 'teks', { req: 1 }), f('jenis', 'Jenis', 'pilih', { o: ['Keluar', 'Masuk'] }), f('jumlah', 'Jumlah (Rp)', 'angka', { req: 1 }), f('dep', 'Departemen', 'dep', { req: 1 }), f('bukti', 'Tautan nota', 'url')] },
  profil: { l: 'Profil Web', satu: 'profil', f: [
    f('kabinet', 'Nama kabinet', 'teks', P), f('periode', 'Periode', 'teks', P), f('jargon', 'Jargon', 'teks', P), f('visi', 'Visi', 'area', P), f('misi', 'Misi, satu per baris', 'area', P), f('makna', 'Makna nama kabinet', 'area', P), f('alamat', 'Alamat', 'teks', P), f('email', 'Email', 'teks', P), f('instagram', 'Instagram tanpa @', 'teks', P), f('tiktok', 'TikTok tanpa @', 'teks', P), f('logo', 'Logo HMJK (kosong berarti logo bawaan)', 'foto', P), f('logoKabinet', 'Logo kabinet', 'foto', P), f('terbit', 'Capaian yang tampil untuk umum', 'pilih', { o: ['Tidak ditampilkan', '1', '2', '3', '4'] })] }
};
export const NAMA_KOL = Object.keys(KOL);
export class Salah extends Error { constructor(kode, pesan) { super(pesan); this.kode = kode; } }

export const intiKah = u => ['wakil', 'inti', 'bendahara'].includes(u.peran);
/* Hanya Wakil Ketua Internal yang menutup periode. Peran itu juga hanya bisa diberikan olehnya. */
export const tutupKah = u => u.peran === 'wakil', kelolaAkun = u => u.peran === 'wakil' || u.peran === 'inti';
export const hubinKah = u => u.peran === 'departemen' && u.dep === 'hubin';
export const aturJadwal = u => intiKah(u) || hubinKah(u);
const semuaLihat = u => intiKah(u) || hubinKah(u);
export const urusAspirasi = u => intiKah(u) || (u.peran === 'departemen' && u.dep === 'kastrad'), urusRapor = u => intiKah(u) || hubinKah(u);
/* Yang memeriksa bukan yang mengerjakan: KPI inti diperiksa Hubin, KPI lain diperiksa inti. */
export const bolehVerif = (u, dep) => dep === 'inti' ? hubinKah(u) : intiKah(u);
export const bolehRapor = (u, dep) => intiKah(u) || (hubinKah(u) && dep !== 'hubin');
export const hariIni = kini => new Date(Date.parse(kini) + 8 * 3600e3).toISOString().slice(0, 10);
export function bolehTulis(u, kol, dep, baru) {
  if (kol === 'kas') return u.peran === 'bendahara' && baru;
  if (kol === 'rapor') return bolehRapor(u, dep);
  if (kol === 'indikator' && dep === 'inti' && hubinKah(u)) return !baru;
  if (kol === 'aspirasi') return !baru && urusAspirasi(u);
  if (intiKah(u)) return true;
  if (kol === 'profil') return false;
  if (kol === 'departemen') return !baru && dep === u.dep;
  if (hubinKah(u) && ['proker', 'kegiatan', 'surat'].includes(kol)) return true;
  return kol !== 'surat' && dep === u.dep;
}
export const bolehHapus = (u, kol, dep) => !(kol === 'indikator' && dep === 'inti' && hubinKah(u)) && kol !== 'kas' && kol !== 'profil' && (kol === 'departemen' ? intiKah(u) : bolehTulis(u, kol, dep, false));
export const tabUntuk = u => ['proker', 'berita', 'indikator', ...(urusRapor(u) ? ['rapor'] : []), ...(urusAspirasi(u) ? ['aspirasi'] : []), 'pengurus', 'dokumentasi', 'departemen', 'surat', ...(intiKah(u) ? ['kas', 'profil'] : [])];

/* Akun departemen dipakai bersama, jadi nama pengisi dipilih dari daftar pengurus departemen itu. */
export const sebagai = (db, u, siapa) => { const p = u.peran === 'departemen' && db.pengurus.find(x => x.id === siapa && x.dep === u.dep); return p ? { ...u, nama: `${p.nama}, ${u.nama}` } : u; };
const pilih = (kol, r) => { const o = { id: r.id }; for (const x of KOL[kol].f) if (x.pub && r[x.k] !== undefined) o[x.k] = r[x.k]; return o; };
export const belumUkur = i => i.hasil === null || i.hasil === undefined || i.hasil === '';
/* Target Maksimal: makin kecil makin baik, misalnya surat selesai maksimal 3 hari. */
export const persen = i => !(i.target > 0) || belumUkur(i) ? 0 : i.arah === 'Maksimal' ? (i.hasil <= i.target ? 100 : Math.floor(i.target / i.hasil * 100)) : Math.min(100, Math.floor(i.hasil / i.target * 100 + 1e-9));
/* Langkah: 0 belum, 0.5 berjalan, 1 selesai. Sama seperti hitungan KPI sebelumnya. */
export const persenLangkah = i => i.langkah?.length ? Math.round(i.langkah.reduce((s, l) => s + l.s, 0) / i.langkah.length * 100) : null;
export const KUNCI_KPI = ['proker', 'nama', 'dep', 'jenis', 'tw', 'arah', 'target', 'satuan'];
export function capaian(db, tw) {
  const o = {};
  for (const d of db.departemen) { const a = db.indikator.filter(i => i.dep === d.id && i.tw === tw && i.verif); if (a.length) o[d.id] = Math.round(a.reduce((s, i) => s + persen(i), 0) / a.length); }
  return o;
}
/* Kegiatan dari proker yang dihapus ikut tersembunyi, dan kembali kalau prokernya dipulihkan. */
export const kegiatanAktif = db => { const ada = new Set(db.proker.map(p => p.id)); return db.kegiatan.filter(k => ada.has(k.proker)); };
/* Hanya kolom bertanda pub yang keluar ke umum. */
export function publik(db) {
  const o = { profil: pilih('profil', db.profil) };
  o.kegiatan = kegiatanAktif(db).filter(r => r.mulai).map(r => ({ ...pilih('kegiatan', r), dep: r.dep }));
  for (const k of ['departemen', 'pengurus', 'proker', 'dokumentasi']) o[k] = db[k].map(r => pilih(k, r));
  o.berita = db.berita.filter(r => !r.draf).map(r => pilih('berita', r)); o.tanggapan = db.aspirasi.filter(r => r.tampil).map(r => pilih('aspirasi', r));
  const tw = db.profil.terbit; o.capaian = /^[1-4]$/.test(tw || '') ? { tw, nilai: capaian(db, tw) } : null;
  return o;
}
export function kerja(db, u) {
  const lihat = d => semuaLihat(u) || d === u.dep, o = {};
  for (const k of tabUntuk(u)) o[k] = k === 'profil' ? db.profil : k === 'rapor' ? db.rapor.filter(r => bolehRapor(u, r.dep)) : k === 'aspirasi' ? db[k] : k === 'berita' ? db[k].filter(r => !r.draf || lihat(r.dep)).map(r => lihat(r.dep) ? r : { ...pilih(k, r), baca: 1 }) : ['proker', 'pengurus', 'dokumentasi', 'departemen'].includes(k) ? db[k].map(r => lihat(k === 'departemen' ? r.id : r.dep) ? r : { ...pilih(k, r), baca: 1 }) : db[k].filter(r => lihat(r.dep));
  o.kegiatan = kegiatanAktif(db).map(r => lihat(r.dep) ? r : { ...pilih('kegiatan', r), dep: r.dep, baca: 1 });
  o.aktif = {};
  for (const p of db.pengurus) if (lihat(p.dep)) o.aktif[p.id] = hadirOrang(db, p.id);
  return o;
}
const tglSah = s => /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(Date.parse(s)) && new Date(s + 'T00:00:00Z').toISOString().slice(0, 10) === s;
function bersih(kol, masuk, db) {
  const o = {};
  for (const x of KOL[kol].f) {
    if (x.t === 'tetap') continue;
    let v = masuk[x.k];
    if (x.t === 'cek') v = !!v;
    else if (x.t === 'langkah') v = (Array.isArray(v) ? v : []).slice(0, 15).map(l => ({ t: String(l?.t || '').trim().slice(0, 200), tgl: tglSah(String(l?.tgl || '')) ? l.tgl : '', s: [0, .5, 1].includes(Number(l?.s)) ? Number(l.s) : 0 })).filter(l => l.t);
    else if (x.t === 'angka' && x.kosong && (v === '' || v == null)) v = null;
    else if (x.t === 'angka') { v = v === '' || v == null ? 0 : Number(v); if (!isFinite(v) || v < 0) throw new Salah(400, x.l + ' harus berupa angka.'); if (x.req && !v) throw new Salah(400, x.l + ' wajib diisi.'); }
    else if (x.t === 'hadir') { const h = {}, ada = new Set(db.pengurus.map(p => p.id)); for (const [i, n] of Object.entries(v || {})) if (ada.has(i) && 'HIA'.includes(n) && n.length === 1) h[i] = n; v = h; }
    else {
      v = String(v ?? '').trim();
      if (x.req && !v) throw new Salah(400, x.l + ' wajib diisi.');
      if (v.length > (x.t === 'area' ? 4000 : x.t === 'foto' ? 700000 : 300)) throw new Salah(400, x.l + ' terlalu panjang.');
      if (v && x.t === 'tgl' && !tglSah(v)) throw new Salah(400, x.l + ' tidak valid.');
      if (v && x.t === 'url' && !/^https?:\/\/\S+$/i.test(v)) throw new Salah(400, x.l + ' harus diawali https://');
      if (v && x.t === 'foto' && !/^(\/api\/foto\/[\w-]+|https:\/\/\S+|data:image\/(?:jpeg|png);base64,[A-Za-z0-9+/=]+)$/.test(v)) throw new Salah(400, 'Foto tidak valid.');
      if (x.t === 'pilih' && !x.o.includes(v)) v = x.o[0];
      if (x.t === 'proker' && !x.req && !db.proker.some(p => p.id === v)) v = '';
      if (x.t === 'proker' && x.req && !db.proker.some(p => p.id === v)) throw new Salah(400, 'Program kerja tidak ditemukan.');
      if (x.t === 'orang' && !db.pengurus.some(p => p.id === v)) throw new Salah(400, 'Pengurus tidak dikenal.');
      if (x.req && !v) throw new Salah(400, x.l + ' wajib diisi.');
      if (x.t === 'dep' && v !== 'inti' && !db.departemen.some(d => d.id === v)) throw new Salah(400, 'Departemen tidak dikenal.');
    }
    o[x.k] = v;
  }
  return o;
}
const keranjang = (db, kol) => (db.buang ??= {})[kol] ??= [];
const idBaru = () => crypto.randomUUID().slice(0, 13);
const majukan = (t, cara, i) => { if (!t) return ''; const [y, m, d] = t.split('-').map(Number); if (cara === 'pekan') return new Date(Date.UTC(y, m - 1, d + 7 * i)).toISOString().slice(0, 10); const akhir = new Date(Date.UTC(y, m + i, 0)).getUTCDate(); return new Date(Date.UTC(y, m - 1 + i, Math.min(d, akhir))).toISOString().slice(0, 10); };
/* Mengubah db di tempat. Melempar Salah kalau ditolak. */
export function simpan(db, u, kol, masuk, kini) {
  if (!Object.hasOwn(KOL, kol) || !masuk || typeof masuk !== 'object') throw new Salah(400, 'Permintaan tidak dikenal.');
  const lama = kol === 'profil' ? db.profil : db[kol].find(r => r.id === masuk.id);
  if (masuk.id && !lama && kol !== 'profil') throw new Salah(404, 'Data sudah dihapus orang lain. Muat ulang.');
  const depLama = lama && (kol === 'departemen' ? lama.id : lama.dep);
  if (lama && !bolehTulis(u, kol, depLama, false)) throw new Salah(403, 'Kamu tidak punya akses untuk mengubah data ini.');
  if (lama && (lama.rev || 0) !== Number(masuk.rev || 0)) throw new Salah(409, 'Data ini baru saja diubah orang lain. Salin tulisanmu, tutup formulir, lalu buka lagi.');
  /* Target yang sudah dikunci hanya bisa diubah pemeriksanya. Hubin memeriksa KPI inti tanpa mengubah isinya. */
  if (kol === 'indikator' && lama) {
    if (hubinKah(u) && lama.dep === 'inti') masuk = { ...lama, kunci: masuk.kunci, verif: masuk.verif };
    else if (lama.kunci && !bolehVerif(u, lama.dep)) { masuk = { ...masuk }; for (const k of KUNCI_KPI) masuk[k] = lama[k]; }
  }
  const b = bersih(kol, masuk, db);
  if (kol === 'kegiatan' || (kol === 'indikator' && b.proker)) b.dep = db.proker.find(p => p.id === b.proker).dep;
  if (kol === 'indikator') b.kunci = bolehVerif(u, b.dep) ? b.kunci || b.verif : !!lama?.kunci && lama.dep === b.dep;
  if (kol === 'rapor') b.dep = db.pengurus.find(p => p.id === b.orang).dep;
  if (!bolehTulis(u, kol, kol === 'departemen' ? depLama : b.dep, !lama)) throw new Salah(403, 'Kamu tidak punya akses untuk departemen itu.');
  if (kol === 'rapor') { if (db.rapor.some(x => x !== lama && x.orang === b.orang && x.tw === b.tw)) throw new Salah(400, 'Rapor pengurus ini untuk triwulan itu sudah ada.'); }
  if (kol === 'aspirasi' && b.tampil && !(b.ringkas && b.tanggapan)) throw new Salah(400, 'Isi ringkasan dan tanggapan sebelum ditampilkan.');
  const r = { ...(lama || {}), ...b, id: lama?.id || (kol === 'profil' ? 'profil' : idBaru()), rev: (lama?.rev || 0) + 1, oleh: u.nama, pada: kini };
  if (kol === 'departemen' && !lama) { r.id = b.singkatan.toLowerCase().replace(/[^a-z0-9]/g, ''); if (!r.id || r.id === 'inti' || db.departemen.some(d => d.id === r.id)) throw new Salah(400, 'Singkatan harus unik.'); }
  if (kol === 'proker' && lama && lama.dep !== r.dep) throw new Salah(400, 'Departemen proker tidak bisa dipindah. Buat proker baru.');
  if (kol === 'kegiatan') {
    if (b.selesai && (!b.mulai || b.selesai < b.mulai)) throw new Salah(400, 'Tanggal selesai lebih awal dari tanggal mulai.');
    const L = { mulai: lama?.mulai || '', selesai: lama?.selesai || '' }, geser = b.mulai !== L.mulai || b.selesai !== L.selesai, alasan = String(masuk.alasan || '').trim().slice(0, 300);
    r.riwayat = lama?.riwayat || []; r.usul = lama?.usul || null;
    if (geser) {
      if (L.mulai && !alasan) throw new Salah(400, 'Isi alasan pindah jadwal.');
      if (aturJadwal(u)) { if (L.mulai) r.riwayat = [...r.riwayat, { dari: L.mulai, ke: b.mulai, alasan, oleh: u.nama, pada: kini }]; r.usul = null; }
      else { r.usul = { mulai: b.mulai, selesai: b.selesai, alasan, oleh: u.nama }; Object.assign(r, L); }
    }
  }
  if (kol === 'indikator') { r.ubahTarget = lama?.ubahTarget || []; r.pernahKunci = !!(r.kunci || lama?.pernahKunci || lama?.kunci); if (lama && (lama.kunci || lama.pernahKunci) && lama.target !== r.target) r.ubahTarget = [...r.ubahTarget, { dari: lama.target, ke: r.target, oleh: u.nama, pada: kini }]; }
  if (kol === 'indikator' && !bolehVerif(u, r.dep)) r.verif = !!lama?.verif && lama.dep === r.dep && lama.hasil === r.hasil && lama.target === r.target && lama.tw === r.tw && lama.nama === r.nama;
  const kini8 = hariIni(kini);
  if (kol === 'kegiatan' && r.status === 'Terlaksana' && (!r.mulai || r.mulai > kini8)) throw new Salah(400, r.mulai ? 'Kegiatan ini belum tiba, jadi belum bisa ditandai Terlaksana.' : 'Tanggalnya belum disetujui, jadi belum bisa ditandai Terlaksana.');
  if (kol === 'proker' && r.status === 'Terlaksana' && lama?.status !== 'Terlaksana') { const n = db.kegiatan.filter(k => k.proker === r.id && k.status === 'Rencana').length; if (n) throw new Salah(400, `Masih ada ${n} kegiatan berstatus Rencana. Perbarui kegiatannya dulu.`); }
  const ulangan = [];
  if (kol === 'kegiatan' && !lama && ['pekan', 'bulan'].includes(masuk.ulang)) {
    const n = Math.floor(Number(masuk.kali)); if (!(n >= 2 && n <= 52)) throw new Salah(400, 'Jumlah pengulangan 2 sampai 52.'); if (!b.mulai) throw new Salah(400, 'Isi tanggal mulai untuk mengulang.');
    const g = (o, i) => ({ ...o, mulai: majukan(o.mulai, masuk.ulang, i), selesai: majukan(o.selesai, masuk.ulang, i) });
    for (let i = 1; i < n; i++) ulangan.push({ ...(r.usul ? { ...r, usul: g(r.usul, i) } : g(r, i)), ...(majukan(r.mulai, masuk.ulang, i) > kini8 || !r.mulai ? { status: 'Rencana' } : {}), id: idBaru(), nama: b.nama ? `${b.nama} ${i + 1}` : `Pertemuan ${i + 1}`, hadir: {}, riwayat: [], ...(r.usul ? {} : { usul: null }) });
    r.nama = b.nama ? `${b.nama} 1` : 'Pertemuan 1';
  }
  if (kol === 'profil') db.profil = r; else if (lama) db[kol][db[kol].indexOf(lama)] = r; else db[kol].push(r, ...ulangan);
  return r;
}
export function hapus(db, u, kol, id, rev, kini) {
  if (!Object.hasOwn(KOL, kol) || kol === 'profil') throw new Salah(400, 'Permintaan tidak dikenal.');
  const r = db[kol].find(x => x.id === id); if (!r) return;
  if (!bolehHapus(u, kol, kol === 'departemen' ? r.id : r.dep)) throw new Salah(403, 'Kamu tidak punya akses untuk menghapus data ini.');
  if ((r.rev || 0) !== Number(rev || 0)) throw new Salah(409, 'Data ini baru saja diubah orang lain. Muat ulang.');
  if (kol === 'pengurus' && db.rapor.some(x => x.orang === id)) throw new Salah(400, 'Pengurus ini punya rapor. Hapus rapornya dulu.');
  if (kol === 'departemen' && ['berita', 'proker', 'pengurus', 'dokumentasi', 'indikator', 'surat', 'kas'].some(k => db[k].some(x => x.dep === id))) throw new Salah(400, 'Departemen masih punya data. Pindahkan dulu.');
  if (kol === 'indikator' && r.kunci && !bolehVerif(u, r.dep)) throw new Salah(403, 'KPI yang targetnya terkunci hanya bisa dihapus pemeriksanya.');
  db[kol] = db[kol].filter(x => x !== r); keranjang(db, kol).push({ ...r, dihapus: { oleh: u.nama, pada: kini } });
  return r;
}
const D = (id, singkatan, nama, deskripsi, tugas, urutan) => ({ id, singkatan, nama, deskripsi, tugas, urutan, foto: '', rev: 0 });
export const awal = () => ({
  profil: { id: 'profil', rev: 0, kabinet: 'Kabinet Arunika', periode: '2027', jargon: 'Tumbuh Bersama, Bergerak Bermakna', visi: '', misi: 'Berbenah\nBerdaya\nBerkembang\nBerdampak', makna: '', alamat: 'Kampus I UIN Alauddin Makassar, Jl. Sultan Alauddin No. 63, Makassar', email: '', instagram: 'hmjkuinam', tiktok: 'hmjkuinam', logo: '', logoKabinet: '', terbit: 'Tidak ditampilkan' },
  departemen: [
    D('danus', 'DANUS', 'Dana dan Usaha', 'Menggerakkan usaha himpunan untuk mendanai kegiatan.', 'Mengelola usaha himpunan\nMencari sumber dana', 1),
    D('jarkom', 'JARKOM', 'Jaringan dan Komunikasi', 'Mengabarkan kegiatan himpunan lewat media sosial dan web.', 'Mengelola media sosial\nMerawat web himpunan', 2),
    D('pmb', 'PMB', 'Pengembangan Minat dan Bakat', 'Mewadahi olahraga, seni, dan delegasi lomba.', 'Mengadakan kegiatan olahraga dan seni\nMendampingi delegasi', 3),
    D('pengmas', 'PENGMAS', 'Pengabdian Masyarakat', 'Membawa ilmu kedokteran ke tengah masyarakat.', 'Mengadakan aksi sosial\nMembina desa', 4),
    D('kastrad', 'KASTRAD', 'Kajian Strategi dan Advokasi', 'Mengkaji isu kesehatan dan menyalurkan aspirasi mahasiswa.', 'Menulis kajian\nMenjaring aspirasi', 5),
    D('p2', 'P2', 'Pendidikan dan Penelitian', 'Mendukung belajar bersama, penelitian, dan olimpiade.', 'Mengadakan kelas belajar\nMendampingi karya ilmiah', 6),
    D('psdm', 'PSDM', 'Pengembangan Sumber Daya Manusia', 'Membina dan mengkader mahasiswa.', 'Menjalankan kaderisasi\nMembina mahasiswa baru', 7),
    D('pikis', 'PIKIS', 'Pengembangan Ilmu dan Karakter Islam', 'Merawat keilmuan dan karakter Islam.', 'Mengadakan kajian\nMembina kegiatan keislaman', 8),
    D('hubin', 'HUBIN', 'Hubungan Internal', 'Menjaga kerapian kerja dan keharmonisan pengurus.', 'Mengatur kalender\nMemantau indikator dan rapor', 9),
    D('hublu', 'HUBLU', 'Hubungan Luar', 'Membangun kerja sama dengan lembaga lain.', 'Mengelola kunjungan\nMembangun jejaring', 10)],
  pengurus: [], proker: [], dokumentasi: [], indikator: [], surat: [], kas: [], berita: [], aspirasi: [], rapor: [], kegiatan: []
});

/* ---------- Pergantian periode ---------- */
export const saldo = db => db.kas.reduce((s, r) => s + (r.jenis === 'Masuk' ? 1 : -1) * r.jumlah, 0);
export const ringkasPeriode = (id, db, kini, oleh) => ({ id, periode: db.profil.periode, kabinet: db.profil.kabinet, ditutup: kini, oleh });
/* Lembar baru: departemen dan kontak tetap, isi kegiatan kosong, saldo dibawa. */
export function lembarBaru(db, daftar, u, b, kini) {
  if (!tutupKah(u)) throw new Salah(403, 'Hanya Wakil Ketua Internal yang bisa menutup periode.');
  const periode = String(b.periode || '').trim(), kabinet = String(b.kabinet || '').trim() || 'Kabinet baru';
  if (String(b.ketik || '').trim() !== db.profil.periode) throw new Salah(400, `Ketik ${db.profil.periode} untuk memastikan.`);
  if (!periode || periode.length > 40 || kabinet.length > 100) throw new Salah(400, 'Isi periode baru, paling banyak 40 huruf.');
  if (periode === db.profil.periode || daftar.some(d => d.periode === periode)) throw new Salah(400, 'Periode itu sudah ada.');
  const n = awal(), s = saldo(db);
  for (const k of ['alamat', 'email', 'instagram', 'tiktok', 'logo']) n.profil[k] = db.profil[k];
  Object.assign(n.profil, { periode, kabinet, jargon: '', misi: '' });
  n.departemen = db.departemen.map(d => ({ ...d, foto: '', rev: 0 }));
  n.aspirasi = db.aspirasi.filter(a => a.status !== 'Selesai');
  if (s) n.kas = [{ id: idBaru(), rev: 1, tanggal: kini.slice(0, 10), ket: 'Saldo pindahan periode ' + db.profil.periode, jenis: s > 0 ? 'Masuk' : 'Keluar', jumlah: Math.abs(s), dep: 'inti', bukti: '', oleh: u.nama, pada: kini }];
  return n;
}
export function cekBatalTutup(db, daftar, u) {
  if (!tutupKah(u)) throw new Salah(403, 'Hanya Wakil Ketua Internal yang bisa membatalkan penutupan.');
  if (!daftar.length) throw new Salah(400, 'Belum ada periode yang ditutup.');
  if (['berita', 'proker', 'kegiatan', 'pengurus', 'dokumentasi', 'indikator', 'surat', 'rapor'].some(k => db[k].length) || db.kas.length > 1 || db.aspirasi.some(a => a.masuk > daftar.at(-1).ditutup)) throw new Salah(400, 'Periode baru sudah berisi data, jadi penutupan tidak bisa dibatalkan.');
}
/* ---------- Kotak aspirasi dan rapor pribadi ---------- */
export function tambahAspirasi(db, b, kini) {
  const isi = String(b.isi || '').trim(), kontak = String(b.kontak || '').trim();
  if (isi.length < 10) throw new Salah(400, 'Tulis aspirasimu, paling sedikit 10 huruf.');
  if (isi.length > 2000 || kontak.length > 150) throw new Salah(400, 'Isian terlalu panjang.');
  if (db.aspirasi.length >= 3000) throw new Salah(409, 'Kotak aspirasi sedang penuh.');
  db.aspirasi.push({ id: idBaru(), rev: 0, topik: TOPIK.includes(b.topik) ? b.topik : 'Lainnya', isi, kontak, status: 'Baru', tampil: false, ringkas: '', tanggapan: '', masuk: kini });
}
export const nilaiRapor = r => ([1, 2, 3, 4, 5].reduce((s, i) => s + Number(r['n' + i]), 0) / 5).toFixed(1).replace('.', ',');
export const hadirOrang = (db, id) => { const s = kegiatanAktif(db).map(x => x.hadir?.[id]).filter(Boolean), n = c => s.filter(x => x === c).length; return { h: n('H'), i: n('I'), a: n('A') }; };
export function raporPribadi(db, id) {
  const p = db.pengurus.find(x => x.id === id); if (!p) throw new Salah(403, 'Kode tidak dikenal.');
  return { periode: db.profil.periode, nama: p.nama, jabatan: p.jabatan, dep: p.dep, hadir: hadirOrang(db, id), rapor: db.rapor.filter(r => r.orang === id && r.terbit).sort((a, b) => a.tw - b.tw).map(({ tw, n1, n2, n3, n4, n5, catatan }) => ({ tw, n1, n2, n3, n4, n5, catatan })) };
}
export const rapikanKode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
/* Rapor dan aspirasi mentah tidak ikut terbuka di arsip. */
export const kerjaArsip = (db, u) => { const o = kerja(db, u); delete o.rapor; delete o.aspirasi; return o; };
/* ---------- Persetujuan jadwal, bentrok, tempat sampah, catatan perubahan ---------- */
export function putuskan(db, u, ids, setuju, kini) {
  if (!aturJadwal(u)) throw new Salah(403, 'Hanya Hubin dan inti yang memutuskan jadwal.');
  const l = db.kegiatan.filter(k => Array.isArray(ids) && ids.includes(k.id) && k.usul); if (!l.length) throw new Salah(409, 'Usul ini sudah diputuskan orang lain.');
  for (const k of l) {
    if (setuju) { if (k.mulai) k.riwayat = [...k.riwayat, { dari: k.mulai, ke: k.usul.mulai, alasan: k.usul.alasan, oleh: k.usul.oleh, pada: kini }]; k.mulai = k.usul.mulai; k.selesai = k.usul.selesai; }
    k.usul = null; k.rev++; k.oleh = u.nama; k.pada = kini;
  }
  return l;
}
export const bentrok = (l, mulai, selesai, id) => mulai ? l.filter(k => k.id !== id && k.mulai && !['Batal', 'Ditunda'].includes(k.status) && k.mulai <= (selesai || mulai) && (k.selesai || k.mulai) >= mulai) : [];
export function pulihkan(db, u, kol, id, kini) {
  if (!Object.hasOwn(KOL, kol) || kol === 'profil') throw new Salah(400, 'Permintaan tidak dikenal.');
  const b = keranjang(db, kol), r = b.find(x => x.id === id); if (!r) throw new Salah(404, 'Data ini sudah tidak ada di tempat sampah.');
  if (!bolehHapus(u, kol, kol === 'departemen' ? r.id : r.dep)) throw new Salah(403, 'Kamu tidak punya akses untuk memulihkan data ini.');
  if (db[kol].some(x => x.id === id) || (kol === 'rapor' && db.rapor.some(x => x.orang === r.orang && x.tw === r.tw))) throw new Salah(400, 'Sudah ada data penggantinya.');
  if (r.dep && r.dep !== 'inti' && kol !== 'departemen' && !db.departemen.some(d => d.id === r.dep)) throw new Salah(400, 'Pulihkan departemennya dulu.');
  if (kol === 'kegiatan' && !db.proker.some(p => p.id === r.proker)) throw new Salah(400, 'Pulihkan prokernya dulu.');
  const { dihapus, ...x } = r; x.rev = (x.rev || 0) + 1; x.oleh = u.nama; x.pada = kini; db[kol].push(x); db.buang[kol] = b.filter(y => y !== r); return x;
}
export const masihDisimpan = (r, kini) => Date.parse(kini) - Date.parse(r.dihapus.pada) < SIMPAN_HARI * 864e5;
export function namaRec(db, kol, r) {
  if (kol === 'kegiatan') { const p = db.proker.find(x => x.id === r.proker); return (p?.nama || 'Kegiatan') + (r.nama ? ': ' + r.nama : ''); }
  if (kol === 'rapor') return db.pengurus.find(x => x.id === r.orang)?.nama || 'Pengurus';
  return kol === 'aspirasi' ? r.topik : kol === 'departemen' ? r.singkatan : kol === 'profil' ? 'Profil web' : r.judul || r.nama || r.perihal || r.ket;
}
export function sampah(db, u, kini) {
  const o = [];
  for (const [kol, l] of Object.entries(db.buang || {})) for (const r of l) if (masihDisimpan(r, kini) && [...tabUntuk(u), 'kegiatan'].includes(kol) && bolehHapus(u, kol, kol === 'departemen' ? r.id : r.dep)) o.push({ kol, id: r.id, nama: namaRec(db, kol, r), ...r.dihapus });
  return o.sort((a, b) => b.pada.localeCompare(a.pada));
}
/* Isi rapor dan aspirasi tidak pernah masuk catatan, hanya nama kolomnya. */
export function catatan(db, u, kol, aksi, lama, baru, kini) {
  const r = baru || lama, rahasia = ['rapor', 'aspirasi'].includes(kol), beda = [];
  if (aksi === 'mengubah') for (const x of KOL[kol].f) if (JSON.stringify(lama[x.k] ?? '') !== JSON.stringify(baru[x.k] ?? '')) beda.push(!rahasia && ['teks', 'pilih', 'tgl', 'angka'].includes(x.t) ? `${x.l}: ${lama[x.k] || 'kosong'} menjadi ${baru[x.k] || 'kosong'}` : x.l);
  if (kol === 'kegiatan' && baru?.usul && JSON.stringify(baru.usul) !== JSON.stringify(lama?.usul ?? null)) beda.push('mengusulkan tanggal ' + baru.usul.mulai);
  return { pada: kini, oleh: u.nama, aksi, kol, dep: kol === 'departemen' ? r.id : r.dep || 'inti', nama: namaRec(db, kol, r), beda: beda.join('; ').slice(0, 600) };
}
export const catatanUntuk = (l, u) => l.filter(c => intiKah(u) || (hubinKah(u) || c.dep === u.dep) && [...tabUntuk(u), 'kegiatan'].includes(c.kol)).slice(0, 300);
/* Data dari bentuk lama, ketika tanggal masih menempel di proker. */
export function migrasi(db) {
  if (!db.kegiatan) { db.kegiatan = []; for (const p of db.proker) { if (p.mulai || p.usul) db.kegiatan.push({ id: 'g' + p.id, rev: 1, proker: p.id, dep: p.dep, nama: '', mulai: p.mulai || '', selesai: p.selesai || '', tempat: p.tempat || '', status: STATUS_KEG.includes(p.status) ? p.status : 'Rencana', catatan: '', hadir: p.hadir || {}, riwayat: p.riwayat || [], usul: p.usul || null }); for (const k of ['mulai', 'selesai', 'tempat', 'hadir', 'riwayat', 'usul']) delete p[k]; } }
  for (const i of db.indikator) {
    i.kunci ??= !!i.verif; i.ubahTarget ??= []; i.proker ??= ''; i.jenis ??= 'Output'; i.arah ??= 'Minimal'; i.evaluasi ??= '';
    if (typeof i.langkah === 'string' || !i.langkah) i.langkah = (i.langkah || '').split('\n').filter(Boolean).map(t => ({ t: t.replace(/^\[x\]\s*/i, ''), tgl: '', s: /^\[x\]/i.test(t) ? 1 : 0 }));
  }
  return db;
}
/* ---------- Cadangan ---------- */
export const kosongKah = (db, daftar) => !daftar.length && !['proker', 'kegiatan', 'pengurus', 'berita', 'dokumentasi', 'indikator', 'rapor', 'surat', 'kas', 'aspirasi'].some(k => db[k].length);
export function periksaCadangan(c) {
  const salah = () => { throw new Salah(400, 'Berkas ini bukan cadangan web HMJK yang utuh.'); }, sah = i => typeof i === 'string' && /^[\w-]{1,40}$/.test(i) && i !== '__proto__';
  if (c?.jenis !== 'cadangan-hmjk' || !sah(c.periode?.aktif) || !Array.isArray(c.periode.daftar) || !c.data) salah();
  const id = [c.periode.aktif, ...c.periode.daftar.map(d => d?.id)], o = { periode: { aktif: c.periode.aktif, daftar: c.periode.daftar.map(({ id, periode, kabinet, ditutup, oleh }) => ({ id, periode: String(periode), kabinet: String(kabinet), ditutup: String(ditutup), oleh: String(oleh) })) }, data: {} };
  for (const i of id) {
    if (!sah(i) || !Object.hasOwn(c.data, i)) salah(); o.data[i] = {};
    for (const k of NAMA_KOL) {
      const v = c.data[i][k]; if (k === 'profil' ? !v || typeof v !== 'object' || Array.isArray(v) : !Array.isArray(v)) salah();
      for (const r of k === 'profil' ? [v] : v) { if (!r || typeof r !== 'object' || !sah(r.id)) salah(); for (const x of KOL[k].f) if (['url', 'foto'].includes(x.t) && r[x.k] && !/^(https?:\/\/|\/api\/foto\/)/.test(r[x.k])) r[x.k] = ''; }
      o.data[i][k] = v;
    }
  }
  return o;
}
/* ---------- Hasil raker: banyak proker dan KPI dalam sekali simpan ---------- */
export function isiRaker(db, u, b, kini) {
  const l = (Array.isArray(b.baris) ? b.baris : []).filter(r => r && (String(r.proker || '').trim() || String(r.nama || '').trim())); if (!l.length) throw new Salah(400, 'Isi paling sedikit satu baris.'); if (l.length > 80) throw new Salah(400, 'Paling banyak 80 baris sekali simpan.');
  const sama = (x, y) => String(x).trim().toLowerCase() === String(y).trim().toLowerCase(), n = { proker: 0, kpi: 0, lewat: 0 };
  l.forEach((r, i) => { try {
    let p = null; if (String(r.proker || '').trim()) { p = db.proker.find(x => x.dep === b.dep && sama(x.nama, r.proker)); if (!p) { p = simpan(db, u, 'proker', { nama: r.proker, dep: b.dep, pj: r.pj, status: 'Rencana' }, kini); n.proker++; } }
    if (!String(r.nama || '').trim()) return;
    if (db.indikator.some(x => x.dep === b.dep && (x.proker || '') === (p?.id || '') && x.tw === String(r.tw) && sama(x.nama, r.nama))) { n.lewat++; return; }
    simpan(db, u, 'indikator', { proker: p?.id || '', dep: b.dep, nama: r.nama, target: r.target, satuan: r.satuan, arah: r.arah, tw: String(r.tw) }, kini); n.kpi++;
  } catch (e) { if (e instanceof Salah) throw new Salah(e.kode, `Baris ${i + 1}: ${e.message}`); throw e; } });
  return n;
}
export function kunciSemua(db, u, tw, dep, kini) {
  const l = db.indikator.filter(i => i.tw === tw && (!dep || i.dep === dep) && !i.kunci && bolehVerif(u, i.dep)); if (!l.length) throw new Salah(400, 'Tidak ada target yang bisa kamu kunci.');
  for (const i of l) { i.kunci = i.pernahKunci = true; i.rev = (i.rev || 0) + 1; i.oleh = u.nama; i.pada = kini; } return l;
}
