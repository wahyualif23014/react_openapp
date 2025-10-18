// src/data/penduduk.js

export const dataPendudukKecamatan = [
  { kecamatan: 'Cidadap', jumlah: 85000 },
  { kecamatan: 'Coblong', jumlah: 102000 },
  { kecamatan: 'Kiaracondong', jumlah: 135000 },
  { kecamatan: 'Andir', jumlah: 76000 },
  { kecamatan: 'Sukajadi', jumlah: 91000 },
  { kecamatan: 'Cicendo', jumlah: 110000 },
  { kecamatan: 'Buahbatu', jumlah: 98000 },
];

export const dataJenisKelamin = [
  { label: 'Pria', nilai: 405000, warna: '#36A2EB' },  // Biru
  { label: 'Wanita', nilai: 415000, warna: '#FF6384' }, // Merah Muda
];

export const dataDistribusiUsia = [
  { kelompok: '0-14 Tahun', jumlah: 180000 },
  { kelompok: '15-64 Tahun', jumlah: 550000 }, // Usia Produktif
  { kelompok: '65+ Tahun', jumlah: 90000 },
];

export const dataPendidikan = [
  { level: 'Tidak Sekolah', jumlah: 30000, warna: '#FFCD56' }, // Kuning
  { level: 'SD', jumlah: 150000, warna: '#4BC0C0' }, // Hijau Cyan
  { level: 'SMP', jumlah: 180000, warna: '#FF9F40' }, // Oranye
  { level: 'SMA/SMK', jumlah: 250000, warna: '#9966FF' }, // Ungu
  { level: 'Diploma/S1+', jumlah: 200000, warna: '#C9CBCF' }, // Abu-abu
];

export const dataRingkasanPenduduk = {
  totalPenduduk: 820000,
  luasWilayahKm2: 167.3,
  kepadatanPenduduk: 4901, // per Km2
  tahunData: 2023,
  sumberData: 'Dinas Kependudukan dan Catatan Sipil',
};