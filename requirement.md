# Software Requirements Specification
## Aplikasi Manajemen Proyek & Tim

**Versi**: 1.0.0  
**Tanggal**: 13 Mei 2026  
**Status**: Draft  

---

## 1. Pendahuluan

### 1.1 Tujuan
Dokumen ini mendefinisikan kebutuhan fungsional dan non-fungsional untuk aplikasi manajemen proyek & tim berbasis web. Aplikasi ini dirancang untuk membantu tim mengelola proyek, mendistribusikan tugas, memantau waktu kerja, dan menghasilkan laporan progres secara terpadu.

### 1.2 Ruang Lingkup
Aplikasi mencakup 5 modul utama yang saling terintegrasi:
- **Modul Proyek** — pusat kendali seluruh data
- **Modul Tugas** — manajemen pekerjaan harian
- **Modul Tim** — pengelolaan anggota dan akses
- **Modul Waktu** — pencatatan dan estimasi durasi kerja
- **Modul Laporan** — analitik dan pelaporan progres

### 1.3 Definisi & Singkatan

| Istilah | Keterangan |
|---|---|
| PM | Project Manager |
| Admin | Administrator sistem |
| Member | Anggota tim biasa |
| Sprint | Periode kerja dalam siklus iteratif |
| Burndown | Grafik penurunan sisa pekerjaan |
| ETA | Estimated Time of Arrival / perkiraan selesai |

---

## 2. Kebutuhan Fungsional

### 2.1 Modul Proyek

#### 2.1.1 Manajemen Proyek
- Sistem harus memungkinkan pembuatan proyek baru dengan atribut: nama, deskripsi, tanggal mulai, deadline, prioritas, dan status.
- Sistem harus mendukung status proyek: `Draft`, `Aktif`, `Ditunda`, `Selesai`, `Dibatalkan`.
- Sistem harus memungkinkan pengarsipan proyek yang sudah selesai.
- Setiap proyek harus memiliki satu pemilik (owner) dan dapat memiliki beberapa PM.

#### 2.1.2 Konfigurasi Proyek
- Admin proyek dapat mengatur visibilitas: `Publik` (seluruh organisasi) atau `Privat` (anggota terpilih).
- Sistem harus mendukung template proyek untuk memudahkan pembuatan proyek serupa.
- Proyek dapat memiliki sub-proyek dengan kedalaman maksimal 2 level.

#### 2.1.3 Keterkaitan dengan Modul Lain
- Perubahan deadline proyek harus secara otomatis memperbarui peringatan pada tugas-tugas yang terdampak.
- Penambahan anggota ke proyek otomatis memberikan akses ke seluruh tugas dalam proyek tersebut.

---

### 2.2 Modul Tugas

#### 2.2.1 Manajemen Tugas
- Sistem harus memungkinkan pembuatan tugas dengan atribut: judul, deskripsi, assignee, deadline, estimasi waktu, prioritas, dan label.
- Sistem harus mendukung prioritas tugas: `Kritis`, `Tinggi`, `Sedang`, `Rendah`.
- Tugas dapat memiliki sub-tugas (checklist) dengan kedalaman 1 level.
- Sistem harus mendukung ketergantungan antar tugas (task dependency).

#### 2.2.2 Alur Kerja Tugas
- Sistem harus menyediakan tampilan Kanban dengan kolom yang dapat dikustomisasi.
- Status default tugas: `Backlog` → `To Do` → `In Progress` → `Review` → `Done`.
- Admin proyek dapat menambah atau mengubah kolom status sesuai kebutuhan tim.
- Pemindahan tugas antar kolom harus direkam sebagai aktivitas dengan timestamp.

#### 2.2.3 Notifikasi Tugas
- Sistem harus mengirim notifikasi kepada assignee ketika tugas baru di-assign.
- Sistem harus mengirim pengingat H-1 dan H sebelum deadline tugas.
- Sistem harus memberi notifikasi kepada PM ketika tugas melewati deadline.

#### 2.2.4 Keterkaitan dengan Modul Lain
- Penyelesaian tugas otomatis memperbarui persentase progres proyek induknya.
- Waktu yang dicatat pada Modul Waktu terhubung langsung ke tugas terkait.
- Data tugas (jumlah, status, beban) menjadi sumber utama Modul Laporan.

---

### 2.3 Modul Tim

#### 2.3.1 Manajemen Anggota
- Sistem harus mendukung undangan anggota baru via email.
- Setiap anggota memiliki profil: nama, foto, jabatan, keahlian, dan zona waktu.
- Admin dapat menonaktifkan akun anggota tanpa menghapus riwayat kerjanya.

#### 2.3.2 Peran & Izin Akses

| Peran | Proyek | Tugas | Tim | Waktu | Laporan |
|---|---|---|---|---|---|
| Admin | CRUD | CRUD | CRUD | Lihat semua | Semua |
| PM | CRUD | CRUD | Undang | Lihat tim | Tim & proyek |
| Member | Lihat | Edit milik sendiri | Lihat | Edit sendiri | Milik sendiri |
| Guest | Lihat saja | Lihat saja | — | — | — |

#### 2.3.3 Kapasitas & Beban Kerja
- Sistem harus menampilkan beban kerja setiap anggota (jumlah tugas aktif dan estimasi jam).
- Sistem harus memberi peringatan ketika anggota melebihi kapasitas kerja yang ditetapkan.
- PM dapat melihat kalender ketersediaan anggota sebelum melakukan assignment.

#### 2.3.4 Keterkaitan dengan Modul Lain
- Penghapusan anggota dari tim harus memberikan opsi: reassign tugas atau biarkan unassigned.
- Data keahlian anggota dapat dijadikan filter saat assign tugas di Modul Tugas.
- Beban kerja anggota ditampilkan secara agregat di Modul Laporan.

