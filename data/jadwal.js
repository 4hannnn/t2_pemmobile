// ============================================================
// DATA STATIS — SISTEM JADWAL KULIAH
// ============================================================

// A. Data Mata Kuliah (untuk halaman Ringkasan — .map())
export const mataKuliah = [
  {
    id: 'mk-001',
    nama: 'Pemrograman Mobile',
    kode: 'TIF3204',
    sks: 3,
    dosen: 'Dr. Ahmad Fauzi, M.Kom.',
  },
  {
    id: 'mk-002',
    nama: 'Basis Data Lanjut',
    kode: 'TIF3105',
    sks: 3,
    dosen: 'Ir. Siti Rahayu, M.T.',
  },
  {
    id: 'mk-003',
    nama: 'Rekayasa Perangkat Lunak',
    kode: 'TIF3201',
    sks: 3,
    dosen: 'Dr. Budi Santoso, M.Sc.',
  },
  {
    id: 'mk-004',
    nama: 'Jaringan Komputer',
    kode: 'TIF3102',
    sks: 2,
    dosen: 'Prof. Dewi Kusuma, Ph.D.',
  },
  {
    id: 'mk-005',
    nama: 'Kecerdasan Buatan',
    kode: 'TIF3301',
    sks: 3,
    dosen: 'Dr. Rizky Pratama, M.Eng.',
  },
  {
    id: 'mk-006',
    nama: 'Keamanan Informasi',
    kode: 'TIF3305',
    sks: 2,
    dosen: 'M. Irfan Hakim, M.Kom.',
  },
];

// B. Data Daftar Pertemuan (untuk halaman FlatList — minimal 10 item)
export const pertemuan = [
  {
    id: 'p-001',
    mataKuliah: 'Pemrograman Mobile',
    pertemuanKe: 1,
    topik: 'Pengenalan React Native & Expo',
    tanggal: '5 Maret 2025',
  },
  {
    id: 'p-002',
    mataKuliah: 'Pemrograman Mobile',
    pertemuanKe: 2,
    topik: 'Komponen Dasar & Styling',
    tanggal: '12 Maret 2025',
  },
  {
    id: 'p-003',
    mataKuliah: 'Pemrograman Mobile',
    pertemuanKe: 3,
    topik: 'State & Props',
    tanggal: '19 Maret 2025',
  },
  {
    id: 'p-004',
    mataKuliah: 'Pemrograman Mobile',
    pertemuanKe: 4,
    topik: 'Navigasi dengan React Navigation',
    tanggal: '26 Maret 2025',
  },
  {
    id: 'p-005',
    mataKuliah: 'Pemrograman Mobile',
    pertemuanKe: 5,
    topik: 'Handling Lists & Data Rendering',
    tanggal: '2 April 2025',
  },
  {
    id: 'p-006',
    mataKuliah: 'Basis Data Lanjut',
    pertemuanKe: 1,
    topik: 'Review Konsep Relasional & SQL Lanjutan',
    tanggal: '4 Maret 2025',
  },
  {
    id: 'p-007',
    mataKuliah: 'Basis Data Lanjut',
    pertemuanKe: 2,
    topik: 'Normalisasi & Optimasi Query',
    tanggal: '11 Maret 2025',
  },
  {
    id: 'p-008',
    mataKuliah: 'Basis Data Lanjut',
    pertemuanKe: 3,
    topik: 'Stored Procedure & Trigger',
    tanggal: '18 Maret 2025',
  },
  {
    id: 'p-009',
    mataKuliah: 'Rekayasa Perangkat Lunak',
    pertemuanKe: 1,
    topik: 'Software Development Life Cycle',
    tanggal: '6 Maret 2025',
  },
  {
    id: 'p-010',
    mataKuliah: 'Rekayasa Perangkat Lunak',
    pertemuanKe: 2,
    topik: 'Agile & Scrum Methodology',
    tanggal: '13 Maret 2025',
  },
  {
    id: 'p-011',
    mataKuliah: 'Kecerdasan Buatan',
    pertemuanKe: 1,
    topik: 'Pengantar AI & Machine Learning',
    tanggal: '7 Maret 2025',
  },
  {
    id: 'p-012',
    mataKuliah: 'Kecerdasan Buatan',
    pertemuanKe: 2,
    topik: 'Algoritma Pencarian Heuristik',
    tanggal: '14 Maret 2025',
  },
];

// C. Data Jadwal per Hari (untuk halaman SectionList)
export const jadwalHari = [
  {
    hari: 'Senin',
    data: [
      {
        id: 'jh-001',
        mataKuliah: 'Pemrograman Mobile',
        ruangan: 'Lab Komputer 301',
        jamMulai: '08.00',
        jamSelesai: '10.30',
      },
      {
        id: 'jh-002',
        mataKuliah: 'Rekayasa Perangkat Lunak',
        ruangan: 'Ruang Kuliah B205',
        jamMulai: '13.00',
        jamSelesai: '15.30',
      },
    ],
  },
  {
    hari: 'Selasa',
    data: [
      {
        id: 'jh-003',
        mataKuliah: 'Basis Data Lanjut',
        ruangan: 'Lab Database 202',
        jamMulai: '09.00',
        jamSelesai: '11.30',
      },
      {
        id: 'jh-004',
        mataKuliah: 'Keamanan Informasi',
        ruangan: 'Ruang Kuliah A101',
        jamMulai: '14.00',
        jamSelesai: '15.40',
      },
    ],
  },
  {
    hari: 'Rabu',
    data: [
      {
        id: 'jh-005',
        mataKuliah: 'Kecerdasan Buatan',
        ruangan: 'Lab AI & Robotik 401',
        jamMulai: '10.00',
        jamSelesai: '12.30',
      },
    ],
  },
  {
    hari: 'Kamis',
    data: [
      {
        id: 'jh-006',
        mataKuliah: 'Jaringan Komputer',
        ruangan: 'Lab Jaringan 303',
        jamMulai: '08.00',
        jamSelesai: '09.40',
      },
      {
        id: 'jh-007',
        mataKuliah: 'Pemrograman Mobile',
        ruangan: 'Lab Komputer 301',
        jamMulai: '13.00',
        jamSelesai: '14.40',
      },
    ],
  },
  {
    hari: 'Jumat',
    data: [
      {
        id: 'jh-008',
        mataKuliah: 'Basis Data Lanjut',
        ruangan: 'Lab Database 202',
        jamMulai: '09.00',
        jamSelesai: '10.40',
      },
      {
        id: 'jh-009',
        mataKuliah: 'Rekayasa Perangkat Lunak',
        ruangan: 'Ruang Kuliah B205',
        jamMulai: '11.00',
        jamSelesai: '12.40',
      },
    ],
  },
];
