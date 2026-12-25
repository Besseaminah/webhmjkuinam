/* Data contoh, hanya dipakai oleh pratinjau. Web asli dimulai tanpa proker. */
import * as I from './inti.js';
const { awal } = I;
export const PERAN = {
  p2: { username: 'p2', nama: 'Pendidikan dan Penelitian', peran: 'departemen', dep: 'p2', ket: 'Akun bersama. Mengubah proker, indikator, dan foto departemennya. Tanggal perlu persetujuan.' },
  hubin: { username: 'hubin', nama: 'Hubungan Internal', peran: 'departemen', dep: 'hubin', ket: 'Akun bersama. Mengatur jadwal semua departemen dan mencatat surat.' },
  wakil: { username: 'wakil', nama: 'Wakil Ketua Internal', peran: 'wakil', dep: 'inti', ket: 'Akun pribadi. Seperti inti, dan satu-satunya yang bisa menutup periode.' },
  inti: { username: 'inti', nama: 'Sekretaris Umum', peran: 'inti', dep: 'inti', ket: 'Akun pribadi. Melihat semuanya, memverifikasi indikator, dan mengelola akun.' },
  bend: { username: 'bend', nama: 'Bendahara', peran: 'bendahara', dep: 'inti', ket: 'Akun pribadi. Seperti inti, ditambah pencatatan keuangan.' }
};
export const KODE = { CONTOHRANI: 'o1' };
export function dataContoh() {
  const d = awal(), b = { rev: 1, selesai: '', pj: '', deskripsi: '', catatan: '', bukti: '', lpj: false, hadir: {}, riwayat: [], usul: null };
  d.profil.terbit = '1';
  d.pengurus = [['o1', 'Rani', 'Ketua Departemen', 'p2'], ['o2', 'Fikri', 'Anggota', 'p2'], ['o3', 'Salwa', 'Anggota', 'p2'], ['o4', 'Dimas', 'Ketua Departemen', 'hubin'], ['o5', 'Nisa', 'Anggota', 'hubin'], ['o6', 'Yusuf', 'Ketua Departemen', 'pengmas'], ['o7', 'Tika', 'Anggota', 'pengmas'], ['o8', 'Hana', 'Ketua Departemen', 'danus']].map(([id, nama, jabatan, dep], i) => ({ id, nama, jabatan, dep, angkatan: '2024', urutan: i + 1, foto: '', rev: 1 }));
  const lama = [
    ['Rapat kerja', 'inti', '2027-01-16', 'Aula PSPD', 'Rencana', 'Menyepakati program kerja satu periode.'], ['Pelatihan administrasi', 'hubin', '2027-01-30', 'Zoom', 'Rencana', 'Alur surat dan laporan kegiatan.'],
    ['Kelas olimpiade', 'p2', '2027-02-13', 'Kampus 1', 'Rencana', 'Belajar bersama untuk persiapan olimpiade.'], ['Donor darah', 'pengmas', '2027-03-20', 'Aula PSPD', 'Rencana', 'Donor darah terbuka untuk mahasiswa dan warga kampus.', { riwayat: [{ dari: '2027-03-06', ke: '2027-03-20', alasan: 'Jadwal tim donor penuh.', oleh: 'Dimas' }] }],
    ['Rapat triwulan 1', 'inti', '2027-04-03', 'Aula PSPD', 'Rencana', 'Evaluasi indikator semua departemen.'], ['Liga angkatan', 'pmb', '2027-04-17', 'Arena futsal', 'Rencana', 'Kompetisi olahraga antarangkatan.'],
    ['Kelas karya tulis ilmiah', 'p2', '2027-04-24', 'Kampus 1', 'Rencana', 'Dari ide sampai naskah siap lomba.', { usul: { mulai: '2027-05-01', selesai: '', alasan: 'Bentrok dengan ujian blok.', oleh: 'Rani' } }], ['Kunjungan antarhimpunan', 'hublu', '2027-05-08', 'Makassar', 'Rencana', ''],
    ['Olimpiade biomedis', 'p2', '2027-07-17', 'Kampus 1', 'Rencana', ''], ['Desa binaan', 'pengmas', '2027-08-28', 'Takalar', 'Rencana', ''], ['Serah terima dokumen', 'hubin', '2026-12-12', 'Sekretariat', 'Terlaksana', '', { hadir: { o1: 'H', o2: 'A', o3: 'H', o4: 'H', o5: 'I', o6: 'H', o7: 'H', o8: 'H' } }], ['Pengenalan pengurus baru', 'jarkom', '2026-12-19', 'Instagram', 'Berjalan', '']
  ].map(([nama, dep, mulai, tempat, status, deskripsi, x], i) => ({ ...b, id: 'e' + i, nama, dep, mulai, tempat, status, deskripsi, ...x }));
  Object.assign(d, I.migrasi({ proker: lama, indikator: [], kegiatan: undefined }));
  /* Satu proker dengan banyak kegiatan, dan satu yang lama tidak diperbarui. */
  const k0 = { rev: 1, tempat: 'Zoom', status: 'Rencana', selesai: '', catatan: '', hadir: {}, riwayat: [], usul: null };
  d.proker.push({ id: 'lk', rev: 1, nama: 'Layalil Kahfi', dep: 'pikis', status: 'Berjalan', pj: 'Tim PIKIS', deskripsi: 'Membaca Surah Al-Kahfi bersama tiap pekan.', catatan: '', bukti: '', lpj: false }, { id: 'kj', rev: 1, nama: 'Kajian isu kesehatan', dep: 'kastrad', status: 'Rencana', pj: '', deskripsi: '', catatan: '', bukti: '', lpj: false, pada: '2026-11-28T03:00:00.000Z', oleh: 'Kajian Strategi dan Advokasi' });
  ['2026-12-17', '2027-01-07', '2027-01-14', '2027-01-21', '2027-01-28'].forEach((t, i) => d.kegiatan.push({ ...k0, id: 'lk' + i, proker: 'lk', dep: 'pikis', nama: 'Pertemuan ' + (i + 1), mulai: t, status: i ? 'Rencana' : 'Terlaksana' }));
  d.proker.push({ id: 'rp', rev: 1, nama: 'Rapat pengurus', dep: 'inti', status: 'Berjalan', pj: 'Wakil Ketua', deskripsi: 'Rapat rutin seluruh pengurus.', catatan: '', bukti: '', lpj: false });
  ['2026-11-28', '2026-12-05', '2026-12-19'].forEach((t, i) => d.kegiatan.push({ ...k0, id: 'rp' + i, proker: 'rp', dep: 'inti', nama: 'Rapat ' + (i + 1), mulai: t, tempat: 'Sekretariat', status: 'Terlaksana', hadir: [{ o1: 'H', o2: 'H', o3: 'H', o4: 'H', o5: 'H', o6: 'A' }, { o1: 'H', o2: 'A', o3: 'H', o4: 'H', o5: 'H', o6: 'H' }, { o1: 'H', o2: 'H', o3: 'I', o4: 'H', o5: 'A', o6: 'H', o7: 'H' }][i] }));
  d.kegiatan.push({ ...k0, id: 'bt', proker: 'e7', dep: 'hublu', nama: 'Rapat persiapan', mulai: '2027-05-01', tempat: 'Sekretariat' });
  d.indikator = [ /* nama, departemen, satuan, langkah, [target, hasil, terverifikasi] triwulan 1, lalu triwulan 2 */
    ['Rapat evaluasi terlaksana', 'inti', 'rapat', '[x] Jadwal disepakati\n[x] Notulen dibagikan', [1, 1, 1], [1, 0, 0]],
    ['Pemasukan usaha', 'danus', 'juta rupiah', '[x] Bazar pertama\nRekap penjualan', [4, 2.4, 1], [6, 4.5, 0]],
    ['Konten edukasi terbit', 'jarkom', 'konten', '[x] Kalender konten\n[x] Tim desain terbentuk', [12, 12, 1], [15, 12, 1]],
    ['Peserta kegiatan olahraga dan seni', 'pmb', 'orang', '[x] Survei minat\nTim angkatan terbentuk', [60, 39, 1], [80, 64, 0]],
    ['Kantong darah terkumpul', 'pengmas', 'kantong', '[x] Kerja sama dengan PMI\n[x] Pendaftaran donor', [50, 54, 1], [50, 30, 1]],
    ['Kajian isu diterbitkan', 'kastrad', 'kajian', '[x] Daftar isu\nTim penulis', [3, 1, 0], [3, 2, 0]],
    ['Peserta yang nilainya naik setelah kelas', 'p2', '%', '[x] Tes awal\n[x] Kelas berlangsung\n[x] Tes akhir', [60, 45, 1], [65, 52, 1]],
    ['Karya ilmiah dikirim ke lomba', 'p2', 'karya', '[x] Tim terbentuk\nPendampingan naskah', [2, 2, 1], [4, 3, 0]],
    ['Mahasiswa baru ikut pembinaan', 'psdm', '%', '[x] Data peserta\nPertemuan pertama', [85, 80, 1], [90, 45, 0]],
    ['Kehadiran rata-rata kajian', 'pikis', 'orang', '[x] Jadwal pemateri\n[x] Presensi kajian', [50, 57, 1], [55, 55, 1]],
    ['Kegiatan dilaporkan tepat waktu', 'hubin', '%', '[x] Format laporan\nPengingat mingguan', [90, 81, 1], [90, 86, 1]],
    ['Kerja sama aktif', 'hublu', 'lembaga', '[x] Daftar calon mitra\nSurat perkenalan', [2, 1, 1], null]
  ].flatMap(([nama, dep, satuan, langkah, ...tw], i) => tw.map((x, t) => x && { id: `k${i}-${t + 1}`, rev: 1, nama, dep, tw: String(t + 1), target: x[0], hasil: x[1], satuan, langkah, proker: { 0: 'e4', 3: 'e5', 4: 'e3', 5: 'kj', 6: 'e2', 7: 'e6', 9: 'lk', 11: 'e7' }[i] || '', bukti: x[2] && i % 4 ? 'https://example.com/bukti' : '', verif: !!x[2], kunci: !!x[2], ubahTarget: [] }).filter(Boolean));
  d.berita = [
    ['Pendaftaran kelas olimpiade dibuka', 'p2', '2026-12-24', 'Kelas terbuka untuk semua angkatan. Pertemuan pertama pada 13 Februari 2027 di Kampus 1.\n\nDaftar sebelum 31 Januari 2027.', 'https://example.com/daftar', false], ['Rapat kerja pengurus', 'inti', '2026-12-22', 'Rapat kerja berlangsung pada 16 Januari 2027. Tiap departemen menyiapkan rancangan proker.', '', false], ['Rekrutmen tim konten', 'jarkom', '2026-12-25', 'Masih disusun.', '', true]
  ].map(([judul, dep, tanggal, isi, tautan, draf], i) => ({ id: 'b' + i, rev: 1, judul, dep, tanggal, isi, tautan, foto: '', draf }));
  d.aspirasi = [{ topik: 'Fasilitas', isi: 'Stop kontak di ruang tutorial sering mati, jadi sulit memakai laptop.', status: 'Selesai', tampil: true, ringkas: 'Stop kontak ruang tutorial sering mati.', tanggapan: 'Sudah disampaikan ke bagian sarana. Perbaikan dijadwalkan pada libur semester.' }, { topik: 'Akademik', isi: 'Mohon jadwal ujian blok dibagikan lebih awal supaya tidak bentrok dengan kegiatan.', status: 'Baru' }].map((a, i) => ({ id: 'a' + i, rev: 0, kontak: '', tampil: false, ringkas: '', tanggapan: '', masuk: '2026-12-2' + (i + 1) + 'T03:00:00.000Z', ...a }));
  d.rapor = [['o1', '1', 5, 4, 4, 5, 4, 'Persiapan kelas rapi. Tingkatkan laporan setelah kegiatan.', true], ['o2', '1', 2, 3, 3, 3, 4, 'Kehadiran rapat perlu diperbaiki.', true], ['o6', '1', 4, 3, 4, 4, 5, '', false]].map(([orang, tw, n1, n2, n3, n4, n5, catatan, terbit], i) => ({ id: 'r' + i, rev: 1, orang, dep: d.pengurus.find(p => p.id === orang).dep, tw, n1: '' + n1, n2: '' + n2, n3: '' + n3, n4: '' + n4, n5: '' + n5, catatan, terbit }));
  I.migrasi(d);
  d.surat = [{ id: 's1', rev: 1, nomor: '001/HMJK/XII/2026', jenis: 'Keluar', tanggal: '2026-12-20', perihal: 'Peminjaman aula', pihak: 'Prodi', dep: 'inti', status: 'Menunggu balasan', bukti: '' }];
  d.kas = [{ id: 'u1', rev: 1, tanggal: '2026-12-20', ket: 'Saldo awal', jenis: 'Masuk', jumlah: 2500000, dep: 'inti', bukti: 'https://example.com/nota' }, { id: 'u2', rev: 1, tanggal: '2026-12-22', ket: 'Alat tulis', jenis: 'Keluar', jumlah: 150000, dep: 'hubin', bukti: '' }];
  return d;
}