---

### 2.4 Modul Waktu

#### 2.4.1 Pencatatan Waktu
- Sistem harus menyediakan timer yang dapat diaktifkan saat mengerjakan tugas.
- Anggota dapat menginput waktu secara manual dengan catatan deskripsi.
- Entri waktu harus terhubung ke satu tugas spesifik (tidak boleh mengambang).
- Sistem harus mendukung pembulatan waktu otomatis (opsional): per 15 menit atau per jam.

#### 2.4.2 Estimasi vs Aktual
- Setiap tugas memiliki kolom estimasi waktu (diinput saat pembuatan tugas).
- Sistem secara otomatis menghitung selisih estimasi vs waktu aktual yang dicatat.
- Sistem harus memberi peringatan ketika waktu aktual melebihi 120% dari estimasi.

#### 2.4.3 Timesheet
- Sistem harus menghasilkan timesheet mingguan per anggota.
- PM dapat menyetujui atau menolak entri waktu sebelum digunakan dalam laporan.
- Timesheet yang disetujui dapat diekspor ke format CSV dan PDF.

#### 2.4.4 Keterkaitan dengan Modul Lain
- Total waktu tercatat per proyek menjadi data utama laporan biaya di Modul Laporan.
- Perbandingan estimasi vs aktual digunakan Modul Laporan untuk menghasilkan akurasi prediksi.

---

### 2.5 Modul Laporan

#### 2.5.1 Jenis Laporan
- **Laporan Progres Proyek**: persentase penyelesaian, tugas selesai vs total, burndown chart.
- **Laporan Beban Kerja Tim**: distribusi tugas per anggota, jam kerja per minggu, kapasitas tersisa.
- **Laporan Waktu**: estimasi vs aktual per proyek, per anggota, per periode.
- **Laporan Kinerja**: rata-rata waktu penyelesaian tugas, jumlah tugas melewati deadline.

#### 2.5.2 Filter & Segmentasi
- Semua laporan harus dapat difilter berdasarkan: rentang tanggal, proyek, anggota, dan status.
- Sistem harus mendukung perbandingan antar periode (misal: minggu ini vs minggu lalu).

#### 2.5.3 Ekspor & Distribusi
- Laporan dapat diekspor ke format PDF, CSV, dan PNG (untuk grafik).
- Sistem harus mendukung penjadwalan laporan otomatis yang dikirim via email.
- Laporan dapat dibagikan via tautan publik dengan masa berlaku yang dapat diatur.

#### 2.5.4 Dashboard
- Halaman utama menampilkan ringkasan: proyek aktif, tugas jatuh tempo hari ini, dan jam tercatat minggu ini.
- Grafik burndown diperbarui secara real-time ketika tugas diselesaikan.

---

## 3. Kebutuhan Non-Fungsional

### 3.1 Kinerja
- Halaman utama (dashboard) harus termuat dalam waktu < 2 detik pada koneksi 10 Mbps.
- Operasi CRUD tugas dan proyek harus merespons dalam < 500ms.
- Sistem harus mampu menangani 500 pengguna aktif secara bersamaan tanpa degradasi performa.

### 3.2 Keandalan
- Uptime sistem minimum 99,5% per bulan (downtime maks ±3,6 jam/bulan).
- Backup data otomatis setiap 24 jam dengan retensi 30 hari.
- Sistem harus memiliki mekanisme pemulihan otomatis ketika terjadi kegagalan layanan.

### 3.3 Keamanan
- Seluruh komunikasi data menggunakan HTTPS/TLS 1.3.
- Autentikasi menggunakan JWT dengan masa berlaku token 24 jam.
- Sistem harus mendukung autentikasi dua faktor (2FA) untuk akun Admin dan PM.
- Log aktivitas harus disimpan minimal 90 hari untuk keperluan audit.

### 3.4 Kegunaan (Usability)
- Antarmuka harus responsif dan dapat digunakan di perangkat mobile (layar ≥ 375px).
- Sistem harus mendukung dark mode dan light mode.
- Seluruh fitur utama harus dapat diakses dalam maksimal 3 klik dari dashboard.

### 3.5 Skalabilitas
- Arsitektur harus mendukung penambahan modul baru tanpa perubahan besar pada sistem inti.
- Database harus mampu menangani pertumbuhan hingga 1 juta entri tugas per organisasi.

---

## 4. Keterkaitan Antar Modul (Ringkasan)

```
Proyek ──────────────────────────────────────────────────────────────┐
  │                                                                   │
  ├──► Tugas ──► status selesai → update % progres Proyek            │
  │      │                                                            │
  │      └──► waktu dicatat → Modul Waktu → data biaya               │
  │                                                                   │
  ├──► Tim ───► assign anggota → akses Tugas & Proyek                │
  │      │                                                            │
  │      └──► beban kerja → peringatan kapasitas                     │
  │                                                                   │
  ├──► Waktu ──► estimasi vs aktual → peringatan overrun             │
  │                                                                   │
  └──► Laporan ◄─── agregasi data dari semua modul ──────────────────┘
```

---

## 5. Asumsi & Batasan

- Aplikasi berbasis web (browser-first); aplikasi mobile adalah pengembangan fase berikutnya.
- Integrasi dengan tools eksternal (Slack, Google Calendar, Jira) direncanakan untuk versi 2.0.
- Satu instance aplikasi melayani satu organisasi (single-tenant) pada fase awal.
- Kapasitas penyimpanan file lampiran per organisasi dibatasi 10 GB pada paket dasar.

---

## 6. Riwayat Dokumen

| Versi | Tanggal | Perubahan | Penulis |
|---|---|---|---|
| 1.0.0 | 13 Mei 2026 | Dokumen awal | — |
