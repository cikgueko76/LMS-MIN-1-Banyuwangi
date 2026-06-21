import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";
import {
  BookOpen,
  Award,
  CheckCircle2,
  Clock,
  Calendar,
  Users,
  FileText,
  HelpCircle,
  MapPin,
  QrCode,
  Search,
  Heart,
  Send,
  Plus,
  Trash2,
  Check,
  Video,
  MessageSquare,
  Sparkles,
  Filter,
  ShieldCheck,
  Download,
  Printer,
  Play,
  HeartHandshake,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Bookmark,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ClipboardList,
  RefreshCw,
  LogOut,
  UserCheck,
  Smartphone,
  Star,
  Activity,
  UserRoundCheck,
  X,
  Bell,
  AlertCircle,
  ZoomIn,
  ZoomOut,
  Highlighter,
  Trophy,
  Zap
} from "lucide-react";

import {
  USER_PROFILES,
  ANNOUNCEMENTS,
  STUDENT_SCHEDULE,
  TEACHER_SCHEDULE,
  SUBJECTS_DATABASE,
  MOCK_QUIZZES,
  MOCK_ASSIGNMENTS,
  MOCK_ATTENDANCE,
  MOCK_RAPORTS,
  MOCK_LIBRARY_BOOKS,
  MOCK_VIDEOS,
  MOCK_DISCUSSIONS,
  TEACHER_JOURNALS,
  INITIAL_CALENDAR_EVENTS
} from "./mockData";

import {
  UserProfile,
  Announcement,
  ScheduleItem,
  Subject,
  Chapter,
  Quiz,
  Assignment,
  AttendanceRecord,
  RaportRecord,
  LibraryBook,
  VideoItem,
  DiscussionPost,
  TeacherJournal,
  AcademicCalendarEvent
} from "./types";

import { ContentUploader } from "./components/ContentUploader";

const MOCK_PDF_CONTENTS: { 
  [key: string]: { 
    title: string; 
    totalPages: number; 
    outline: { label: string; page: number }[]; 
    pages: { [pageNumber: number]: { title: string; content: string; diagram?: string } } 
  } 
} = {
  "mat-1-2": {
    title: "Modul Ajar: Kurikulum Merdeka Penyerbukan",
    totalPages: 5,
    outline: [
      { label: "Cover Modul", page: 1 },
      { label: "Bab I: Konsep Penyerbukan", page: 2 },
      { label: "Bab II: Jenis Penyerbukan", page: 3 },
      { label: "Bab III: Penyerbukan Zoidiogami (Hewan)", page: 4 },
      { label: "Lampiran Praktikum Mandiri", page: 5 }
    ],
    pages: {
      1: {
        title: "Modul Utama - Ilmu Pengetahuan Alam dan Sosial (IPAS)",
        content: `KEMENTERIAN AGAMA REPUBLIK INDONESIA
MIN 1 BANYUWANGI
MODUL AJAR DIGITAL: KURIKULUM MERDEKA

Mata Pelajaran: IPAS (Sains Terpadu)
Fase C - Kelas VI / Semester Genap
Penyusun: Tim Guru MIN 1 Banyuwangi

=======================================================
Selamat membaca Buku Digital Madrasah!
Gunakan panel pencarian untuk melacak kata kunci penting (misalnya: 'polen', 'lebah', 'putik') atau aktifkan Penyorot Stabilo di bagian atas toolbar untuk menandai teks krusial.`
      },
      2: {
        title: "Konsep Dasar Penyerbukan Generatif",
        content: `Penyerbukan (polinasi) merupakan proses krusial pada tumbuhan berbiji (Angiospermae) untuk melakukan reproduksi generatif. Kejadian penting ini ditandai dari jatuhnya serbuk sari (polen) yang diproduksi oleh benang sari (stamen) ke atas permukaan kepala putik (stigma) yang bersifat lengket.

Benang sari adalah alat perkembangbiakan jantan yang terdiri dari tangkai sari dan kepala sari. Sementara itu, putik merupakan alat kelamin betina pada bunga yang terdiri dari bakal buah, tangkai putik, dan kepala putik. Penyerbukan yang berhasil akan diikuti dengan pertumbuhan buluh serbuk sari yang membawa sel gamet jantan menuju bakal biji di dalam bakal buah untuk memulai fertilisasi.`,
        diagram: "Benang Sari (Sel Jantan) ➔ Serbuk Sari Menempel ➔ Kepala Putik (Sel Betina) = Penyerbukan"
      },
      3: {
        title: "Kategori Penyerbukan Menurut Asal Serbuk Sari",
        content: `Menurut asal usul bertemunya serbuk sari dengan putik, penyerbukan dibagi menjadi empat jenis utama:
1. Autogami (Penyerbukan Sendiri): Serbuk sari jatuh ke kepala putik pada bunga yang sama. Biasanya terjadi pada bunga yang belum mekar (kleistogami) atau pada bunga hermafrodit sempurna.
2. Geitonogami (Penyerbukan Tetangga): Serbuk sari berasal dari benang sari bunga lain namun tetap berada pada satu pohon/tumbuhan yang sama.
3. Alogami (Penyerbukan Silang): Serbuk sari berasal dari tanaman lain yang sejenis (memiliki kesamaan genetik namun berbeda tumbuhan). Memberikan variasi genetik yang baik bagi kelangsungan generasi tanaman berikutnya.
4. Hibridogami (Penyerbukan Bastar): Serbuk sari berasal dari bunga tanaman lain yang berbeda varietas atau bahkan berbeda spesies dekat.`
      },
      4: {
        title: "Zoidiogami & Peran Serangga Penyerbuk",
        content: `Zoidiogami adalah jenis penyerbukan yang menggunakan bantuan hewan perantara (polinator). Agen polinator yang paling aktif di alam bebas khususnya lingkungan Banyuwangi adalah serangga seperti lebah madu Apis cerana, kupu-kupu, dan kumbang kelapa.

Bunga yang diserbuki oleh hewan umumnya menonjolkan mahkota berwarna cerah mencolok, beraroma harum mengundang, dan memproduksi nektar (cairan manis madu) di dasar bunga sebagai pancingan pakan. Ketika lebah mendarat mencari nektar, serbuk sari yang lengket menempel pada rambut-rambut halus tubuhnya. Saat berpindah bunga, serbuk sari tersebut secara tidak sengaja tergeser dan menempel pada kepala putik bunga berikutnya.`,
        diagram: "[Lebah Mencari Nektar] ➔ Polen Lengket Menempel di Rambut Lebah ➔ Lebah hinggap di Bunga B ➔ Kepala Putik Bunga B Terbuahi"
      },
      5: {
        title: "Lampiran: Praktikum Pengamatan Flora Banyuwangi",
        content: `Siswa-siswi MIN 1 Banyuwangi diharapkan melakukan praktikum mandiri dengan teliti dan jujur:
- Carilah bunga sepatu (Hibiscus rosa-sinensis) atau bunga kembang kertas di kebun madrasah ataupun pekarangan rumah.
- Identifikasi dengan teliti letak benang sari kuning di sepanjang tangkai tengah dan kelima kepala putik merah murni di ujungnya.
- Catat hasil pengamatanmu langsung ke dalam LKPD Digital interaktif yang telah disediakan di dasbor belajar Anda.`
      }
    }
  },
  "mat-1-3": {
    title: "LKPD: Pengamatan Struktur Bunga Sempurna",
    totalPages: 3,
    outline: [
      { label: "Petunjuk Belajar", page: 1 },
      { label: "Lembar Kerja Siswa", page: 2 },
      { label: "Form Pengamatan Visual resmi", page: 3 }
    ],
    pages: {
      1: {
        title: "Lembar Kerja Peserta Didik (LKPD)",
        content: `MATA PELAJARAN: IPAS (KEGIATAN PRAKTIKUM MANDIRI KELAS 6)
TOPIK: STRUKTUR BUNGA SEMPURNA DAN PROSES POLINASI

Petunjuk Umum Pengisian LKPD:
1. Bacalah materi tentang anatomi bunga di Modul Kurikulum Merdeka atau E-Book.
2. Siapkan alat tulis, kaca pembesar (jika ada), dan satu kuntum bunga utuh (misal: bunga kembang sepatu atau bunga kamboja).
3. Gambar dan isi tabel pengamatan visual secara cermat.
4. Jangan pernah ragu dalam berdiskusi dengan orang tua atau guru wali kelas!`
      },
      2: {
        title: "Tabel Organ Reproduksi Bunga",
        content: `Isilah rangkuman pengamatanmu dengan mencocokkan organ bunga berikut:
• MAHKOTA BUNGA: Bagian paling indah berwarna-warni yang bertugas memikat serangga penyerbuk.
• KELOPAK BUNGA: Melindungi mahkota saat masih kuncup dan mengembang saat mekar.
• BENANG SARI: Menghasilkan serbuk sari kuning yang halus seperti tepung sari.
• KEPALA PUTIK: Bagian lengket berlendir di ujung tengah atas untuk menelan tepung polen.

Pertanyaan Diskusi: Mengapa penyerbukan bunga sepatu sering disebut penyerbukan dengan modifikasi zoidiogami? Jelaskan pendapatmu berdasarkan pengamatan di sekitar rumah.`,
        diagram: "Mahkota (Warna-Warni) | Kelopak (Hijau) | Putik (Tengah) | Benang Sari (Banyak di Samping)"
      },
      3: {
        title: "Mengisi Formulir Pelaporan Praktikum",
        content: `Setelah mengamati secara seksama, buka tab 'TUGAS & KUIS' di dashboard madrasah untuk mengunggah berkas portofolio LKPD-mu dalam bentuk foto atau dokumen PDF. 

Nilaimu akan otomatis terintegrasi ke dalam Raport Digital siswa MIN 1 Banyuwangi dan memicu notifikasi konfirmasi instan ke smartphone Wali Santri. Selamat berkarya penuh semangat kawan!`
      }
    }
  },
  "mat-1-4": {
    title: "Buku Pelajaran Digital IPAS - Bab 1",
    totalPages: 4,
    outline: [
      { label: "Halaman Hak Cipta & Daftar Isi", page: 1 },
      { label: "Sub-Bab A: Perkembangan Hewan", page: 2 },
      { label: "Sub-Bab B: Perkembangan Tumbuhan", page: 3 },
      { label: "Latihan Soal Uji Kompetensi Bab", page: 4 }
    ],
    pages: {
      1: {
        title: "Buku Pelajaran Utama: IPAS Kelas VI SD/MI",
        content: `BUKU AJAR UTAMA - EDISI KURIKULUM MERDEKA
Diterbitkan oleh: Pusat Kurikulum dan Perbukuan
KEMENTERIAN AGAMA REPUBLIK INDONESIA

Hak Cipta Dilindungi Undang-Undang.
Buku digital ini khusus didistribusikan untuk siswa MIN 1 Banyuwangi guna mempermudah akses belajar jarak jauh tanpa kuota berat.

DAFTAR ISI BAB 1:
- Organ reproduksi tumbuhan berbunga
- Peristiwa fertilisasi dan pembuahan
- Ekosistem Banyuwangi & pelestarian alam`
      },
      2: {
        title: "Bagian A: Perkembangan Hewan Generatif",
        content: `Sama halnya dengan tumbuhan, hewan mengalami reproduksi generatif (seksual) yang memerlukan pertemuan sel gamet jantan (sperma) dan sel gamet betina (ovum).
Hewan berkembang biak dengan 3 cara utama:
1. OVIPAR (Bertelur): Embrio tumbuh di luar tubuh induknya di dalam cangkang telur. Contoh: Ayam, bebek, ikan sidat di sungai Banyuwangi.
2. VIVIPAR (Melahirkan): Perkembangan embrio terjadi di dalam rahim induk betina (uterus). Contoh: Kucing, sapi, lumba-lumba laut selatan.
3. OVOVIVIPAR (Bertelur-Melahirkan): Bertelur di dalam tubuh lalu menetas langsung sesaat sebelum keluar dari liang induk. Contoh: Beberapa jenis kadal dan ular pohon.`
      },
      3: {
        title: "Bagian B: Perkembangan Tumbuhan Vegetatif",
        content: `Selain generatif, ada cara vegetatif (tanpa kawin) untuk memperbanyak tanaman:
- Vegetatif Alami: Spora (paku-pakuan), Tunas (pisang, bambu), Umbi Batang (kentang), Umbi Lapis (bawang merah), Geragih/Stolon (astroberi, rumput teki), Rhizoma/Akar Tinggal (jahe, kunyit).
- Vegetatif Buatan (Intervensi Manusia): Mencangkok (perbanyakan cepat batang berkayu keras), Stek (memotong batang untuk ditancap seperti singkong), Menempel/Okulasi (menggabungkan sifat unggul dari dua induk tanaman).`
      },
      4: {
        title: "Evaluasi Akhir Bab IPAS - Menuju AKMI",
        content: `Kerjakan latihan berikut untuk mengukur kesiapan asesmen:
1. Hubungkan metode mencangkok dengan kelemahan utamanya dibanding penanaman biji tanaman keras. (Jawaban: Akar cangkok adalah serabut yang kurang kokoh dibanding akar tunggang).
2. Tuliskan analisis pengaruh kepunahan serangga polinator terhadap suplai pangan di wilayah agragris perkebunan buah Banyuwangi.`
      }
    }
  },
  "mat-aq-1": {
    title: "E-Book: Pembiasaan Karakter Mulia",
    totalPages: 3,
    outline: [
      { label: "Mata Air Karakter Robbani", page: 1 },
      { label: "Konsep Disiplin di Sekolah", page: 2 },
      { label: "Ikhtisar Bakti kepada Orang Tua", page: 3 }
    ],
    pages: {
      1: {
        title: "E-Book: Pembiasaan Karakter Mulia & Akhlakul Karimah",
        content: `SERI SOSIAL KEAGAMAAN MADRASAH INTEGRATIF
PENULIS: KOMUNITAS PEDULI PENDIDIKAN MIN 1 BANYUWANGI

"Sesungguhnya aku diutus hanya untuk menyempurnakan kesalehan akhlak." (HR. Ahmad)

Akhlak kepada Sang Pencipta diawali dari penghayatan asma-asma Allah (Asmaul Husna) seperti Al-Qawiyyu (Maha Kuat) yang mengajarkan bahwa kekuatan jasmani maupun rohani hanyalah titipan suci untuk membantu sesama, bukan untuk merendahkan atau merisak sahabat lain.`
      },
      2: {
        title: "Menatap Disiplin Salat 5 Waktu",
        content: `Disiplin adalah pilar utama keberhasilan santri. Melatih disiplin salat wajib tepat waktu saat adzan berkumandang di wilayah Banyuwangi memberikan efek psikologis berupa ketenangan pikiran, jiwa kepemimpinan mandiri, dan kesadaran manajemen waktu yang tinggi sejak usia dini.

Sekolah bekerjasama dengan Orang Tua melalui dashboard ini untuk memantau Amalliyah harian secara berkala. Jujurlah dalam mengisi checklist sholat karena kejujuran adalah cerminan utama siswa madrasah berakhlak mulia.`
      },
      3: {
        title: "Bakti kepada Orang Tua (Birrul Walidain)",
        content: `Keridaan Allah bergantung pada keridaan kedua orang tua. Bentuk bakti siswa di rumah antara lain membantu pekerjaan rumah, berbicara dengan nada santun beradab, serta mengumpulkan tugas tepat waktu agar tidak membebani pikiran ayah dan bunda. 

Setiap kali ananda menoreh prestasi di kuis interaktif atau mengklik tombol kehadiran harian, sistem madrasah mengirimkan pesan bahagia instan ke gawai bapak dan ibu tercinta!`
      }
    }
  },
  "mat-fiqih-1": {
    title: "Presentasi PPT Makanan Thayyib",
    totalPages: 3,
    outline: [
      { label: "Slide 1: Judul", page: 1 },
      { label: "Slide 2: Halal & Thayyib", page: 2 },
      { label: "Slide 3: Hikmah Pembiasaan", page: 3 }
    ],
    pages: {
      1: {
        title: "Presentasi Fiqih: Makanan & Minuman Halalan Thayyiban",
        content: `SLIDE KULIAH RINGKAS FIQIH KELAS 6
MATERI AJAR UTAMA MIN 1 BANYUWANGI
DIPRESENTASIKAN OLEH: TIM KKG GURU FIQIH

Tujuan Pembelajaran:
- Siswa mampu menerangkan ketentuan makanan halal menurut syariat.
- Siswa sanggup membiasakan diri mengonsumsi asupan yang bersih dan bergizi seimbang.`
      },
      2: {
        title: "Perbedaan Substansial Halal & Thayyib",
        content: `Mari kita cermati ayat Al-Baqarah: 168 - 'Wahai manusia! Makanlah dari makanan yang halal dan baik yang terdapat di bumi...'

HALAL: Segala makanan yang tidak diharamkan oleh Allah dan Rasul-Nya secara dalil qath'i. Halal meliputi zatnya (misal: nasi, daging kambing muda sembelihan islami) dan asalnya (diperoleh lewat usaha yang jujur/bukan curian).
THAYYIB: Bermutu baik, bergizi, bersih higienis, membawa kemashlahatan raga, serta bebas dari penyakit dan zat kimia beracun yang merusak kesehatan.`
      },
      3: {
        title: "Hikmah Nyata Mengonsumsi Makanan Halal",
        content: `Apa hikmah penting bagi siswa madrasah dalam menjaga makanan halal thayyib?
1. Menjaga Kesucian Jiwa: Makanan haram menghalangi terkabulnya doa harian kita.
2. Kesehatan Jasmani: Tubuh segar bertenaga mempermudah konsentrasi belajar serta ibadah fardhu.
3. Kecerdasan Berpikir: Sel-sel otak ternutrisi dengan berkah sehingga ananda gampang menyerap ilmu pengetahuan yang diajarkan ustadz-ustadzah.`
      }
    }
  },
  "mat-2-1": {
    title: "Infografis Siklus Hidrologi Hidup",
    totalPages: 2,
    outline: [
      { label: "Visual Aliran Air", page: 1 },
      { label: "Pentingnya Konservasi", page: 2 }
    ],
    pages: {
      1: {
        title: "Desain Infografis Interaktif: Siklus Hidrologi Bumi",
        content: `SIKLUS HIDROLOGI (AIR) DIBUMI KITA:
- EVAPORASI: Penguapan air laut dan darat oleh energi panas matahari.
- TRANSPIRASI: Penguapan air yang berasal dari organ daun tumbuhan hijau.
- KONDENSASI: Pendinginan uap air di langit membentuk sekumpulan awan tebal.
- PRESIPITASI: Jatuhnya tetes air hujan ke permukaan daratan dan pegunungan.
- INFILTRASI: Penyerapan air hujan oleh akar-akar pepohonan masuk ke air tanah.`
      },
      2: {
        title: "Menyelamatkan Air di Banyuwangi",
        content: `Banyuwangi dianugerahi limpahan mata air dari pegunungan Ijen yang asri. 
Sebagai bentuk pembiasaan siswa berkarakter mulia peduli lingkungan:
- Matikan kran air madrasah segera setelah wudhu salat berjamaah selesai.
- Kurangi konsumsi botol plastik sekali pakai demi kelestarian sirkulasi air kita.`
      }
    }
  }
};

interface AttendanceDayData {
  day: string;
  hadir: number;
  sakit: number;
  izin: number;
  alpa: number;
}

const ATTENDANCE_STATISTICS_DATA: Record<string, Record<string, AttendanceDayData[]>> = {
  "Semua Kelas": {
    "Minggu 3 (Awal Juni)": [
      { day: "Senin", hadir: 98, sakit: 3, izin: 2, alpa: 1 },
      { day: "Selasa", hadir: 97, sakit: 4, izin: 1, alpa: 2 },
      { day: "Rabu", hadir: 99, sakit: 1, izin: 1, alpa: 0 },
      { day: "Kamis", hadir: 95, sakit: 5, izin: 3, alpa: 1 },
      { day: "Jumat", hadir: 92, sakit: 6, izin: 4, alpa: 3 },
      { day: "Sabtu", hadir: 96, sakit: 3, izin: 2, alpa: 1 }
    ],
    "Minggu 2 (Akhir Mei)": [
      { day: "Senin", hadir: 97, sakit: 4, izin: 2, alpa: 1 },
      { day: "Selasa", hadir: 99, sakit: 1, izin: 1, alpa: 0 },
      { day: "Rabu", hadir: 98, sakit: 2, izin: 2, alpa: 0 },
      { day: "Kamis", hadir: 96, sakit: 3, izin: 3, alpa: 1 },
      { day: "Jumat", hadir: 94, sakit: 5, izin: 2, alpa: 2 },
      { day: "Sabtu", hadir: 95, sakit: 4, izin: 2, alpa: 1 }
    ],
    "Minggu 1 (Tengah Mei)": [
      { day: "Senin", hadir: 99, sakit: 1, izin: 1, alpa: 0 },
      { day: "Selasa", hadir: 98, sakit: 2, izin: 1, alpa: 1 },
      { day: "Rabu", hadir: 96, sakit: 4, izin: 2, alpa: 1 },
      { day: "Kamis", hadir: 97, sakit: 2, izin: 3, alpa: 0 },
      { day: "Jumat", hadir: 95, sakit: 4, izin: 2, alpa: 1 },
      { day: "Sabtu", hadir: 98, sakit: 1, izin: 2, alpa: 0 }
    ]
  },
  "Kelas 6-A": {
    "Minggu 3 (Awal Juni)": [
      { day: "Senin", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Selasa", hadir: 96, sakit: 1, izin: 1, alpa: 0 },
      { day: "Rabu", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Kamis", hadir: 93, sakit: 2, izin: 1, alpa: 0 },
      { day: "Jumat", hadir: 89, sakit: 3, izin: 1, alpa: 1 },
      { day: "Sabtu", hadir: 96, sakit: 1, izin: 0, alpa: 1 }
    ],
    "Minggu 2 (Akhir Mei)": [
      { day: "Senin", hadir: 96, sakit: 1, izin: 1, alpa: 0 },
      { day: "Selasa", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Rabu", hadir: 96, sakit: 1, izin: 0, alpa: 1 },
      { day: "Kamis", hadir: 96, sakit: 0, izin: 1, alpa: 0 },
      { day: "Jumat", hadir: 92, sakit: 2, izin: 0, alpa: 1 },
      { day: "Sabtu", hadir: 100, sakit: 0, izin: 0, alpa: 0 }
    ],
    "Minggu 1 (Tengah Mei)": [
      { day: "Senin", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Selasa", hadir: 96, sakit: 1, izin: 0, alpa: 1 },
      { day: "Rabu", hadir: 96, sakit: 1, izin: 1, alpa: 0 },
      { day: "Kamis", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Jumat", hadir: 96, sakit: 1, izin: 0, alpa: 0 },
      { day: "Sabtu", hadir: 100, sakit: 0, izin: 0, alpa: 0 }
    ]
  },
  "Kelas 6-B": {
    "Minggu 3 (Awal Juni)": [
      { day: "Senin", hadir: 96, sakit: 1, izin: 1, alpa: 0 },
      { day: "Selasa", hadir: 96, sakit: 1, izin: 0, alpa: 1 },
      { day: "Rabu", hadir: 96, sakit: 1, izin: 1, alpa: 0 },
      { day: "Kamis", hadir: 96, sakit: 1, izin: 1, alpa: 0 },
      { day: "Jumat", hadir: 92, sakit: 2, izin: 1, alpa: 1 },
      { day: "Sabtu", hadir: 96, sakit: 1, izin: 1, alpa: 0 }
    ],
    "Minggu 2 (Akhir Mei)": [
      { day: "Senin", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Selasa", hadir: 96, sakit: 1, izin: 0, alpa: 1 },
      { day: "Rabu", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Kamis", hadir: 96, sakit: 1, izin: 0, alpa: 1 },
      { day: "Jumat", hadir: 96, sakit: 1, izin: 1, alpa: 0 },
      { day: "Sabtu", hadir: 92, sakit: 2, izin: 0, alpa: 1 }
    ],
    "Minggu 1 (Tengah Mei)": [
      { day: "Senin", hadir: 96, sakit: 1, izin: 1, alpa: 0 },
      { day: "Selasa", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Rabu", hadir: 96, sakit: 1, izin: 1, alpa: 0 },
      { day: "Kamis", hadir: 96, sakit: 1, izin: 1, alpa: 0 },
      { day: "Jumat", hadir: 96, sakit: 1, izin: 0, alpa: 1 },
      { day: "Sabtu", hadir: 96, sakit: 1, izin: 1, alpa: 0 }
    ]
  },
  "Kelas 5-A": {
    "Minggu 3 (Awal Juni)": [
      { day: "Senin", hadir: 96, sakit: 2, izin: 1, alpa: 1 },
      { day: "Selasa", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Rabu", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Kamis", hadir: 96, sakit: 2, izin: 1, alpa: 1 },
      { day: "Jumat", hadir: 96, sakit: 1, izin: 2, alpa: 1 },
      { day: "Sabtu", hadir: 96, sakit: 1, izin: 1, alpa: 0 }
    ],
    "Minggu 2 (Akhir Mei)": [
      { day: "Senin", hadir: 96, sakit: 2, izin: 1, alpa: 0 },
      { day: "Selasa", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Rabu", hadir: 96, sakit: 2, izin: 1, alpa: 1 },
      { day: "Kamis", hadir: 96, sakit: 2, izin: 1, alpa: 0 },
      { day: "Jumat", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Sabtu", hadir: 96, sakit: 1, izin: 2, alpa: 0 }
    ],
    "Minggu 1 (Tengah Mei)": [
      { day: "Senin", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Selasa", hadir: 96, sakit: 2, izin: 1, alpa: 1 },
      { day: "Rabu", hadir: 96, sakit: 2, izin: 1, alpa: 1 },
      { day: "Kamis", hadir: 100, sakit: 0, izin: 0, alpa: 0 },
      { day: "Jumat", hadir: 96, sakit: 2, izin: 1, alpa: 1 },
      { day: "Sabtu", hadir: 100, sakit: 0, izin: 0, alpa: 0 }
    ]
  }
};

export interface AttendanceMonthData {
  month: string;
  hadir: number; // percentage
  sakit: number; // total count
  izin: number;  // total count
  alpa: number;  // total count
  chronicAbsenteeCount: number; // number of students with >10% absences
}

export interface ChronicAbsenteeStudent {
  name: string;
  class: string;
  totalAbsences: number; // total days missed (Sakit + Izin + Alpa)
  alpaDays: number;
  attendanceRate: number; // e.g. 88%
  status: "Tinggi" | "Sedang" | "Sangat Tinggi";
  notes: string;
}

export const MONTHLY_ATTENDANCE_DATA: Record<string, AttendanceMonthData[]> = {
  "Semua Kelas": [
    { month: "Januari", hadir: 97.2, sakit: 12, izin: 8, alpa: 2, chronicAbsenteeCount: 3 },
    { month: "Februari", hadir: 96.5, sakit: 15, izin: 10, alpa: 4, chronicAbsenteeCount: 4 },
    { month: "Maret", hadir: 95.8, sakit: 18, izin: 12, alpa: 6, chronicAbsenteeCount: 6 },
    { month: "April", hadir: 94.2, sakit: 22, izin: 15, alpa: 10, chronicAbsenteeCount: 9 },
    { month: "Mei", hadir: 96.0, sakit: 14, izin: 9, alpa: 5, chronicAbsenteeCount: 5 },
    { month: "Juni", hadir: 96.9, sakit: 10, izin: 6, alpa: 3, chronicAbsenteeCount: 4 }
  ],
  "Kelas 6-A": [
    { month: "Januari", hadir: 98.1, sakit: 2, izin: 1, alpa: 0, chronicAbsenteeCount: 1 },
    { month: "Februari", hadir: 97.4, sakit: 3, izin: 2, alpa: 1, chronicAbsenteeCount: 1 },
    { month: "Maret", hadir: 96.5, sakit: 4, izin: 3, alpa: 1, chronicAbsenteeCount: 2 },
    { month: "April", hadir: 94.8, sakit: 6, izin: 4, alpa: 3, chronicAbsenteeCount: 3 },
    { month: "Mei", hadir: 97.0, sakit: 3, izin: 2, alpa: 1, chronicAbsenteeCount: 1 },
    { month: "Juni", hadir: 97.8, sakit: 2, izin: 1, alpa: 0, chronicAbsenteeCount: 1 }
  ],
  "Kelas 6-B": [
    { month: "Januari", hadir: 96.5, sakit: 5, izin: 3, alpa: 1, chronicAbsenteeCount: 1 },
    { month: "Februari", hadir: 95.8, sakit: 6, izin: 4, alpa: 2, chronicAbsenteeCount: 2 },
    { month: "Maret", hadir: 95.0, sakit: 7, izin: 5, alpa: 3, chronicAbsenteeCount: 2 },
    { month: "April", hadir: 93.1, sakit: 9, izin: 6, alpa: 4, chronicAbsenteeCount: 4 },
    { month: "Mei", hadir: 95.2, sakit: 6, izin: 4, alpa: 2, chronicAbsenteeCount: 2 },
    { month: "Juni", hadir: 96.2, sakit: 4, izin: 3, alpa: 1, chronicAbsenteeCount: 2 }
  ],
  "Kelas 5-A": [
    { month: "Januari", hadir: 97.0, sakit: 5, izin: 4, alpa: 1, chronicAbsenteeCount: 1 },
    { month: "Februari", hadir: 96.3, sakit: 6, izin: 4, alpa: 1, chronicAbsenteeCount: 1 },
    { month: "Maret", hadir: 95.9, sakit: 7, izin: 4, alpa: 2, chronicAbsenteeCount: 2 },
    { month: "April", hadir: 94.7, sakit: 7, izin: 5, alpa: 3, chronicAbsenteeCount: 2 },
    { month: "Mei", hadir: 95.8, sakit: 5, izin: 3, alpa: 2, chronicAbsenteeCount: 2 },
    { month: "Juni", hadir: 96.7, sakit: 4, izin: 2, alpa: 2, chronicAbsenteeCount: 1 }
  ]
};

export const CHRONIC_ABSENTEES: ChronicAbsenteeStudent[] = [
  { name: "Rizky Ramadhan", class: "Kelas 6-B", totalAbsences: 12, alpaDays: 6, attendanceRate: 85.5, status: "Sangat Tinggi", notes: "Sering tidak hadir tanpa keterangan hari Senin dan Sabtu. Wali kelas sudah berkunjung namun orang tua bekerja ke luar kota." },
  { name: "Aisya Aura", class: "Kelas 6-A", totalAbsences: 9, alpaDays: 3, attendanceRate: 89.2, status: "Tinggi", notes: "Mengalami sakit berkelanjutan di bulan April & Mei. Rekomendasi koordinasi dengan Guru UKS." },
  { name: "Fathur Rohman", class: "Kelas 5-A", totalAbsences: 8, alpaDays: 4, attendanceRate: 90.1, status: "Sedang", notes: "Keterlambatan/tidak hadir akibat transportasi dari desa terpencil. Perlu dicarikan tumpangan bersama teman." },
  { name: "Siti Khalimah", class: "Kelas 6-B", totalAbsences: 10, alpaDays: 5, attendanceRate: 87.8, status: "Sangat Tinggi", notes: "Membantu usaha keluarga di pasar tradisional setempat. Perlu dorongan konseling pentingnya pendidikan." },
  { name: "Bagus Adi", class: "Kelas 5-A", totalAbsences: 7, alpaDays: 3, attendanceRate: 91.5, status: "Sedang", notes: "Tercatat absen beruntun di awal bulan April. Masalah sempat berangsur membaik di bulan Mei." }
];

export default function App() {
  // Global States
  const [currentUser, setCurrentUser] = useState<UserProfile>(USER_PROFILES[1]); // Default: Ahmad Rayhan (Siswa)
  const [currentRole, setCurrentRole] = useState<string>("siswa");
  const [activeTab, setActiveTab] = useState<string>("beranda");
  
  // Login States
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  
  // Local Database States (allows real-time mutation during local runtime)
  const [subjects, setSubjects] = useState<Subject[]>(SUBJECTS_DATABASE);
  const [videos, setVideos] = useState<VideoItem[]>(MOCK_VIDEOS);
  const [discussions, setDiscussions] = useState<DiscussionPost[]>(MOCK_DISCUSSIONS);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(MOCK_ATTENDANCE);
  const [quizzes, setQuizzes] = useState<Quiz[]>(MOCK_QUIZZES);
  const [assignments, setAssignments] = useState<Assignment[]>(MOCK_ASSIGNMENTS);
  const [books, setBooks] = useState<LibraryBook[]>(MOCK_LIBRARY_BOOKS);
  const [journals, setJournals] = useState<TeacherJournal[]>(TEACHER_JOURNALS);

  // Feature specific states
  const [newPostText, setNewPostText] = useState("");
  const [newPostCategory, setNewPostCategory] = useState("IPAS");
  const [newPostTitle, setNewPostTitle] = useState("");
  
  // Gamification Live Stats
  const [points, setPoints] = useState(340);
  const [level, setLevel] = useState(4);
  const [badges, setBadges] = useState(USER_PROFILES[1].badges || []);

  // Class Students state for Leaderboard Kelas (Guru & Kepsek view)
  const [classStudents, setClassStudents] = useState([
    {
      id: "siswa-1", // Ahmad Rayhan
      name: "Ahmad Rayhan",
      avatarUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150",
      gender: "L",
      grade: "Kelas 6-A",
      quizScore: 230,
      prayerScore: 110,
      quizzesDone: 8,
      prayersDone: 24,
      statusSholat: "Tertib (5 Waktu)"
    },
    {
      id: "siswa-2",
      name: "Lailatul Fitriyah",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
      gender: "P",
      grade: "Kelas 6-A",
      quizScore: 260,
      prayerScore: 130,
      quizzesDone: 9,
      prayersDone: 26,
      statusSholat: "Sangat Tertib"
    },
    {
      id: "siswa-3",
      name: "Faisal Rahman",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
      gender: "L",
      grade: "Kelas 6-A",
      quizScore: 210,
      prayerScore: 90,
      quizzesDone: 7,
      prayersDone: 20,
      statusSholat: "Cukup Tertib"
    },
    {
      id: "siswa-4",
      name: "Siti Aminah",
      avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
      gender: "P",
      grade: "Kelas 6-A",
      quizScore: 190,
      prayerScore: 110,
      quizzesDone: 6,
      prayersDone: 22,
      statusSholat: "Tertib (5 Waktu)"
    },
    {
      id: "siswa-5",
      name: "Rizky Pratama",
      avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
      gender: "L",
      grade: "Kelas 6-A",
      quizScore: 180,
      prayerScore: 80,
      quizzesDone: 6,
      prayersDone: 18,
      statusSholat: "Cukup Tertib"
    },
    {
      id: "siswa-6",
      name: "Zahra Maharani",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
      gender: "P",
      grade: "Kelas 6-A",
      quizScore: 160,
      prayerScore: 90,
      quizzesDone: 5,
      prayersDone: 20,
      statusSholat: "Tertib (5 Waktu)"
    },
    {
      id: "siswa-7",
      name: "Dimas Aditya",
      avatarUrl: "https://images.unsplash.com/photo-1527983359383-4758693f760c?w=150",
      gender: "L",
      grade: "Kelas 6-A",
      quizScore: 130,
      prayerScore: 80,
      quizzesDone: 4,
      prayersDone: 16,
      statusSholat: "Sering Terlambat"
    },
    {
      id: "siswa-8",
      name: "Dian Lestari",
      avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150",
      gender: "P",
      grade: "Kelas 6-A",
      quizScore: 120,
      prayerScore: 70,
      quizzesDone: 4,
      prayersDone: 15,
      statusSholat: "Cukup"
    }
  ]);

  // Leaderboard filters & actions state (Guru & Kepsek view)
  const [leadSearch, setLeadSearch] = useState("");
  const [leadGender, setLeadGender] = useState("Semua");
  const [leadSort, setLeadSort] = useState("total"); // "total" | "quiz" | "prayer"
  const [bonusStudentId, setBonusStudentId] = useState<string | null>(null);
  const [bonusAmount, setBonusAmount] = useState<number>(10);
  const [bonusCategory, setBonusCategory] = useState<string>("sholat"); // "sholat" | "akademis"
  const [bonusReason, setBonusReason] = useState<string>("");

  // Materi Belajar progress & filters
  const [completedMaterials, setCompletedMaterials] = useState<string[]>(["mat-1-1"]);
  const [materiSearch, setMateriSearch] = useState("");
  const [materiFilter, setMateriFilter] = useState("Semua");

  // Time & Clock
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Waktu Sholat & Disiplin Ibadah states
  const [sholatData, setSholatData] = useState<any>(null);
  const [prayerLog, setPrayerLog] = useState<{ [key: string]: boolean }>({
    Subuh: false,
    Dzuhur: false,
    Ashar: false,
    Maghrib: false,
    Isya: false
  });

  useEffect(() => {
    fetch("/api/sholat")
      .then(res => res.json())
      .then(data => {
        setSholatData(data);
      })
      .catch(err => {
        console.error("Gagal memuat jadwal sholat:", err);
      });
  }, []);

  useEffect(() => {
    const todayStr = new Date().toISOString().split("T")[0];
    const checkedIn = attendance.some(
      rec => rec.studentId === currentUser.id && rec.date === todayStr
    );
    setHasCheckedInToday(checkedIn);
  }, [currentUser, attendance]);

  const getNextPrayer = () => {
    if (!sholatData || !sholatData.schedule) return null;
    const currentHour = currentTime.getHours();
    const currentMin = currentTime.getMinutes();
    const currentInMin = currentHour * 60 + currentMin;

    const prayers = [
      { name: "Subuh", time: sholatData.schedule.Subuh },
      { name: "Dzuhur", time: sholatData.schedule.Dzuhur },
      { name: "Ashar", time: sholatData.schedule.Ashar },
      { name: "Maghrib", time: sholatData.schedule.Maghrib },
      { name: "Isya", time: sholatData.schedule.Isya }
    ];

    // Convert prayer times to minutes from midnight
    const prayerTimes = prayers.map(p => {
      const [h, m] = p.time.split(":").map(Number);
      return { ...p, minutes: h * 60 + m };
    });

    // Find first prayer that is greater than current time
    const next = prayerTimes.find(p => p.minutes > currentInMin);
    if (next) {
      return { ...next, isTomorrow: false };
    } else {
      // If none matches, the next prayer is Subuh tomorrow
      return { ...prayerTimes[0], isTomorrow: true };
    }
  };

  const getCountdown = (nextPrayer: any) => {
    if (!nextPrayer) return "";
    const currentHour = currentTime.getHours();
    const currentMin = currentTime.getMinutes();
    const currentSec = currentTime.getSeconds();
    
    const [pHour, pMin] = nextPrayer.time.split(":").map(Number);
    
    let diffInSecs = 0;
    if (nextPrayer.isTomorrow) {
      const secsPassedToday = (currentHour * 3600) + (currentMin * 60) + currentSec;
      const totalSecsInDay = 24 * 3600;
      const secsRemainingToday = totalSecsInDay - secsPassedToday;
      const secsTomorrow = (pHour * 3600) + (pMin * 60);
      diffInSecs = secsRemainingToday + secsTomorrow;
    } else {
      const currentInSecs = (currentHour * 3600) + (currentMin * 60) + currentSec;
      const prayerInSecs = (pHour * 3600) + (pMin * 60);
      diffInSecs = prayerInSecs - currentInSecs;
    }

    if (diffInSecs < 0) return "0 menit 0 detik";

    const hours = Math.floor(diffInSecs / 3600);
    const minutes = Math.floor((diffInSecs % 3600) / 60);
    const seconds = diffInSecs % 60;

    return `${hours > 0 ? `${hours} jam ` : ""}${minutes} menit ${seconds} detik`;
  };

  const handleTogglePrayer = (prayerName: string) => {
    const updatedLog = { ...prayerLog, [prayerName]: !prayerLog[prayerName] };
    setPrayerLog(updatedLog);

    if (updatedLog[prayerName]) {
      setPoints(p => p + 15);
      
      const allCompleted = Object.values(updatedLog).every(v => v === true);
      if (allCompleted && !badges.some(b => b.id === "b-disiplin-ibadah")) {
        const newBadge = {
          id: "b-disiplin-ibadah",
          title: "Santri Disiplin Sholat",
          description: "Tertib melakukan 5 waktu sholat dalam sehari",
          icon: "Award",
          color: "bg-amber-500",
          achievedAt: new Date().toISOString().split("T")[0]
        };
        setBadges(prev => [...prev, newBadge]);
      }
    } else {
      setPoints(p => Math.max(0, p - 15));
    }
  };

  // Sync role changer helper
  const handleRoleChange = (roleName: string) => {
    setCurrentRole(roleName);
    const profile = USER_PROFILES.find(u => u.role === roleName) || USER_PROFILES[0];
    setCurrentUser(profile);
    setIsLoggedIn(true);
    
    // Automatically adjust tabs based on role
    if (roleName === "orang_tua") {
      setActiveTab("orang_tua_dashboard");
    } else if (roleName === "kepala_sekolah") {
      setActiveTab("supervisi");
    } else {
      setActiveTab("beranda");
    }
  };

  // Quiz Engine States
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qId: string]: string }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Assignment states
  const [assignmentFeedbackMsg, setAssignmentFeedbackMsg] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [assignmentStatus, setAssignmentStatus] = useState<string>("Belum Dikumpul");

  // Presensi states
  const [presensiLocationStatus, setPresensiLocationStatus] = useState<string>("");
  const [hasCheckedInToday, setHasCheckedInToday] = useState(false);
  const [qrScanning, setQrScanning] = useState(false);
  
  // Absence submission states
  const [absenceType, setAbsenceType] = useState<"sakit" | "izin">("sakit");
  const [absenceNote, setAbsenceNote] = useState<string>("");
  const [showAbsenceForm, setShowAbsenceForm] = useState(false);

  // Schedule Reminder States
  interface SentReminder {
    id: string;
    subject: string;
    class: string;
    time: string;
    sentAt: string;
  }
  const [sentReminders, setSentReminders] = useState<SentReminder[]>([]);
  const [personalReminders, setPersonalReminders] = useState<string[]>([]);

  // Academic Calendar States
  const [calendarEvents, setCalendarEvents] = useState<AcademicCalendarEvent[]>(INITIAL_CALENDAR_EVENTS);
  const [selectedCalendarMonth, setSelectedCalendarMonth] = useState<string>("Semua");
  const [selectedCalendarCategory, setSelectedCalendarCategory] = useState<string>("Semua");
  const [calendarSearchQuery, setCalendarSearchQuery] = useState<string>("");
  const [selectedCalendarEventDetail, setSelectedCalendarEventDetail] = useState<AcademicCalendarEvent | null>(null);
  const [savedCalendarReminders, setSavedCalendarReminders] = useState<string[]>([]);

  // Attendance Chart States
  const [attendanceViewMode, setAttendanceViewMode] = useState<"weekly" | "monthly">("weekly");
  const [selectedAttendanceClass, setSelectedAttendanceClass] = useState<string>("Semua Kelas");
  const [selectedAttendanceWeek, setSelectedAttendanceWeek] = useState<string>("Minggu 3 (Awal Juni)");
  const [selectedAttendanceChartType, setSelectedAttendanceChartType] = useState<"bar" | "line" | "area">("bar");
  const [selectedMonthlyChartType, setSelectedMonthlyChartType] = useState<"bar" | "line" | "area">("line");
  const [showAttendanceTable, setShowAttendanceTable] = useState<boolean>(false);
  const [showMonthlyAttendanceTable, setShowMonthlyAttendanceTable] = useState<boolean>(false);
  const [selectedChronicAbsenteeClass, setSelectedChronicAbsenteeClass] = useState<string>("Semua Kelas");

  // Custom Event Submission States (for Guru)
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState("");
  const [newEventCategory, setNewEventCategory] = useState<"libur" | "ujian" | "keagamaan" | "kegiatan">("kegiatan");
  const [newEventStartDate, setNewEventStartDate] = useState("");
  const [newEventEndDate, setNewEventEndDate] = useState("");
  const [newEventDescription, setNewEventDescription] = useState("");
  const [newEventHijri, setNewEventHijri] = useState("");

  const handleAddCalendarEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim() || !newEventStartDate || !newEventDescription.trim()) {
      addToast(
        "⚠️ Form Belum Lengkap",
        "Silakan isi nama acara, tanggal mulai, dan keterangan acara.",
        "warning"
      );
      return;
    }

    const newEv: AcademicCalendarEvent = {
      id: `cal-custom-${Date.now()}`,
      title: newEventTitle,
      category: newEventCategory,
      startDate: newEventStartDate,
      endDate: newEventEndDate || undefined,
      description: newEventDescription,
      hijriDate: newEventHijri || undefined,
      isNationalHoliday: newEventCategory === "libur"
    };

    setCalendarEvents(prev => [newEv, ...prev]);
    setShowAddEventModal(false);

    // Reset fields
    setNewEventTitle("");
    setNewEventCategory("kegiatan");
    setNewEventStartDate("");
    setNewEventEndDate("");
    setNewEventDescription("");
    setNewEventHijri("");

    addToast(
      "📅 Acara Ditambahkan",
      `Acara "${newEventTitle}" berhasil dipublikasikan ke Kalender Akademik MIN 1 Banyuwangi secara real-time!`,
      "success"
    );
  };


  const sendScheduleReminder = (scheduleId: string, subjectName: string, targetClass: string, timeSlot: string) => {
    const nowTimeStr = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    const newRem: SentReminder = {
      id: scheduleId,
      subject: subjectName,
      class: targetClass,
      time: timeSlot,
      sentAt: nowTimeStr
    };
    
    setSentReminders(prev => [...prev, newRem]);
    
    // Fire real-time notification via toast
    addToast(
      "🔔 Reminder Dikirim",
      `Notifikasi push manual (H-5 Menit) pelajaran "${subjectName}" (${timeSlot}) terkirim ke sekurangnya perangkat wali/siswa ${targetClass}!`,
      "info",
      "siswa"
    );
  };

  const getActiveReminderForStudent = (studentItem: ScheduleItem) => {
    return sentReminders.find(rem => {
      const normalizedRemClass = rem.class.replace("Kelas ", "").trim().toLowerCase();
      const normalizedStudentClass = studentItem.class.replace("Kelas ", "").trim().toLowerCase();
      
      const classMatch = normalizedRemClass === normalizedStudentClass || 
                         normalizedRemClass.includes(normalizedStudentClass) || 
                         normalizedStudentClass.includes(normalizedRemClass);
      
      const remSubj = rem.subject.toLowerCase();
      const studSubj = studentItem.subject.toLowerCase();
      
      const subjectMatch = remSubj.includes(studSubj) || 
                           studSubj.includes(remSubj) || 
                           (remSubj.substring(0, 4) === studSubj.substring(0, 4));

      return classMatch && subjectMatch;
    });
  };

  // Toast Notification System
  const [toasts, setToasts] = useState<Array<{
    id: string;
    title: string;
    message: string;
    type: "success" | "info" | "warning";
    timestamp: string;
    targetRole: string;
  }>>([]);

  const addToast = (
    title: string,
    message: string,
    type: "success" | "info" | "warning" = "success",
    targetRole: string = "semua"
  ) => {
    const id = Date.now().toString();
    const newToast = {
      id,
      title,
      message,
      type,
      timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      targetRole
    };
    setToasts(prev => [...prev, newToast]);
    
    // Auto-remove after 7 seconds for better readability
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 7000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const toggleMaterialCompleted = (materialId: string, title: string) => {
    const isCompleted = completedMaterials.includes(materialId);
    if (isCompleted) {
      setCompletedMaterials(prev => prev.filter(id => id !== materialId));
      setPoints(p => Math.max(0, p - 15));
      addToast(
        "📌 Pembatalan Membaca",
        `Tanda selesai untuk "${title}" dibatalkan. Berkurang -15 XP.`,
        "info"
      );
    } else {
      setCompletedMaterials(prev => [...prev, materialId]);
      setPoints(p => p + 15);
      addToast(
        "🎉 Materi Selesai!",
        `Selamat! Kamu telah menyelesaikan membaca "${title}". Kamu berhak mendapat +15 XP! 🏆`,
        "success"
      );
    }
  };

  // Digital Library filter
  const [libraryFilter, setLibraryFilter] = useState("Semua");
  const [librarySearch, setLibrarySearch] = useState("");
  const [readingBook, setReadingBook] = useState<LibraryBook | null>(null);

  // Browser-Based PDF Renderer / Document Reader states
  const [activePdfDoc, setActivePdfDoc] = useState<any | null>(null);
  const [pdfPage, setPdfPage] = useState<number>(1);
  const [pdfZoom, setPdfZoom] = useState<number>(100);
  const [pdfTheme, setPdfTheme] = useState<"light" | "sepia" | "night">("light");
  const [pdfSearchText, setPdfSearchText] = useState<string>("");
  const [pdfHighlightEnabled, setPdfHighlightEnabled] = useState<boolean>(false);
  const [pdfNotes, setPdfNotes] = useState<{ [docId: string]: string }>({});
  const [pdfSidebarOpen, setPdfSidebarOpen] = useState<boolean>(true);
  const [pdfRendering, setPdfRendering] = useState<boolean>(false);

  // Video Learning Center States
  const [activeVideo, setActiveVideo] = useState<VideoItem>(MOCK_VIDEOS[0]);

  // AI Assistant States
  const [aiModule, setAiModule] = useState<"tutor" | "quiz" | "modul" | "lkpd" | "cptpatp">("tutor");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<any>(null);
  
  // 1. AI Tutor Chat History
  const [aiChatInput, setAiChatInput] = useState("");
  const [aiChatHistory, setAiChatHistory] = useState<{ sender: "user" | "ai"; text: string }[]>([
    { sender: "ai", text: "Assalamu'alaikum! Saya AI Madrasah Tutor. Silakan tanyakan materi pelajaran tingkat SD/MI (misal: 'Jelaskan penyerbukan kelas 6'). Saya siap membantu belajar dengan gembira! 🌸" }
  ]);

  // 2. AI Quiz Generator inputs
  const [aiQuizTopic, setAiQuizTopic] = useState("Siklus Air");
  const [aiQuizGrade, setAiQuizGrade] = useState("6");
  const [aiQuizType, setAiQuizType] = useState("Pilihan Ganda");
  const [aiQuizCount, setAiQuizCount] = useState("5");

  // 3. AI Modul Generator inputs
  const [aiModulTopic, setAiModulTopic] = useState("Penyerbukan Perkembangbiakan Tumbuhan");
  const [aiModulGrade, setAiModulGrade] = useState("6");
  const [aiModulSubject, setAiModulSubject] = useState("IPAS");

  // 4. AI LKPD Generator inputs
  const [aiLkpdTopic, setAiLkpdTopic] = useState("Mengamati Struktur Bagian Bunga Sepatu");
  const [aiLkpdGrade, setAiLkpdGrade] = useState("6");
  const [aiLkpdSubject, setAiLkpdSubject] = useState("IPAS");

  // 5. AI CP-TP-ATP inputs
  const [aiCpText, setAiCpText] = useState("Peserta didik memahami proses perkembangbiakan generatif dan vegetatif pada tumbuhan untuk memelihara kelestarian lingkungan hidup.");
  const [aiTpText, setAiTpText] = useState("Siswa mampu mengidentifikasi organ kelamin jantan dan betina bunga sempurna melalui pengamatan lingkungan madrasah.");

  // General Call AI helper
  const handleAiCall = async (endpoint: string, payload: any) => {
    setAiLoading(true);
    setAiResponse(null);
    try {
      const res = await fetch(`/api/ai/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.error) {
        alert("Gagal memanggil AI: " + data.error);
        setAiResponse({ error: data.error });
      } else {
        setAiResponse(data);
      }
    } catch (err: any) {
      alert("Error menghubungi server AI: " + err.message);
      setAiResponse({ error: "Gagal terhubung dengan server." });
    } finally {
      setAiLoading(false);
    }
  };

  const handleSendTutorChat = async (presetText?: string) => {
    const textToSend = presetText || aiChatInput;
    if (!textToSend.trim()) return;

    const updatedHistory = [...aiChatHistory, { sender: "user" as const, text: textToSend }];
    setAiChatHistory(updatedHistory);
    setAiChatInput("");
    setAiLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend })
      });
      const data = await res.json();
      setAiChatHistory([...updatedHistory, { sender: "ai", text: data.text || "Mohon maaf, terjadi kendala sinyal." }]);
    } catch (err: any) {
      setAiChatHistory([...updatedHistory, { sender: "ai", text: "Maaf, server AI sedang sibuk. Silakan coba sesaat lagi." }]);
    } finally {
      setAiLoading(false);
    }
  };

  // Start taking a quiz
  const startQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
  };

  const submitQuizAnswers = () => {
    if (!activeQuiz) return;
    let score = 0;
    activeQuiz.questions.forEach((q) => {
      const userAnswer = selectedAnswers[q.id];
      if (userAnswer && userAnswer.toLowerCase().trim() === q.correctAnswer.toLowerCase().trim()) {
        score++;
      } else if (q.type === "isian" && userAnswer && q.correctAnswer.toLowerCase().includes(userAnswer.toLowerCase().trim())) {
        score++;
      }
    });

    const finalPercent = Math.round((score / activeQuiz.questions.length) * 100);
    setQuizScore(finalPercent);
    setQuizSubmitted(true);

    // Trigger instant notification feedback for parents
    addToast(
      "📝 Kuis Berhasil Dikirim!",
      `Hasil Kuis "${activeQuiz.title}" (Skor: ${finalPercent}%) berhasil dirangkum. SMS/WhatsApp konfirmasi instan terkirim otomatis ke Orang Tua: "Ananda Ahmad Rayhan telah menyelesaikan kuis ${activeQuiz.title} dengan nilai ${finalPercent}%."`,
      "success"
    );

    // Reward gamification
    if (finalPercent >= 80) {
      setPoints(p => p + 50);
      // Auto add badge if not exist
      if (!badges.some(b => b.id === "b-quiz-master")) {
        const newBadge = {
          id: "b-quiz-master",
          title: "Super Asesmen",
          description: "Mendapat nilai sempurna di kuis digital",
          icon: "Award",
          color: "bg-purple-500",
          achievedAt: new Date().toISOString().split("T")[0]
        };
        setBadges(prev => [...prev, newBadge]);
      }
    } else {
      setPoints(p => p + 10);
    }
  };

  // Handle manual/geo Presensi
  const triggerGeoCheckIn = () => {
    setPresensiLocationStatus("Mencari Sinyal GPS... 📍");
    setTimeout(() => {
      setPresensiLocationStatus("Berhasil diverifikasi di koordinat MIN 1 Banyuwangi (-8.2144, 114.3695) ✅");
      const currentFormattedTime = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
      const newRecord: AttendanceRecord = {
        id: `att-new-${Date.now()}`,
        date: new Date().toISOString().split("T")[0],
        studentId: currentUser.id,
        studentName: currentUser.name,
        className: currentUser.className || "6-A",
        status: "hadir",
        method: "geolocation",
        time: currentFormattedTime,
        coordinate: "-8.2144, 114.3695"
      };
      setAttendance([newRecord, ...attendance]);
      setHasCheckedInToday(true);
      setPoints(p => p + 15);

      // Trigger instant notifications for parents
      addToast(
        "📍 Presensi Geolocation Berhasil!",
        `Sistem GPS mendeteksi Ahmad Rayhan di area MIN 1 Banyuwangi. WhatsApp konfirmasi instan dikirim otomatis ke HP Orang Tua: "Kehadiran Ananda Ahmad Rayhan terverifikasi HADIR di koordinat sekolah pada pukul ${currentFormattedTime}."`,
        "success"
      );
    }, 1500);
  };

  const triggerQrCheckIn = () => {
    setQrScanning(true);
    setTimeout(() => {
      setQrScanning(false);
      const currentFormattedTime = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
      const newRecord: AttendanceRecord = {
        id: `att-new-${Date.now()}`,
        date: new Date().toISOString().split("T")[0],
        studentId: currentUser.id,
        studentName: currentUser.name,
        className: currentUser.className || "6-A",
        status: "hadir",
        method: "qr",
        time: currentFormattedTime
      };
      setAttendance([newRecord, ...attendance]);
      setHasCheckedInToday(true);

      // Trigger instant notifications for parents
      addToast(
        "📱 Pindai QR Code Berhasil!",
        `Halaman QR Code Madrasah selesai di-scan. WhatsApp konfirmasi instan dikirim otomatis ke HP Orang Tua: "Ananda Ahmad Rayhan masuk gerbang sekolah terverifikasi HADIR pada pukul ${currentFormattedTime}."`,
        "success"
      );
    }, 1200);
  };

  const submitAbsenceRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!absenceNote.trim()) {
      addToast(
        "⚠️ Catatan Diperlukan",
        "Silakan tulis alasan/keterangan ketidakhadiran Anda secara lengkap.",
        "warning"
      );
      return;
    }

    const currentFormattedTime = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    const newRecord: AttendanceRecord = {
      id: `att-request-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      studentId: currentUser.id,
      studentName: currentUser.name,
      className: currentUser.className || "Kelas 6-A",
      status: absenceType,
      method: "manual",
      time: currentFormattedTime,
      note: absenceNote,
      approvalStatus: "pending"
    };

    setAttendance([newRecord, ...attendance]);
    setHasCheckedInToday(true);
    setAbsenceNote("");
    setShowAbsenceForm(false);

    addToast(
      "📝 Pengajuan Dikirim",
      `Permohonan izin ketidakhadiran (${absenceType === 'sakit' ? 'Sakit' : 'Izin'}) berhasil dikirim ke Ustadz/Ustadzah Wali Kelas dan berstatus MENUNGGU PERSETUJUAN (PENDING).`,
      "success"
    );
  };

  const handleApproveAbsence = (attId: string) => {
    setAttendance(prev => prev.map(rec => {
      if (rec.id === attId) {
        return { ...rec, approvalStatus: "approved" };
      }
      return rec;
    }));
    addToast(
      "✅ Pengajuan Disetujui",
      "Pernyataan izin/sakit siswa sudah disetujui dan status kehadiran siswa diperbarui sebagai Izin/Sakit.",
      "success"
    );
  };

  const handleRejectAbsence = (attId: string) => {
    setAttendance(prev => prev.map(rec => {
      if (rec.id === attId) {
        return { ...rec, approvalStatus: "rejected" };
      }
      return rec;
    }));
    addToast(
      "❌ Pengajuan Ditolak",
      "Pernyataan izin/sakit siswa ditolak. Siswa akan tetap dianggap Alpa jika tidak hadir di kelas.",
      "warning"
    );
  };

  const submitNewDiscussion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;
    const newPost: DiscussionPost = {
      id: `disc-${Date.now()}`,
      user: {
        name: currentUser.name,
        role: currentUser.role,
        avatarUrl: currentUser.avatarUrl
      },
      title: newPostTitle ? newPostTitle : undefined,
      content: newPostText,
      createdAt: new Date().toISOString(),
      category: newPostCategory,
      likes: 0,
      replies: []
    };
    setDiscussions([newPost, ...discussions]);
    setNewPostText("");
    setNewPostTitle("");
    setPoints(p => p + 20);
  };

  const printRaport = () => {
    window.print();
  };

  // Helper toggle bookmarked
  const toggleFavoriteBook = (id: string) => {
    setBooks(
      books.map(b => (b.id === id ? { ...b, isFavorite: !b.isFavorite } : b))
    );
  };

  // Handler to give bonus XP to a student (Guru & Kepsek only)
  const handleGiveBonusXP = (studentId: string, amount: number, criterion: 'sholat' | 'akademis' | 'budi_pekerti', reason: string) => {
    setClassStudents(prev => prev.map(student => {
      if (student.id === studentId) {
        const updated = { ...student };
        if (criterion === 'sholat') {
          updated.prayerScore += amount;
          updated.prayersDone += 1;
        } else {
          updated.quizScore += amount;
          updated.quizzesDone += 1;
        }
        
        // Match with Ahmad Rayhan dynamic synchronization if it's him
        if (studentId === "siswa-1") {
          setPoints(p => p + amount);
        }
        return updated;
      }
      return student;
    }));
    
    const foundStudent = classStudents.find(s => s.id === studentId);
    const studentName = foundStudent ? foundStudent.name : "Siswa";
    const categoryName = criterion === 'sholat' ? "Ibadah Fardhu / Karakter" : criterion === 'akademis' ? "Aktivitas Belajar & Kuis" : "Adab, Sopan Santun / Berbudi";
    
    addToast(
      "🏆 Bonus XP Ditambahkan",
      `Berhasil menambahkan +${amount} XP ke ananda ${studentName} atas pencapaian [${categoryName}]. ${reason ? 'Catatan: "' + reason + '"' : ''}`,
      "success"
    );
  };

  // Login handlers
  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError("Silakan isi e-mail dan kata sandi Anda.");
      return;
    }
    setIsLoggingIn(true);
    setLoginError("");

    setTimeout(() => {
      const found = USER_PROFILES.find(u => u.email.toLowerCase() === loginEmail.toLowerCase().trim());
      if (found) {
        setCurrentUser(found);
        setCurrentRole(found.role);
        setBadges(found.badges || []);
        if (found.role === "orang_tua") {
          setActiveTab("orang_tua_dashboard");
        } else if (found.role === "kepala_sekolah") {
          setActiveTab("supervisi");
        } else {
          setActiveTab("beranda");
        }
        setIsLoggedIn(true);
        addToast(
          "🔓 Berhasil Masuk",
          `Selamat datang kembali, ${found.name}! Anda masuk sebagai ${found.role.replace('_', ' ').toUpperCase()}.`,
          "success"
        );
      } else {
        setLoginError("E-mail tidak terdaftar dalam database MIN 1 Banyuwangi.");
      }
      setIsLoggingIn(false);
    }, 1100);
  };

  const handleQuickLogin = (profile: UserProfile) => {
    setLoginEmail(profile.email);
    setLoginPassword("madrasah123");
    setIsLoggingIn(true);
    setLoginError("");

    setTimeout(() => {
      setCurrentUser(profile);
      setCurrentRole(profile.role);
      setBadges(profile.badges || []);
      if (profile.role === "orang_tua") {
        setActiveTab("orang_tua_dashboard");
      } else if (profile.role === "kepala_sekolah") {
        setActiveTab("supervisi");
      } else {
        setActiveTab("beranda");
      }
      setIsLoggedIn(true);
      setIsLoggingIn(false);
      addToast(
        "🔓 Berhasil Masuk",
        `Masuk cepat berhasil! Selamat datang, ${profile.name}.`,
        "success"
      );
    }, 850);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen relative flex items-center justify-center p-4 bg-slate-950 overflow-hidden font-sans">
        {/* Full-bleed background with absolute positioning */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[12000ms] scale-105 select-none pointer-events-none" 
          style={{ backgroundImage: `url('https://i.imghippo.com/files/DAqz9277r.png')` }}
        />
        {/* Overlay shade */}
        <div className="absolute inset-0 bg-slate-950/50 md:bg-slate-950/40 backdrop-blur-[2.5px]" />

        {/* Ambient background glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-emerald-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-600/10 rounded-full blur-3xl" />

        {/* Login container box */}
        <div className="relative w-full max-w-lg bg-slate-900/85 backdrop-blur-md rounded-3xl border border-slate-700/60 p-6 md:p-8 shadow-2xl flex flex-col gap-6 text-slate-100 z-10 my-4">
          
          {/* Header & Logo */}
          <div className="text-center space-y-2">
            <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg text-white mb-2 transform hover:rotate-6 transition-transform">
              <BookOpen className="w-8 h-8" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-black tracking-widest text-emerald-400 block">SISTEM INTEGRASI MADRASAH</span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-100 tracking-tight leading-tight mt-1">LMS MIN 1 Banyuwangi</h2>
              <p className="text-xs text-slate-400 mt-1">Portal Belajar Digital &amp; Supervisi Berbasis AI Asisten</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleManualLogin} className="space-y-4">
            {loginError && (
              <div className="p-3 bg-red-950/55 border border-red-850 text-red-300 rounded-xl text-xs flex items-center gap-2 animate-shake">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span className="font-semibold">{loginError}</span>
              </div>
            )}

            <div className="space-y-1.5 focus-within:text-emerald-400 transition-colors">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Alamat E-mail</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-550 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="email"
                  placeholder="Contoh: rayhan@min1banyuwangi.sch.id"
                  value={loginEmail}
                  onChange={(e) => {
                    setLoginEmail(e.target.value);
                    if (loginError) setLoginError("");
                  }}
                  disabled={isLoggingIn}
                  className="w-full bg-slate-950/60 border border-slate-700/75 hover:border-slate-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-400 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 transition-all font-semibold outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5 focus-within:text-emerald-400 transition-colors">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Kata Sandi</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-550 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan kata sandi madrasah"
                  value={loginPassword}
                  onChange={(e) => {
                    setLoginPassword(e.target.value);
                    if (loginError) setLoginError("");
                  }}
                  disabled={isLoggingIn}
                  className="w-full bg-slate-950/60 border border-slate-700/75 hover:border-slate-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-400 rounded-xl pl-10 pr-10 py-2.5 text-xs text-slate-200 placeholder-slate-500 transition-all font-semibold outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-350"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-555 hover:to-teal-555 text-white font-extrabold rounded-xl py-2.5 text-xs transition-all shadow-lg shadow-emerald-950/30 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
            >
              {isLoggingIn ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Memverifikasi Akun...</span>
                </>
              ) : (
                <span>Masuk Sekarang</span>
              )}
            </button>
          </form>

          {/* Quick Login Selection Panel */}
          <div className="space-y-3 pt-2 border-t border-slate-800">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase">AKSES CEPAT DEMO USER</span>
              <span className="text-[8px] font-bold text-amber-400 uppercase bg-amber-400/10 px-1.5 py-0.2 rounded">Instan Klik</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {USER_PROFILES.map((profile) => {
                const roleBadgeColors: { [key: string]: string } = {
                  "siswa": "text-yellow-400 bg-yellow-400/10",
                  "guru": "text-emerald-400 bg-emerald-400/10",
                  "orang_tua": "text-blue-400 bg-blue-400/10",
                  "kepala_sekolah": "text-purple-400 bg-purple-400/10"
                };

                return (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => handleQuickLogin(profile)}
                    disabled={isLoggingIn}
                    className="flex flex-col text-left p-2.5 bg-slate-950/40 hover:bg-slate-950/80 rounded-xl border border-slate-800 hover:border-emerald-600/65 transition-all text-xs group"
                  >
                    <div className="flex items-center gap-2">
                      <img 
                        src={profile.avatarUrl} 
                        alt={profile.name} 
                        referrerPolicy="no-referrer"
                        className="w-6 h-6 rounded-full object-cover shrink-0 border border-slate-800 group-hover:border-emerald-500/50"
                      />
                      <span className={`text-[8px] font-bold uppercase rounded px-1 ${roleBadgeColors[profile.role] || "bg-slate-800 text-slate-400"}`}>
                        {profile.role === "orang_tua" ? "Wali" : profile.role === "kepala_sekolah" ? "Kepsek" : profile.role}
                      </span>
                    </div>
                    <span className="font-extrabold text-slate-200 mt-1.5 group-hover:text-emerald-300 transition-colors line-clamp-1">{profile.name.split(',')[0]}</span>
                    <span className="text-[9px] text-slate-500 truncate mt-0.5">{profile.email.split('@')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* School Footer info */}
          <div className="space-y-1.5 text-center mt-2">
            <p className="text-[10px] text-slate-500 leading-tight">
              Layanan Digital Terpadu Kantor Wilayah Kementerian Agama Banyuwangi.<br />
              Waktu Server: <strong className="text-slate-400 font-mono">{currentTime.toLocaleTimeString("id", {hour: "2-digit", minute:"2-digit"})} WIB</strong>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-emerald-250 selection:text-emerald-900 leading-relaxed">
      
      {/* 1. Header & Role Selector */}
      <header className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white text-emerald-800 p-2 rounded-xl shadow-inner font-bold flex items-center justify-center transform hover:rotate-6 transition-transform">
              <span className="text-xl">MIN1</span>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-extrabold tracking-tight">LMS MIN 1 Banyuwangi</h1>
              <p className="text-xs text-emerald-100 font-medium">Digital Madrasah Learning Ecosystem & AI Assistant</p>
            </div>
          </div>

          {/* Quick Stats Panel for active pupil */}
          {currentRole === "siswa" && (
            <div className="bg-emerald-900/60 border border-emerald-500/40 px-3 py-1.5 rounded-xl flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <p className="text-emerald-200">Level:</p>
                <div className="bg-amber-500 text-slate-950 font-bold px-1.5 py-0.2 rounded-md">{level}</div>
              </div>
              <div className="flex items-center gap-1">
                <p className="text-emerald-200">Point:</p>
                <span className="text-amber-300 font-extrabold">{points} XP🏆</span>
              </div>
              <div className="flex items-center gap-1">
                <p className="text-emerald-200">Medali:</p>
                <span className="text-white font-bold">{badges.length}</span>
              </div>
            </div>
          )}

          {/* Elegant Profile Dropdown Menu */}
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 bg-emerald-900/40 hover:bg-emerald-900/75 border border-white/15 rounded-full transition-all focus:outline-none"
            >
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                referrerPolicy="no-referrer"
                className="w-7 h-7 rounded-full object-cover border border-emerald-400"
              />
              <div className="hidden sm:block text-left">
                <p className="text-[11px] font-black leading-tight text-white line-clamp-1">{currentUser.name.split(',')[0]}</p>
                <p className="text-[9px] font-bold text-amber-300 leading-tight uppercase tracking-wider">
                  {currentUser.role === "kepala_sekolah" ? "Kepala Madrasah" : currentUser.role === "orang_tua" ? "Wali Murid" : currentUser.role.toUpperCase()}
                </p>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 text-emerald-250 transition-transform ${profileDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {profileDropdownOpen && (
              <>
                {/* Click outside backdrop */}
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setProfileDropdownOpen(false)}
                />
                
                {/* Dropdown panel */}
                <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-xl z-50 p-4 space-y-4 text-slate-200">
                  {/* Active user details */}
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
                    <img
                      src={currentUser.avatarUrl}
                      alt={currentUser.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500"
                    />
                    <div className="min-w-0">
                      <p className="font-extrabold text-sm text-white truncate leading-snug">{currentUser.name}</p>
                      <p className="text-[10px] text-slate-400 truncate mt-0.5">{currentUser.email}</p>
                      <span className="inline-block px-2 py-0.5 mt-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[9px] font-black uppercase rounded">
                        {currentUser.role === "kepala_sekolah" ? "Kepala Madrasah" : currentUser.role === "orang_tua" ? "Wali Murid" : currentUser.role}
                      </span>
                    </div>
                  </div>

                  {/* Student performance stats shortcut in dropdown */}
                  {currentRole === "siswa" && (
                    <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800 text-xs space-y-1">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Statistik Siswa</p>
                      <div className="flex justify-between items-center py-1 border-b border-slate-900/60">
                        <span className="text-slate-400">Tingkat / Level:</span>
                        <span className="bg-amber-400 text-slate-950 font-black px-1.5 py-0.5 rounded text-[10px]">Level {level}</span>
                      </div>
                      <div className="flex justify-between items-center py-1 max-w-full">
                        <span className="text-slate-400">Total XP:</span>
                        <span className="text-amber-300 font-extrabold">{points} XP</span>
                      </div>
                    </div>
                  )}

                  {/* Active login details */}
                  <div className="p-2.5 bg-emerald-950/20 border border-emerald-500/15 rounded-xl text-[10px] space-y-1 text-slate-400">
                    <p className="font-bold text-slate-350">Status Autentikasi:</p>
                    <p className="flex justify-between">
                      <span>Status:</span>
                      <strong className="text-emerald-400">● Aktif</strong>
                    </p>
                    <p className="flex justify-between">
                      <span>Metode masuk:</span>
                      <span>Portal Madrasah</span>
                    </p>
                  </div>

                  {/* Logout Action */}
                  <button
                    onClick={() => {
                      setIsLoggedIn(false);
                      setProfileDropdownOpen(false);
                      addToast("👋 Keluar Sistem", `Sesi ${currentUser.name} telah diakhiri secara aman.`, 'info');
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2 text-xs font-bold text-red-400 hover:text-red-350 bg-red-500/10 border border-red-500/20 hover:border-red-500/40 rounded-xl transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Keluar dari Akun</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* User Identity Banner */}
        <div className="bg-emerald-950/75 py-2 px-4 text-xs font-medium text-emerald-110 flex justify-between items-center max-w-7xl mx-auto w-full border-t border-emerald-900/35">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></span>
            <span className="text-emerald-100">Sedang login sebagai:</span>
            <span className="text-amber-300 font-extrabold">{currentUser.name}</span>
            <span className="bg-emerald-800 text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
              {currentUser.role === "kepala_sekolah" ? "Supervisior/Kepsek" : currentUser.role}
            </span>
            {currentUser.className && <span className="text-slate-300">({currentUser.className})</span>}
          </div>
          <div className="flex items-center gap-3 text-emerald-250">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {currentTime.toLocaleTimeString("id", {hour: "2-digit", minute:"2-digit", second:"2-digit"})} WIB</span>
            <span className="hidden md:inline border-l border-emerald-800 pl-3">Sabtu, 20 Juni 2026</span>
            <button 
              onClick={() => {
                setIsLoggedIn(false);
                addToast("👋 Keluar Sistem", `Sesi ${currentUser.name} telah diakhiri secara aman.`, 'info');
              }}
              className="flex items-center gap-1 text-red-300 hover:text-red-100 font-bold transition ml-1 md:ml-3 border-l border-emerald-800/60 pl-2 md:pl-3"
              title="Keluar dari Sistem LMS"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-xs">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. Main Workspace */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 flex flex-col lg:flex-row gap-6">
        
        {/* Sidebar Navigation */}
        <nav className="w-full lg:w-64 flex flex-row lg:flex-col gap-1 gap-y-1.5 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 shrink-0 select-none">
          <div className="hidden lg:block pb-2 mb-3 border-b border-slate-200">
            <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">MENU NAVIGASI MASB</p>
          </div>
          {[
            { id: "beranda", label: "Beranda", icon: Calendar, minRole: null },
            { id: "materi", label: "Materi Belajar", icon: BookOpen, minRole: null },
            { id: "tugas_kuis", label: "Tugas & Kuis", icon: ClipboardList, minRole: null },
            { id: "presensi", label: "Presensi Digital", icon: MapPin, minRole: null },
            { id: "raport", label: "E-Raport", icon: FileText, minRole: null },
            { id: "perpustakaan", label: "Perpustakaan & Video", icon: Search, minRole: null },
            { id: "ai_assistant", label: "AI Madrasah Assistant", icon: Sparkles, minRole: null },
            { id: "orang_tua_dashboard", label: "Dashboard Wali", icon: HeartHandshake, minRole: "orang_tua" },
            { id: "supervisi", label: "Supervisi & Jurnal", icon: ShieldCheck, minRole: "guru" },
            { id: "leaderboard", label: "Leaderboard Kelas", icon: Award, minRole: "guru" }
          ].map((tab) => {
            // Role enforcement or visualization logic
            if (tab.minRole === "orang_tua" && currentRole !== "orang_tua") return null;
            if (tab.minRole === "guru" && currentRole !== "guru" && currentRole !== "kepala_sekolah") return null;

            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setActiveQuiz(null); // Reset quiz view
                }}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap lg:whitespace-normal ${
                  isActive
                    ? "bg-emerald-700 text-white shadow-md shadow-emerald-700/20 translate-x-1"
                    : "text-slate-600 hover:bg-slate-200/60 hover:text-slate-900"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-amber-300" : "text-slate-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Dynamic Canvas Workspace content */}
        <main className="flex-1 bg-white border border-slate-200/80 rounded-2xl shadow-sm p-5 md:p-6 min-h-[550px] flex flex-col justify-between">
          
          <div>
            {/* ====== TAB 1: BERANDA (DASHBOARD UTAMA) ====== */}
            {activeTab === "beranda" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-r-xl">
                  <h3 className="text-xl font-bold text-emerald-900">
                    Selamat {currentTime.getHours() < 12 ? "Pagi" : currentTime.getHours() < 15 ? "Siang" : currentTime.getHours() < 18 ? "Sore" : "Malam"}, {currentUser.name}!
                  </h3>
                  <p className="text-sm text-emerald-800 mt-1">
                    {currentRole === "siswa" 
                      ? "Mari terus semangat belajar, raih poin kebaikan, dan hafalkan Al-Qur'an agar menjadi siswa mandiri berprestasi!" 
                      : currentRole === "guru" 
                      ? "Ustadz, selamat mendidik calon pemimpin bangsa. Berikut merupakan rangkuman aktivitas madrasah hari ini."
                      : "Pantau tumbuh kembang dan presensi ananda dengan mudah melalui platform integrasi madrasah."}
                  </p>
                </div>

                {/* Waktu Sholat & Disiplin Ibadah Widget */}
                {sholatData && (
                  <div className="border border-emerald-100 rounded-2xl bg-gradient-to-br from-emerald-50/60 via-teal-50/20 to-white p-5 shadow-sm space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-emerald-100">
                      <div className="flex items-center gap-2">
                        <div className="bg-emerald-600 text-white p-1.5 rounded-lg flex items-center justify-center">
                          <Clock className="w-5 h-5 animate-pulse" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-emerald-950 text-base flex items-center gap-1.5 leading-none">
                            Waktu Sholat Banyuwangi & Pembiasaan Karakter
                          </h4>
                          <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1 mt-1">
                            <span>📍 {sholatData.location}</span>
                            <span className="text-emerald-300">•</span>
                            <span>🕒 {sholatData.timezone}</span>
                          </p>
                        </div>
                      </div>
                      <div className="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1.5 self-start md:self-auto">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping shrink-0"></span>
                        {getNextPrayer() ? (
                          <div className="truncate">
                            Berikutnya: <span className="text-emerald-950 font-black uppercase">{(getNextPrayer() as any).name}</span> ({(getNextPrayer() as any).time}) dalam <span className="font-mono text-[11px] font-black">{getCountdown(getNextPrayer())}</span>
                          </div>
                        ) : (
                          "Memuat..."
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                      {/* Left: Prayer times card list */}
                      <div className="lg:col-span-7 space-y-3">
                        <div className="grid grid-cols-5 gap-2">
                          {Object.entries(sholatData.schedule).map(([name, time]: [any, any]) => {
                            const nextPrayer = getNextPrayer();
                            const isNext = nextPrayer && (nextPrayer as any).name === name;
                            return (
                              <div
                                key={name}
                                className={`text-center py-3 px-1 rounded-xl transition-all border ${
                                  isNext
                                    ? "bg-gradient-to-b from-amber-400 to-amber-500 border-amber-500 shadow-md shadow-amber-300/20 transform scale-105"
                                    : "bg-white border-slate-100 hover:border-emerald-200"
                                }`}
                              >
                                <p className={`text-[10px] uppercase font-extrabold tracking-wider ${isNext ? "text-amber-950" : "text-slate-400"}`}>
                                  {name}
                                </p>
                                <p className={`text-sm md:text-base font-black mt-1 ${isNext ? "text-amber-950" : "text-slate-800 font-mono"}`}>
                                  {time}
                                </p>
                                {isNext && (
                                  <span className="inline-block mt-1.5 text-[9px] bg-amber-950/15 text-amber-950 px-1 py-0.5 rounded font-bold uppercase tracking-wider animate-pulse leading-none">
                                    Aktif
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* Motivation Alert */}
                        <div className="bg-emerald-950/5 text-emerald-900 border border-emerald-900/10 p-3 rounded-xl flex items-start gap-2.5 text-xs">
                          <Sparkles className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                          <div>
                            <p className="font-bold">Pesan Pembiasaan & Motivasi Karakter:</p>
                            <p className="text-slate-600 mt-0.5 leading-relaxed font-medium">
                              "{sholatData.motivation[Math.floor((currentTime.getDate() + currentTime.getMonth()) % sholatData.motivation.length)]}"
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Right: Role-specific action panel */}
                      <div className="lg:col-span-5 bg-white border border-emerald-100/60 rounded-xl p-3.5 flex flex-col justify-between">
                        {currentRole === "siswa" ? (
                          <div className="space-y-2">
                            <div className="flex justify-between items-center pb-1.5 border-b border-slate-100">
                              <h5 className="text-xs font-extrabold text-slate-800 uppercase flex items-center gap-1">
                                <span className="bg-amber-100 text-amber-800 p-0.5 rounded text-[10px]">🕌</span> Buku Amalku Hari Ini
                              </h5>
                              <span className="text-[10px] text-amber-700 font-bold bg-amber-50 px-1.5 py-0.5 rounded">
                                +15 XP / Sholat
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-500 leading-normal font-medium">
                              Mari disiplin ibadah fardhu! Centang sholat fardhu yang sudah selesai kamu laksanakan hari ini secara mandiri dan jujur.
                            </p>
                            <div className="grid grid-cols-2 gap-2 pt-1 font-bold">
                              {Object.keys(sholatData.schedule).map((pName) => {
                                const isChecked = prayerLog[pName];
                                return (
                                  <button
                                    key={pName}
                                    onClick={() => handleTogglePrayer(pName)}
                                    className={`flex items-center justify-between p-2 rounded-lg text-xs font-bold transition-all border ${
                                      isChecked
                                        ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                                    }`}
                                  >
                                    <span>{pName}</span>
                                    <div className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${isChecked ? "bg-white border-white text-emerald-600" : "bg-white border-slate-300"}`}>
                                      {isChecked && <Check className="w-3 h-3 stroke-[3.5]" />}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                            {Object.values(prayerLog).filter(Boolean).length === 5 && (
                              <div className="bg-amber-100 text-amber-900 border border-amber-200 p-1.5 rounded-lg text-[10px] font-bold text-center animate-bounce flex items-center justify-center gap-1 mt-1">
                                🏆 MasyaAllah! Kamu berhak atas lencana Santri Disiplin!
                              </div>
                            )}
                          </div>
                        ) : currentRole === "orang_tua" ? (
                          <div className="space-y-2 text-xs">
                            <div className="flex justify-between items-center pb-1.5 border-b border-slate-100">
                              <h5 className="font-extrabold text-slate-800 uppercase flex items-center gap-1">
                                <span className="bg-rose-100 text-rose-800 p-0.5 rounded text-[10px]">🏡</span> Bimbingan Salat Ananda
                              </h5>
                              <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded font-extrabold">Wali Santri</span>
                            </div>
                            <p className="text-slate-600 leading-normal text-[11px] font-medium">
                              Bimbing terus kedisiplinan sholat ananda <strong className="text-slate-800 font-bold">Ahmad Rayhan</strong> demi merajut akhlak mulia.
                            </p>
                            <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-150 space-y-1.5">
                              <p className="font-bold text-[10px] text-slate-400 uppercase tracking-wider">Status Sholat Ananda Hari Ini:</p>
                              <div className="flex flex-wrap gap-1.5 text-[10px]">
                                {Object.entries(prayerLog).map(([name, active]) => (
                                  <span key={name} className={`px-2 py-0.5 rounded-full font-bold flex items-center gap-0.5 ${
                                    active 
                                      ? "bg-emerald-100 text-emerald-800 border border-emerald-200" 
                                      : "bg-slate-100 text-slate-400 border border-slate-200"
                                  }`}>
                                    {active ? "✓" : "✗"} {name}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <button 
                              onClick={() => addToast(
                                "✍️ Jurnal Disetujui Wali Santri!",
                                "Buku Pembiasaan Amalliyah & Shalat Ananda berhasil ditandatangani digital oleh Wali Santri. Data tersimpan di server madrasah.",
                                "success"
                              )}
                              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg py-1.5 font-bold text-xs mt-1 transition-colors"
                            >
                              Tanda Tangani Jurnal Hari Ini
                            </button>
                          </div>
                        ) : (
                          // Guru & Kepala Sekolah
                          <div className="space-y-2 text-xs flex flex-col justify-between h-full">
                            <div>
                              <div className="flex justify-between items-center pb-1.5 border-b border-slate-100">
                                <h5 className="font-extrabold text-slate-800 uppercase flex items-center gap-1">
                                  <span className="bg-teal-100 text-teal-800 p-0.5 rounded text-[10px]">📊</span> Jurnal Karakter Kelas 6-A
                                </h5>
                                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded font-extrabold">GURU</span>
                              </div>
                              <p className="text-slate-600 leading-normal text-[11px] mt-1.5 font-medium">
                                Pembiasaan ibadah fardhu berjamaah merupakan komitmen luhur MIN 1 Banyuwangi:
                              </p>
                              <div className="grid grid-cols-2 gap-2 mt-2">
                                <div className="bg-emerald-50 p-2 rounded-lg border border-emerald-100 text-center">
                                  <p className="text-emerald-800 font-black text-sm">96.3%</p>
                                  <p className="text-[9px] text-emerald-600 font-medium">Shalat Dzuhur</p>
                                </div>
                                <div className="bg-teal-50 p-2 rounded-lg border border-teal-100 text-center">
                                  <p className="text-teal-800 font-black text-sm">91.8%</p>
                                  <p className="text-[9px] text-teal-600 font-medium font-bold">Shalat Ashar</p>
                                </div>
                              </div>
                            </div>
                            <button 
                              onClick={() => addToast(
                                "📣 Broadcast WhatsApp Terkirim!",
                                "WhatsApp broadcast pengingat Sholat Fardhu tepat waktu telah berhasil disebarkan ke No HP Wali Santri Kelas 6-A secara otomatis.",
                                "info"
                              )}
                              className="w-full mt-2 bg-emerald-800 hover:bg-emerald-950 text-white rounded-lg py-1.5 font-bold text-xs transition-colors"
                            >
                              Kirim Broadcast Pengingat Sholat
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Dashboard Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl shadow-sm flex items-center gap-3">
                    <div className="p-3 bg-emerald-100 text-emerald-700 rounded-lg">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Kehadiran Anda</p>
                      <p className="text-lg font-bold text-slate-800">100% Hadir</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl shadow-sm flex items-center gap-3">
                    <div className="p-3 bg-amber-100 text-amber-700 rounded-lg">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Jadwal Mapel</p>
                      <p className="text-lg font-bold text-slate-800">3 Kelas</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl shadow-sm flex items-center gap-3">
                    <div className="p-3 bg-blue-100 text-blue-700 rounded-lg">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Tugas Menanti</p>
                      <p className="text-lg font-bold text-slate-800">1 Tugas Baru</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl shadow-sm flex items-center gap-3">
                    <div className="p-3 bg-purple-100 text-purple-700 rounded-lg">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Kuis Selesai</p>
                      <p className="text-lg font-bold text-slate-800">{quizzes.length} Aktif</p>
                    </div>
                  </div>
                </div>

                {/* Sub layout: Jadwal & Pengumuman */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Jadwal Pelajaran Hari Ini */}
                  <div className="border border-slate-200 rounded-xl p-4 shadow-sm bg-white">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h4 className="font-bold flex items-center gap-2 text-slate-800">
                        <Calendar className="w-5 h-5 text-emerald-600" /> Jadwal Kegiatan Hari Ini
                      </h4>
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold uppercase">KELAS 6-A</span>
                    </div>

                    <div className="mt-3 space-y-3">
                      {(currentRole === "guru" ? TEACHER_SCHEDULE : STUDENT_SCHEDULE).map((item) => {
                        const isTeacherSchedule = currentRole === "guru" || currentRole === "kepala_sekolah";
                        const activeRem = getActiveReminderForStudent(item);
                        const hasSentRem = sentReminders.some(rem => rem.id === item.id);
                        const isHighlighted = isTeacherSchedule ? hasSentRem : !!activeRem;
                        
                        return (
                          <div 
                            key={item.id} 
                            className={`p-3 border-l-4 rounded transition-all duration-300 ${
                              isHighlighted 
                                ? "bg-amber-50/50 border-amber-500 shadow-sm shadow-amber-100 ring-1 ring-amber-100" 
                                : "bg-slate-50 border-slate-300 hover:bg-slate-100"
                            }`}
                          >
                            <div className="flex justify-between items-center text-xs">
                              <span className={`font-extrabold ${isHighlighted ? "text-amber-700" : "text-emerald-700"}`}>
                                {item.time}
                              </span>
                              <span className="text-slate-400 font-bold">{item.room || "Lab Komputer"}</span>
                            </div>
                            <p className="font-extrabold text-sm text-slate-800 mt-1">{item.subject}</p>
                            <p className="text-xs text-slate-500 font-medium">Pengajar: {item.teacher}</p>

                            {/* GURU / KEPALA_SEKOLAH: Manual push notification activation */}
                            {isTeacherSchedule && (
                              <div className="mt-2.5 pt-2 border-t border-slate-100/80 flex items-center justify-between gap-2">
                                <span className="text-[10px] font-extrabold text-slate-400 uppercase">
                                  Siswa: {item.class}
                                </span>
                                {hasSentRem ? (
                                  <div className="flex items-center gap-1 text-[10px] font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-250 px-2 py-0.5 rounded-lg">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                    Reminder Terkirim (H-5)
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => sendScheduleReminder(item.id, item.subject, item.class, item.time)}
                                    className="inline-flex items-center gap-1 text-[10px] font-black text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-300 hover:border-amber-400 px-2.5 py-1 rounded-lg transition duration-200 shadow-sm active:translate-y-0.5"
                                    title="Kirim pengingat push manual 5 menit sebelum kelas"
                                  >
                                    <Bell className="w-3.5 h-3.5 text-amber-600 animate-bounce" />
                                    Kirim Pengingat (5 Menit)
                                  </button>
                                )}
                              </div>
                            )}

                            {/* SISWA / ORANG_TUA: Notification Alert banner */}
                            {!isTeacherSchedule && (
                              <>
                                {activeRem ? (
                                  <div className="mt-2 p-2 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-250 rounded-xl flex items-center justify-between gap-1.5 animate-pulse">
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-xs">🔔</span>
                                      <div>
                                        <p className="text-[10px] font-extrabold text-amber-955 leading-none">
                                          KELAS DIMULAI 5 MENIT LAGI!
                                        </p>
                                        <span className="text-[8.5px] font-semibold text-amber-700 block mt-0.5">
                                          Pengingat Ustadz dirilis pukul {activeRem.sentAt}
                                        </span>
                                      </div>
                                    </div>
                                    <span className="text-[8px] bg-amber-600 text-white font-black px-1.5 py-0.5 rounded uppercase leading-none animate-pulse">
                                      Masuk
                                    </span>
                                  </div>
                                ) : (
                                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between">
                                    <span className="text-[9.5px] text-slate-400 font-bold uppercase">Reminder Pribadi</span>
                                    {personalReminders.includes(item.id) ? (
                                      <span className="inline-flex items-center gap-1 text-[9.5px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                                        ⏰ Aktif (H-5m)
                                      </span>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setPersonalReminders(prev => [...prev, item.id]);
                                          addToast(
                                            "⏰ Pengingat Pribadi Aktif",
                                            `Sistem akan memperingatkan Anda di perangkat 5 menit sebelum kelas "${item.subject}" dimulai!`,
                                            "success",
                                            "siswa"
                                          );
                                        }}
                                        className="inline-flex items-center gap-1 text-[9.5px] font-bold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded-md transition border border-transparent hover:border-slate-300"
                                      >
                                        Pasang Alarm
                                      </button>
                                    )}
                                  </div>
                                )}
                              </>
                            )}

                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Pengumuman Madrasah */}
                  <div className="border border-slate-200 rounded-xl p-4 shadow-sm bg-white">
                    <h4 className="font-bold flex items-center gap-2 text-slate-800 pb-3 border-b border-slate-100">
                      <Smartphone className="w-5 h-5 text-amber-500" /> Pengumuman Resmi Madrasah
                    </h4>
                    <div className="mt-3 space-y-3 max-h-[280px] overflow-y-auto pr-1">
                      {ANNOUNCEMENTS.map((ann) => (
                        <div key={ann.id} className="p-3 bg-slate-50 rounded-lg hover:border-emerald-300 border border-slate-100">
                          <div className="flex justify-between items-center">
                            <span className="px-2 py-0.5 bg-rose-100 text-rose-700 text-[10px] font-bold rounded">
                              {ann.category}
                            </span>
                            <span className="text-[10px] text-slate-400">{ann.date}</span>
                          </div>
                          <h5 className="font-bold text-sm text-slate-800 mt-1">{ann.title}</h5>
                          <p className="text-xs text-slate-600 mt-1 line-clamp-3">{ann.content}</p>
                          <div className="text-[10px] text-slate-400 mt-2 text-right">Oleh: {ann.author} ({ann.role})</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* ====== DYNAMIC INTERACTIVE ACADEMIC CALENDAR ====== */}
                <div id="academic-calendar-section" className="border border-slate-200 rounded-2xl p-5 shadow-sm bg-white space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-100">
                    <div>
                      <h4 className="font-extrabold text-slate-800 text-base md:text-lg flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-emerald-600 font-bold" />
                        Kalender Akademik MMIN 1
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 font-medium">
                        Pantau hari libur, jadwal ujian akhir, dan peringatan hari besar keagamaan MIN 1 Banyuwangi
                      </p>
                    </div>

                    {/* Filter Button for Teachers / Leaders to Add Calendar Items */}
                    {(currentRole === "guru" || currentRole === "kepala_sekolah" || currentRole === "admin") && (
                      <button
                        type="button"
                        onClick={() => setShowAddEventModal(true)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-3.5 py-1.5 rounded-xl shadow-sm transition duration-200 hover:scale-[1.02] active:translate-y-0.5 self-start sm:self-auto cursor-pointer"
                      >
                        <Plus className="w-4 h-4 cursor-pointer" />
                        Tambah Acara
                      </button>
                    )}
                  </div>

                  {/* Interactive Filters & Search Controls */}
                  <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
                    {/* Category Buttons Tabs */}
                    <div className="flex flex-wrap gap-1.5">
                      {["Semua", "Hari Libur", "Jadwal Ujian", "Peringatan Hari Besar", "Kegiatan Madrasah"].map((cat) => {
                        const isSelected = selectedCalendarCategory === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setSelectedCalendarCategory(cat)}
                            className={`text-[11px] px-3 py-1.5 font-bold rounded-lg transition duration-200 ${
                              isSelected
                                ? "bg-emerald-650 text-white shadow-sm"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>

                    {/* Right-aligned Month filter & Search input */}
                    <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                      <div className="flex items-center gap-1.5 bg-slate-100 px-2.5 py-1.5 rounded-lg border border-slate-200 shrink-0">
                        <span className="text-[10px] font-extrabold text-slate-500 uppercase">Bulan:</span>
                        <select
                          value={selectedCalendarMonth}
                          onChange={(e) => setSelectedCalendarMonth(e.target.value)}
                          className="bg-transparent text-[11px] font-bold text-slate-800 focus:outline-none cursor-pointer"
                        >
                          <option value="Semua">Semua Bulan</option>
                          <option value="Juni">Juni</option>
                          <option value="Juli">Juli</option>
                          <option value="Agustus">Agustus</option>
                          <option value="September">September</option>
                          <option value="Oktober">Oktober</option>
                          <option value="November">November</option>
                          <option value="Desember">Desember</option>
                        </select>
                      </div>

                      <div className="relative w-full sm:w-48 lg:w-56">
                        <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Cari acara..."
                          value={calendarSearchQuery}
                          onChange={(e) => setCalendarSearchQuery(e.target.value)}
                          className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white text-slate-750"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Table view */}
                  <div className="overflow-x-auto border border-slate-150 rounded-xl">
                    <table className="w-full text-left border-collapse table-auto">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-150 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
                          <th className="p-3">Tanggal / Waktu</th>
                          <th className="p-3">Kategori</th>
                          <th className="p-3">Nama Kegiatan & Deskripsi</th>
                          <th className="p-3 hidden md:table-cell">Keagamaan Hijriah</th>
                          <th className="p-3 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(() => {
                          const getIndonesianMonthName = (dateStr: string) => {
                            const parts = dateStr.split("-");
                            if (parts.length < 2) return "";
                            const monthNum = parseInt(parts[1], 10);
                            const indonesianMonths = [
                              "", "Januari", "Februari", "Maret", "April", "Mei", "Juni",
                              "Juli", "Agustus", "September", "Oktober", "November", "Desember"
                            ];
                            return indonesianMonths[monthNum] || "";
                          };

                          const formatCalendarDate = (startDate: string, endDate?: string) => {
                            const formatSingle = (dateStr: string) => {
                              const parts = dateStr.split("-");
                              if (parts.length < 3) return dateStr;
                              const day = parseInt(parts[2], 10);
                              const month = getIndonesianMonthName(dateStr);
                              const year = parts[0];
                              return `${day} ${month} ${year}`;
                            };

                            if (!endDate) {
                              return formatSingle(startDate);
                            }

                            const startSplit = startDate.split("-");
                            const endSplit = endDate.split("-");
                            if (startSplit[0] === endSplit[0] && startSplit[1] === endSplit[1]) {
                              const sDay = parseInt(startSplit[2], 10);
                              const eDay = parseInt(endSplit[2], 10);
                              const month = getIndonesianMonthName(startDate);
                              const year = startSplit[0];
                              return `${sDay} s.d. ${eDay} ${month} ${year}`;
                            }

                            return `${formatSingle(startDate)} s.d. ${formatSingle(endDate)}`;
                          };

                          const filteredEvents = calendarEvents.filter(ev => {
                            if (selectedCalendarCategory !== "Semua") {
                              if (selectedCalendarCategory === "Hari Libur" && ev.category !== "libur") return false;
                              if (selectedCalendarCategory === "Jadwal Ujian" && ev.category !== "ujian") return false;
                              if (selectedCalendarCategory === "Peringatan Hari Besar" && ev.category !== "keagamaan") return false;
                              if (selectedCalendarCategory === "Kegiatan Madrasah" && ev.category !== "kegiatan") return false;
                            }

                            if (selectedCalendarMonth !== "Semua") {
                              const startMonth = getIndonesianMonthName(ev.startDate);
                              const endMonth = ev.endDate ? getIndonesianMonthName(ev.endDate) : "";
                              if (startMonth !== selectedCalendarMonth && endMonth !== selectedCalendarMonth) {
                                return false;
                              }
                            }

                            if (calendarSearchQuery.trim()) {
                              const q = calendarSearchQuery.toLowerCase();
                              const titleMatch = ev.title.toLowerCase().includes(q);
                              const descMatch = ev.description.toLowerCase().includes(q);
                              const hijriMatch = ev.hijriDate ? ev.hijriDate.toLowerCase().includes(q) : false;
                              if (!titleMatch && !descMatch && !hijriMatch) {
                                return false;
                              }
                            }

                            return true;
                          });

                          if (filteredEvents.length === 0) {
                            return (
                              <tr>
                                <td colSpan={5} className="p-8 text-center text-slate-400">
                                  <div className="flex flex-col items-center justify-center gap-1.5">
                                    <span className="text-xl">📋</span>
                                    <p className="text-[11px] font-bold">Tidak ada kegiatan akademik yang cocok dengan filter aktif.</p>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSelectedCalendarCategory("Semua");
                                        setSelectedCalendarMonth("Semua");
                                        setCalendarSearchQuery("");
                                      }}
                                      className="text-[10px] text-emerald-600 font-bold hover:underline mt-1"
                                    >
                                      Reset Filter & Pencarian
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          }

                          return filteredEvents.map((ev) => {
                            const isSaved = savedCalendarReminders.includes(ev.id);
                            let categoryBadgeClass = "bg-slate-50 text-slate-700 border-slate-200";
                            let categoryLabel = ev.category;
                            
                            if (ev.category === "libur") {
                              categoryBadgeClass = "bg-rose-50 text-rose-700 border-rose-100";
                              categoryLabel = "Hari Libur";
                            } else if (ev.category === "ujian") {
                              categoryBadgeClass = "bg-indigo-50 text-indigo-700 border-indigo-100";
                              categoryLabel = "Jadwal Ujian";
                            } else if (ev.category === "keagamaan") {
                              categoryBadgeClass = "bg-emerald-50 text-emerald-700 border-emerald-100";
                              categoryLabel = "Peringatan Hari Besar";
                            } else if (ev.category === "kegiatan") {
                              categoryBadgeClass = "bg-amber-50 text-amber-700 border-amber-100";
                              categoryLabel = "Kegiatan Madrasah";
                            }

                            return (
                              <tr 
                                key={ev.id} 
                                className="border-b last:border-b-0 border-slate-100 hover:bg-slate-50/40 transition-colors text-xs text-slate-700"
                              >
                                <td className="p-3 font-semibold text-slate-800 whitespace-nowrap min-w-[130px]">
                                  <div className="flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                                    <span>{formatCalendarDate(ev.startDate, ev.endDate)}</span>
                                  </div>
                                </td>
                                <td className="p-3 whitespace-nowrap">
                                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold border ${categoryBadgeClass}`}>
                                    {categoryLabel}
                                  </span>
                                </td>
                                <td className="p-3 min-w-[220px]">
                                  <p className="font-bold text-slate-900 leading-tight">{ev.title}</p>
                                  <p className="text-slate-500 text-[10.5px] mt-0.5 line-clamp-1 leading-normal">
                                    {ev.description}
                                  </p>
                                </td>
                                <td className="p-3 hidden md:table-cell text-slate-500 font-semibold whitespace-nowrap">
                                  {ev.hijriDate ? (
                                    <span className="bg-emerald-50 text-emerald-800 text-[9px] px-1.5 py-0.5 rounded font-bold">
                                      🕌 {ev.hijriDate}
                                    </span>
                                  ) : (
                                    <span className="text-slate-300">-</span>
                                  )}
                                </td>
                                <td className="p-3 text-right whitespace-nowrap">
                                  <div className="flex items-center justify-end gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => setSelectedCalendarEventDetail(ev)}
                                      className="p-1 px-2.5 text-[10px] font-bold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
                                    >
                                      Detail
                                    </button>
                                    
                                    {ev.category === "ujian" && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (isSaved) {
                                            setSavedCalendarReminders(prev => prev.filter(id => id !== ev.id));
                                            addToast(
                                              "🔕 Pengingat Dinonaktifkan",
                                              `Anda tidak lagi mendapat alarm untuk ujian "${ev.title}".`,
                                              "warning"
                                            );
                                          } else {
                                            setSavedCalendarReminders(prev => [...prev, ev.id]);
                                            addToast(
                                              "⏰ Alarm Ujian Aktif",
                                              `Sistem akan secara otomatis mengirimkan alarm push 5 menit sebelum aktivitas "${ev.title}" diselenggarakan!`,
                                              "success"
                                            );
                                          }
                                        }}
                                        className={`p-1 px-2 text-[10px] font-extrabold rounded-lg border transition flex items-center gap-1 ${
                                          isSaved
                                            ? "bg-amber-100 text-amber-800 border-amber-200 font-extrabold"
                                            : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                                        }`}
                                      >
                                        <Bell className={`w-3 h-3 ${isSaved ? "text-amber-700 fill-amber-500" : "text-slate-400"}`} />
                                        <span>{isSaved ? "Aktif" : "Alarm"}</span>
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            );
                          });
                        })()}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Gamification Badge Showcase */}

                {currentRole === "siswa" && (
                  <div className="border border-amber-200 rounded-xl p-4 bg-amber-50/50 shadow-sm">
                    <h4 className="font-bold flex items-center gap-2 text-amber-900 pb-2 border-b border-amber-200">
                      <Award className="w-5 h-5 text-amber-500 animate-bounce" /> Lencana Kebaikan & Prestasi Ananda
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                      {badges.map((b) => (
                        <div key={b.id} className="bg-white border border-amber-200 rounded-xl p-3 flex items-start gap-2.5 shadow-sm">
                          <div className={`p-2 rounded-lg text-white ${b.color}`}>
                            <Award className="w-5 h-5" />
                          </div>
                          <div>
                            <h5 className="font-bold text-xs text-slate-850">{b.title}</h5>
                            <p className="text-[10px] text-slate-500 leading-tight mt-0.5">{b.description}</p>
                            <span className="text-[9px] text-amber-700 font-medium block mt-1">Diberikan: {b.achievedAt}</span>
                          </div>
                        </div>
                      ))}
                      <div className="bg-dashed border-2 border-slate-200 rounded-xl p-3 flex flex-col justify-center items-center text-center">
                        <p className="text-[10px] font-bold text-slate-400">Selesaikan kuis 100% untuk lencana berikutnya!</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ====== TAB 2: MATERI PEMBELAJARAN ====== */}
            {activeTab === "materi" && (() => {
              // Calculate stats
              const totalMats = subjects.reduce(
                (acc, s) => acc + s.chapters.reduce((chAcc, c) => chAcc + c.materials.length, 0),
                0
              );
              const completedMatsCount = completedMaterials.length;
              const progressPercentage = totalMats > 0 ? Math.round((completedMatsCount / totalMats) * 100) : 0;
              const totalXPEarned = completedMatsCount * 15;

              // Filter logic
              const filteredSubjs = subjects.map(subj => {
                // Category Filter
                if (materiFilter !== "Semua" && !subj.name.toLowerCase().includes(materiFilter.toLowerCase())) {
                  return null;
                }
                
                const filteredChaps = subj.chapters.map(ch => {
                  const filteredMats = ch.materials.filter(mat => {
                    const query = materiSearch.toLowerCase();
                    return mat.title.toLowerCase().includes(query) || 
                           (mat.description && mat.description.toLowerCase().includes(query)) ||
                           mat.type.toLowerCase().includes(query);
                  });
                  
                  if (filteredMats.length === 0) return null;
                  return { ...ch, materials: filteredMats };
                }).filter(Boolean) as Chapter[];

                if (filteredChaps.length === 0) return null;
                return { ...subj, chapters: filteredChaps };
              }).filter(Boolean) as Subject[];

              return (
                <div className="space-y-6 animate-fadeIn">
                  {/* Title Header */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h2 className="text-2xl font-black text-slate-850">Buku & Modul Ajar Kurikulum Merdeka</h2>
                      <p className="text-sm text-slate-500">Materi sistematis IPAS, Akidah Akhlak, dan Fiqih MIN 1 Banyuwangi.</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="bg-emerald-100 text-emerald-850 text-xs px-3 py-1 rounded-full font-bold">MIN 1 Banyuwangi Terpadu</span>
                    </div>
                  </div>

                  {/* Content Uploader and Add Subject Menu Panel */}
                  <ContentUploader
                    type="materi"
                    currentUser={currentUser}
                    subjects={subjects}
                    setSubjects={setSubjects}
                    assignments={assignments}
                    setAssignments={setAssignments}
                    quizzes={quizzes}
                    setQuizzes={setQuizzes}
                    books={books}
                    setBooks={setBooks}
                    videos={videos}
                    setVideos={setVideos}
                    addToast={addToast}
                  />

                  {/* Interactive Stats Dashboard Layer */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gradient-to-br from-emerald-900 to-teal-950 p-4 rounded-xl text-white shadow-md border border-emerald-800/60 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[10px] font-extrabold uppercase tracking-widest opacity-80">Rasio Ketuntasan Belajar</span>
                          <span className="text-xs bg-emerald-600/35 text-emerald-300 font-black px-2 py-0.5 rounded-full">{progressPercentage}%</span>
                        </div>
                        <h3 className="text-2xl font-black">{completedMatsCount} <span className="text-sm font-normal opacity-75">dari {totalMats} Selesai</span></h3>
                      </div>
                      <div className="mt-3">
                        {/* Progress Bar */}
                        <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-emerald-400 transition-all duration-500" 
                            style={{ width: `${progressPercentage}%` }}
                          />
                        </div>
                        <p className="text-[10px] opacity-80 mt-1.5 font-bold leading-tight">
                          {progressPercentage === 100 
                            ? "🎉 Alhamdulillah! Semua materi telah kamu ketuntasi!" 
                            : `Kurang ${totalMats - completedMatsCount} materi lagi untuk ketuntasan 100%. Tetap berkobar!`
                          }
                        </p>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-center gap-3.5">
                      <div className="p-3 rounded-xl bg-amber-50 text-amber-500 border border-amber-100 shrink-0">
                        <Award className="w-6 h-6 animate-pulse" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Bonus Eksplorasi Materi</span>
                        <h4 className="text-xl font-extrabold text-slate-800">+{totalXPEarned} XP</h4>
                        <p className="text-[10px] text-slate-500 leading-tight mt-0.5">Mendapatkan +15 XP dari setiap materi resmi yang sukses dibaca mandiri.</p>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-center gap-3.5">
                      <div className="p-3 rounded-xl bg-purple-50 text-purple-600 border border-purple-100 shrink-0">
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Kategori Pelajaran</span>
                        <h4 className="text-xl font-extrabold text-slate-800">3 Klasifikasi Utama</h4>
                        <p className="text-[10px] text-slate-500 leading-tight mt-0.5">IPAS (Sains), Akidah Akhlak (Moral Agama), dan Fiqih (Hukum Amaliah).</p>
                      </div>
                    </div>
                  </div>

                  {/* Filter & Live Search Toolbar */}
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl flex flex-col sm:flex-row gap-3 justify-between items-center shadow-inner">
                    {/* Category capsule buttons */}
                    <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto shrink-0 pb-1 sm:pb-0">
                      {["Semua", "IPAS", "Akidah Akhlak", "Fiqih"].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setMateriFilter(cat)}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                            materiFilter === cat 
                              ? "bg-emerald-600 text-white shadow" 
                              : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {/* Search bar input */}
                    <div className="relative w-full sm:w-[260px]">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Cari materi, jenis, hlm..."
                        value={materiSearch}
                        onChange={(e) => setMateriSearch(e.target.value)}
                        className="bg-white border border-slate-200 hover:border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500 rounded-lg pl-9 pr-8 py-1.5 text-xs w-full text-slate-850 font-semibold"
                      />
                      {materiSearch && (
                        <button 
                          onClick={() => setMateriSearch("")}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Materials Loop Accordion Cards */}
                  <div className="space-y-6">
                    {filteredSubjs.length === 0 ? (
                      <div className="border border-dashed border-slate-200 rounded-xl p-8 text-center bg-white">
                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400 mb-2">
                          <Search className="w-5 h-5" />
                        </div>
                        <h4 className="font-extrabold text-sm text-slate-700">Materi Tidak Ditemukan</h4>
                        <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
                          Kami tidak dapat menemukan materi atau jenis dokumen dengan kata kunci "{materiSearch}". Silakan coba kata kunci umum lainnya.
                        </p>
                      </div>
                    ) : (
                      filteredSubjs.map((subj) => (
                        <div key={subj.id} className="border border-slate-200 rounded-xl shadow-sm overflow-hidden bg-white hover:border-slate-350 transition-colors">
                          {/* Subject Banner header */}
                          <div className="bg-slate-50 p-4 border-b border-slate-200 flex flex-wrap justify-between items-center gap-3">
                            <div className="flex items-center gap-3">
                              <div className="p-2 border border-slate-200 rounded-lg bg-white shadow-sm">
                                <BookOpen className="w-6 h-6 text-emerald-600" />
                              </div>
                              <div>
                                <h3 className="font-extrabold text-slate-850 text-base">{subj.name}</h3>
                                <p className="text-xs text-slate-400 font-bold">{subj.grade} - Semester Genap</p>
                              </div>
                            </div>
                            <span className="text-xs border border-emerald-300 text-emerald-700 px-3 py-1 bg-emerald-50 rounded-full font-bold">
                              Kurikulum Merdeka 🇮🇩
                            </span>
                          </div>

                          {/* Chapters with material items */}
                          <div className="p-4 space-y-4">
                            {subj.chapters.map((ch) => (
                              <div key={ch.id} className="border border-slate-100 rounded-lg p-3.5 bg-slate-50">
                                <div className="pb-2.5 border-b border-slate-200 flex justify-between items-start gap-3">
                                  <div>
                                    <h4 className="font-extrabold text-sm text-slate-800">{ch.title}</h4>
                                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{ch.description}</p>
                                  </div>
                                </div>

                                <div className="mt-3 space-y-2.5">
                                  {ch.materials.map((mat) => {
                                    const isCompleted = completedMaterials.includes(mat.id);
                                    
                                    // Custom color formatting for document types
                                    const typeColors: { [key: string]: string } = {
                                      "video": "bg-red-50 text-red-700 border-red-200",
                                      "pdf": "bg-emerald-50 text-emerald-700 border-emerald-200",
                                      "e-book": "bg-blue-50 text-blue-700 border-blue-200",
                                      "lkpd": "bg-amber-50 text-amber-700 border-amber-200",
                                      "infografis": "bg-purple-50 text-purple-700 border-purple-200",
                                      "ppt": "bg-orange-50 text-orange-700 border-orange-200"
                                    };

                                    return (
                                      <div 
                                        key={mat.id} 
                                        className={`bg-white border rounded-xl p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300 ${
                                          isCompleted 
                                            ? "border-emerald-500/50 bg-emerald-50/10 shadow-sm" 
                                            : "border-slate-150 hover:bg-slate-50/50 hover:border-slate-300"
                                        }`}
                                      >
                                        <div className="flex items-start gap-3.5">
                                          {/* Checkbox button to manually tick complete */}
                                          <button
                                            onClick={() => toggleMaterialCompleted(mat.id, mat.title)}
                                            className={`p-1 mt-0.5 rounded-full transition-all shrink-0 ${
                                              isCompleted 
                                                ? "text-emerald-600 bg-emerald-55 hover:bg-emerald-100" 
                                                : "text-slate-300 hover:text-slate-500 bg-slate-50"
                                            }`}
                                            title={isCompleted ? "Tandai sebagai belum selesai" : "Tandai sudah selesai membaca"}
                                          >
                                            {isCompleted ? (
                                              <CheckCircle2 className="w-5.5 h-5.5 fill-emerald-100" />
                                            ) : (
                                              <div className="w-5.5 h-5.5 rounded-full border-2 border-slate-300 flex items-center justify-center hover:border-slate-400 text-transparent text-[10px]">✓</div>
                                            )}
                                          </button>

                                          <div className="flex-1">
                                            <div className="flex items-center gap-2 flex-wrap">
                                              <span className={`px-2 py-0.5 border text-[9px] font-extrabold uppercase rounded ${typeColors[mat.type] || "bg-slate-100 text-slate-600 border-slate-200"}`}>
                                                {mat.type}
                                              </span>
                                              <span className="text-[10px] text-slate-400 font-bold">{mat.duration}</span>
                                              {isCompleted && (
                                                <span className="bg-emerald-600/10 text-emerald-700 text-[9px] font-extrabold px-1.5 py-0.2 rounded uppercase">
                                                  Selesai (+15 XP)
                                                </span>
                                              )}
                                            </div>
                                            <h5 className={`text-xs font-extrabold mt-1 ${isCompleted ? "text-slate-600 line-through" : "text-slate-800"}`}>
                                              {mat.title}
                                            </h5>
                                            {mat.description && (
                                              <p className="text-[11px] text-slate-450 mt-0.5 leading-relaxed font-medium">
                                                {mat.description}
                                              </p>
                                            )}

                                            {/* Dynamic Quiz recommendation if corresponds to Penyerbukan IPAS */}
                                            {mat.id === "mat-1-2" && (
                                              <div className="mt-2 flex items-center gap-1.5">
                                                <span className="text-[10px] text-indigo-600 font-extrabold">Kuis Terkait Tersedia:</span>
                                                <button
                                                  onClick={() => {
                                                    setActiveTab("tugas_kuis");
                                                    addToast("🎯 Fokus Kuis", "Silakan uji pengetahuanmu terkait Penyerbukan di tabel kuis di bawah ini!", "info");
                                                  }}
                                                  className="text-[10px] font-bold text-indigo-700 hover:underline bg-indigo-50 px-1.5 py-0.5 rounded"
                                                >
                                                  Mulai Kuis Bab 1 IPAS
                                                </button>
                                              </div>
                                            )}
                                          </div>
                                        </div>

                                        {/* Action buttons (Buka PDF Renderer / Player) */}
                                        <div className="flex items-center gap-2 self-end md:self-auto">
                                          <button 
                                            className={`p-2 inline-flex items-center gap-1.5 rounded-lg text-xs font-bold transition-all ${
                                              isCompleted 
                                                ? "bg-slate-100 hover:bg-slate-200 text-slate-700" 
                                                : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-700/10"
                                            }`}
                                            onClick={() => {
                                              setPdfRendering(true);
                                              setActivePdfDoc(mat);
                                              setPdfPage(1);
                                              setPdfSearchText("");
                                              setPdfHighlightEnabled(false);
                                              // Show instant feedback toast
                                              addToast(
                                                "📖 Membuka Dokumen",
                                                `Memuat "${mat.title}" di dalam Integrated PDF/Document Renderer...`,
                                                "info"
                                              );
                                              setTimeout(() => {
                                                setPdfRendering(false);
                                              }, 950);
                                            }}
                                          >
                                            <BookOpen className="w-4.5 h-4.5" />
                                            <span>Baca Modul</span>
                                          </button>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })()}

            {/* ====== TAB 3: TUGAS & KUIS ====== */}
            {activeTab === "tugas_kuis" && (
              <div className="space-y-6 animate-fadeIn">
                
                {/* Check if taking a quiz right now */}
                {activeQuiz ? (
                  <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-4 shadow-md">
                    <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                      <div>
                        <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded capitalize">ASESMEN DIGITAL</span>
                        <h3 className="font-extrabold text-lg text-slate-800 mt-0.5">{activeQuiz.title}</h3>
                      </div>
                      <div className="bg-rose-50 text-rose-700 px-3 py-1 rounded-xl text-xs font-bold">
                        Timer simulasi: 15 menit
                      </div>
                    </div>

                    {quizSubmitted ? (
                      // Quiz End Screen
                      <div className="space-y-4 text-center py-6">
                        <div className="inline-block p-4 bg-emerald-100 text-emerald-800 rounded-full">
                          <CheckCircle2 className="w-12 h-12" />
                        </div>
                        <h4 className="text-xl font-bold text-slate-850">Kuis Selesai Dikerjakan!</h4>
                        <div className="text-5xl font-black text-emerald-700 my-2">{quizScore} / 100</div>
                        <p className="text-sm text-slate-600 max-w-md mx-auto">
                          Syukurlah! Nilaimu berhasil dicatat di database Madrasah. Kamu mendapatkan +15 EXP keaktifan belajar.
                        </p>

                        <div className="text-left max-w-xl mx-auto space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200 mt-4 text-xs">
                          <p className="font-bold border-b border-slate-200 pb-1 text-slate-700 text-xs uppercase">REVIEW KUNCI JAWABAN</p>
                          {activeQuiz.questions.map((q, idx) => (
                            <div key={idx} className="pb-2 border-b border-slate-100 last:border-0">
                              <p className="font-bold">Pertanyaan {idx+1}: {q.question}</p>
                              <p className="text-emerald-700 font-medium">Kunci Jawaban: {q.correctAnswer}</p>
                              <p className="text-slate-500 italic mt-0.5">Penjelasan: {q.explanation}</p>
                            </div>
                          ))}
                        </div>

                        <div className="pt-4">
                          <button 
                            onClick={() => setActiveQuiz(null)}
                            className="bg-emerald-705 bg-slate-800 text-white rounded-lg px-5 py-2 font-bold hover:bg-slate-900"
                          >
                            Kembali ke Daftar Tugas & Kuis
                          </button>
                        </div>
                      </div>
                    ) : (
                      // Quiz Question loop list
                      <div className="space-y-6">
                        {activeQuiz.questions.map((q, qIndex) => (
                          <div key={q.id} className="p-4 border border-slate-150 rounded-xl bg-slate-50 space-y-3 text-xs">
                            <p className="font-extrabold text-sm text-slate-800">
                              {qIndex + 1}. {q.question}
                            </p>

                            {/* Pilihan Ganda Rendering */}
                            {q.type === "pilihan_ganda" && q.options && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                                {q.options.map((opt) => {
                                  const isChecked = selectedAnswers[q.id] === opt;
                                  return (
                                    <button
                                      key={opt}
                                      onClick={() => setSelectedAnswers({ ...selectedAnswers, [q.id]: opt })}
                                      className={`p-2.5 rounded-lg border text-left font-semibold transition-all ${
                                        isChecked 
                                          ? "bg-emerald-100 border-emerald-500 text-emerald-900 shadow-sm"
                                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                                      }`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                            )}

                            {/* Benar / Salah Rendering */}
                            {q.type === "benar_salah" && q.options && (
                              <div className="flex gap-4 mt-2">
                                {q.options.map((opt) => {
                                  const isChecked = selectedAnswers[q.id] === opt;
                                  return (
                                    <button
                                      key={opt}
                                      onClick={() => setSelectedAnswers({ ...selectedAnswers, [q.id]: opt })}
                                      className={`px-6 py-2 rounded-lg border font-bold transition-all ${
                                        isChecked 
                                          ? "bg-emerald-100 border-emerald-500 text-emerald-950 shadow-sm"
                                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                                      }`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                            )}

                            {/* Isian Singkat Rendering */}
                            {q.type === "isian" && (
                              <div className="mt-2">
                                <input
                                  type="text"
                                  placeholder="Ketik jawaban singkat di sini..."
                                  className="border border-slate-300 rounded-lg p-2 w-full text-slate-850"
                                  value={selectedAnswers[q.id] || ""}
                                  onChange={(e) => setSelectedAnswers({ ...selectedAnswers, [q.id]: e.target.value })}
                                />
                              </div>
                            )}

                            {/* Uraian Rendering */}
                            {q.type === "uraian" && (
                              <div className="mt-2">
                                <textarea
                                  placeholder="Tulis uraian jawaban Anda lengkap..."
                                  rows={3}
                                  className="border border-slate-300 rounded-lg p-2 w-full text-slate-850"
                                  value={selectedAnswers[q.id] || ""}
                                  onChange={(e) => setSelectedAnswers({ ...selectedAnswers, [q.id]: e.target.value })}
                                />
                              </div>
                            )}
                          </div>
                        ))}

                        <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                          <button 
                            onClick={() => setActiveQuiz(null)}
                            className="text-slate-500 hover:text-slate-800 text-xs font-bold"
                          >
                            Keluar dari Kuis
                          </button>
                          <button
                            onClick={submitQuizAnswers}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg px-6 py-2 md:py-2.5 font-bold shadow-sm"
                          >
                            Kirim Jawaban Asesmen 🚀
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  // General List of Quizzes and Assignments
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-black text-slate-850">Tugas & Kuis Digital Siswa</h2>
                      <p className="text-sm text-slate-500">Kumpulkan tugas tepat waktu dan uji kemampuanmu di kuis interaktif.</p>
                    </div>

                    {/* Content Uploader for Tasks and Quizzes */}
                    <ContentUploader
                      type="tugas_kuis"
                      currentUser={currentUser}
                      subjects={subjects}
                      setSubjects={setSubjects}
                      assignments={assignments}
                      setAssignments={setAssignments}
                      quizzes={quizzes}
                      setQuizzes={setQuizzes}
                      books={books}
                      setBooks={setBooks}
                      videos={videos}
                      setVideos={setVideos}
                      addToast={addToast}
                    />

                    {/* Kuis Digital Box */}
                    <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm space-y-3">
                      <h3 className="font-extrabold text-sm text-slate-850 border-b border-slate-100 pb-2 flex items-center gap-2">
                        <Award className="w-4 h-4 text-emerald-600" /> Kuis Pembelajaran Aktif
                      </h3>
                      <div className="space-y-3">
                        {quizzes.map((q) => (
                          <div key={q.id} className="p-3 bg-slate-50 border border-slate-150 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                            <div>
                              <p className="font-bold text-slate-800 text-xs">{q.title}</p>
                              <div className="flex gap-4 text-[10px] text-slate-400 mt-1">
                                <span>Syarat Kelulusan: Min 80%</span>
                                <span>Durasi: {q.durationMinutes} menit</span>
                                <span className="text-amber-600 font-medium">Batas: {q.dueDate}</span>
                              </div>
                            </div>
                            <button
                              onClick={() => startQuiz(q)}
                              className="px-4 py-1.5 bg-amber-500 text-slate-900 rounded-lg text-xs font-extrabold hover:bg-amber-600 text-center"
                            >
                              Mulai Kuis 🚀
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tugas Kelompok / Portofolio LKPD */}
                    <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm space-y-3">
                      <h3 className="font-extrabold text-sm text-slate-850 border-b border-slate-100 pb-2 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-blue-600" /> Penyerahan Portofolio Tugas (Proyek & LKPD)
                      </h3>

                      {assignments.map((asg) => (
                        <div key={asg.id} className="p-4 border border-slate-150 bg-slate-50/75 rounded-lg space-y-2 text-xs">
                          <div className="flex justify-between items-center">
                            <h4 className="font-bold text-slate-850 text-sm">{asg.title}</h4>
                            <span className="bg-indigo-100 text-indigo-700 font-bold px-2 py-0.5 rounded text-[10px]">
                              Status: {assignmentStatus}
                            </span>
                          </div>
                          <p className="text-slate-600 leading-relaxed text-xs">{asg.description}</p>
                          
                          <div className="bg-white p-3 rounded border border-slate-200">
                            <p className="font-extrabold text-slate-700 text-[11px] uppercase">Kriteria Rubrik Penilaian:</p>
                            <ul className="list-disc pl-4 mt-1 text-[11px] text-slate-500 space-y-0.5">
                              {asg.rubricCriteria.map((c, i) => <li key={i}>{c}</li>)}
                            </ul>
                          </div>

                          {/* File Uploader Simulation */}
                          <div className="pt-2">
                            <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">UNGGAH FILE TUGAS ANDA (PDF, GAMBAR, MAKSI 20MB)</p>
                            <div className="flex items-center gap-3">
                              {uploadedFileName ? (
                                <div className="bg-emerald-50 text-emerald-800 py-2 px-3 rounded border border-emerald-300 flex items-center justify-between w-full">
                                  <span>📄 {uploadedFileName}</span>
                                  <button onClick={() => {
                                      setUploadedFileName("");
                                      setAssignmentStatus("Belum Dikumpul");
                                    }} className="text-rose-600 text-xs font-bold">Batal</button>
                                </div>
                              ) : (
                                <div className="border-2 border-dashed border-slate-300 rounded-lg p-3 text-center w-full active:border-emerald-500 transition-colors">
                                  <input 
                                    type="file" 
                                    className="hidden" 
                                    id="simulated-file-upload" 
                                    onChange={(e) => {
                                      let name = "";
                                      if (e.target.files && e.target.files[0]) {
                                        name = e.target.files[0].name;
                                        setUploadedFileName(name);
                                        setAssignmentStatus("Dikumpulkan (Menunggu Nilai)");
                                        setAssignmentFeedbackMsg("Portofolio berhasil disimpan secara lokal.");
                                      } else {
                                        // Simulator file name generator
                                        name = `tugas_siswa_6a_bunga_${Date.now().toString().slice(-4)}.pdf`;
                                        setUploadedFileName(name);
                                        setAssignmentStatus("Dikumpulkan");
                                        setPoints(p => p + 30);
                                      }
                                      addToast(
                                        "📁 Portofolio Tugas Diserahkan!",
                                        `File "${name}" untuk tugas "${asg.title}" berhasil diunggah dan diverifikasi. WhatsApp konfirmasi instan dikirim otomatis ke Orang Tua: "Ananda Ahmad Rayhan mengumpulkan tugas ${asg.title}."`,
                                        "success"
                                      );
                                    }}
                                  />
                                  <label htmlFor="simulated-file-upload" className="cursor-pointer block text-slate-500">
                                    <span className="font-bold text-emerald-700 hover:underline">Pilih file</span> atau seret file PDF/Gambar ke sini
                                  </label>
                                </div>
                              )}
                            </div>
                            {assignmentFeedbackMsg && <p className="text-[10px] text-emerald-700 mt-1">{assignmentFeedbackMsg}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ====== TAB 4: PRESENSI DIGITAL ====== */}
            {activeTab === "presensi" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-2xl font-black text-slate-850">Presensi Kehadiran Digital</h2>
                    <p className="text-sm text-slate-500">Gunakan scanner, koordinat lokasi, atau ajukan izin tidak/sakit di bawah ini.</p>
                  </div>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-extrabold px-3 py-1 rounded-full">Sistem Presensi GPS & QR</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                  {/* Left Column: Register Attendance OR Teacher Pending Verification */}
                  {currentUser.role === "guru" || currentUser.role === "kepala_sekolah" ? (
                    <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm space-y-4">
                      <div className="border-b border-slate-100 pb-2 flex justify-between items-center">
                        <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4 text-amber-500" />
                          Persetujuan Sakit / Izin Siswa
                        </h3>
                        <span className="bg-amber-100 text-amber-800 font-extrabold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Wali Kelas
                        </span>
                      </div>

                      {attendance.filter(rec => rec.approvalStatus === "pending").length === 0 ? (
                        <div className="p-8 bg-slate-50 border border-slate-150 rounded-xl text-center space-y-3">
                          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                          <h4 className="font-bold text-slate-800 text-xs">Semua Permohonan Beres!</h4>
                          <p className="text-[11px] text-slate-500 leading-relaxed">
                            Tidak ada pengajuan izin atau sakit siswa yang tertunda (pending) saat ini. Seluruh rekap kelas terpantau lengkap.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-3 overflow-y-auto max-h-[350px] pr-1">
                          <p className="text-slate-500 font-bold mb-1.5 text-[11px]">Permohonan ketidakhadiran siswa yang menunggu keputusan:</p>
                          {attendance.filter(rec => rec.approvalStatus === "pending").map(rec => (
                            <div key={rec.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-3 shadow-sm transition">
                              <div className="flex justify-between items-start">
                                <div>
                                  <h4 className="font-black text-slate-800 text-xs">{rec.studentName}</h4>
                                  <span className="text-[10px] text-slate-400 font-bold">{rec.className} • {rec.date} • Jam {rec.time}</span>
                                </div>
                                <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border ${
                                  rec.status === "sakit" 
                                    ? "bg-amber-100 text-amber-805 border-amber-250" 
                                    : "bg-blue-100 text-blue-800 border-blue-250"
                                }`}>
                                  {rec.status === "sakit" ? "🤒 Sakit" : "✉️ Izin"}
                                </span>
                              </div>

                              <div className="bg-white p-2.5 rounded-lg border border-slate-205 text-slate-650 font-bold italic relative">
                                <span className="font-extrabold text-slate-500 not-italic block text-[8.5px] uppercase tracking-wider mb-1">Keterangan / Alasan Siswa:</span>
                                &quot;{rec.note}&quot;
                              </div>

                              <div className="flex gap-2 justify-end pt-1">
                                <button
                                  type="button"
                                  onClick={() => handleRejectAbsence(rec.id)}
                                  className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-extrabold rounded-lg text-[10px] transition"
                                >
                                  Tolak
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleApproveAbsence(rec.id)}
                                  className="px-4 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold rounded-lg text-[10px] transition shadow"
                                >
                                  Setujui Izin / Sakit
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm space-y-4">
                      <h3 className="font-extrabold text-sm text-slate-800 border-b border-slate-100 pb-2">
                        Mulai Presensi Mandiri
                      </h3>

                      {(() => {
                        const todayStr = new Date().toISOString().split("T")[0];
                        const todayRecord = attendance.find(
                          rec => rec.studentId === currentUser.id && rec.date === todayStr
                        );

                        if (todayRecord) {
                          const isPending = todayRecord.approvalStatus === "pending";
                          const isApproved = todayRecord.approvalStatus === "approved";
                          const isRejected = todayRecord.approvalStatus === "rejected";

                          if (isPending) {
                            return (
                              <div className="bg-amber-50 text-amber-900 border border-amber-250 p-4 rounded-xl text-center space-y-3 animate-fadeIn">
                                <div className="h-10 w-10 bg-amber-100 text-amber-805 rounded-full flex items-center justify-center mx-auto text-lg font-bold">⏳</div>
                                <div>
                                  <h4 className="font-extrabold text-sm text-amber-950">Pengajuan Perizinan Sedang Diproses</h4>
                                  <p className="text-[11px] text-amber-800 mt-1 font-semibold">
                                    Anda mengajukan dispensasi <strong className="uppercase">{todayRecord.status}</strong> hari ini pada pukul {todayRecord.time}.
                                  </p>
                                </div>
                                <div className="bg-white/80 p-2.5 rounded-lg border border-amber-200/40 text-left text-[11px] italic text-slate-705">
                                  <span className="font-extrabold text-amber-950 not-italic block text-[9px] uppercase mb-0.5 tracking-wider">Catatan Alasan Anda:</span>
                                  &quot;{todayRecord.note}&quot;
                                </div>
                                <p className="text-[10px] font-bold text-amber-700">
                                  📣 Formulir telah dikirimkan secara real-time ke Ustadz/Ustadzah Wali Kelas untuk divalidasi.
                                </p>
                                <button
                                  onClick={() => {
                                    setAttendance(prev => prev.filter(rec => rec.id !== todayRecord.id));
                                    setHasCheckedInToday(false);
                                  }}
                                  className="text-[10px] text-rose-600 hover:underline font-extrabold transition block mx-auto pt-1"
                                >
                                  Batalkan &amp; Mulai Ulang Presensi
                                </button>
                              </div>
                            );
                          } else if (isApproved) {
                            return (
                              <div className="bg-emerald-50 text-emerald-900 border border-emerald-250 p-4 rounded-xl text-center space-y-3 animate-fadeIn">
                                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                                <div>
                                  <h4 className="font-extrabold text-sm text-emerald-950">Dispensi Hari Ini Disetujui! ✅</h4>
                                  <p className="text-[11px] text-emerald-850 mt-1 font-semibold">
                                    Status kehadiran Anda hari ini tercatat resmi sebagai <strong className="uppercase text-emerald-900">{todayRecord.status}</strong> (Disetujui Wali Kelas).
                                  </p>
                                </div>
                                <div className="bg-white/80 p-2.5 rounded-lg border border-emerald-200/40 text-left text-[11px] italic text-slate-705">
                                  <span className="font-extrabold text-emerald-950 not-italic block text-[9px] uppercase mb-0.5 tracking-wider">Catatan Alasan Anda:</span>
                                  &quot;{todayRecord.note}&quot;
                                </div>
                                <p className="text-[10px] font-bold text-emerald-700/90">
                                  Wali Kelas telah melakukan verifikasi dan menyetujui dispensasi kehadiran Anda. Syafakallah/Semoga lancar!
                                </p>
                              </div>
                            );
                          } else if (isRejected) {
                            return (
                              <div className="bg-rose-50 text-rose-900 border border-rose-250 p-4 rounded-xl text-center space-y-3 animate-fadeIn">
                                <div className="h-10 w-10 bg-rose-100 text-rose-605 rounded-full flex items-center justify-center mx-auto text-lg font-black">✕</div>
                                <div>
                                  <h4 className="font-extrabold text-sm text-rose-950">Pengajuan Perizinan Ditolak ❌</h4>
                                  <p className="text-[11px] text-rose-805 mt-1 font-semibold">
                                    Pengajuan dispensasi <strong className="uppercase">{todayRecord.status}</strong> ditolak oleh Wali Kelas. Anda akan dianggap Alpa jika tidak hadir secara fisik.
                                  </p>
                                </div>
                                <div className="bg-white/80 p-2.5 rounded-lg border border-rose-200/40 text-left text-[11px] italic text-slate-705">
                                  <span className="font-extrabold text-rose-950 not-italic block text-[9px] uppercase mb-0.5 tracking-wider">Catatan Alasan Anda:</span>
                                  &quot;{todayRecord.note}&quot;
                                </div>
                                <p className="text-[10px] text-rose-650 font-bold">
                                  Hubungi wali kelas secara langsung atau kembali lakukan presensi kelas jika Anda sudah berada di madrasah hari ini.
                                </p>
                                <button
                                  onClick={() => {
                                    setAttendance(prev => prev.filter(rec => rec.id !== todayRecord.id));
                                    setHasCheckedInToday(false);
                                  }}
                                  className="px-3.5 py-1.5 bg-white border border-rose-300 text-rose-700 font-extrabold rounded-lg text-[10px] hover:bg-slate-50 transition block mx-auto shadow-sm"
                                >
                                  Kirim Ulang Permohonan / Lakukan Check-In
                                </button>
                              </div>
                            );
                          } else {
                            // Standard Hadir (not pending/approved/rejected)
                            return (
                              <div className="bg-emerald-50 text-emerald-800 border border-emerald-250 p-4 rounded-xl text-center space-y-2">
                                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                                <h4 className="font-bold text-sm">Presensi Hari Ini Lengkap!</h4>
                                <p className="text-xs">Terima kasih, kehadiran Anda tercatat pada database presensi harian MASB via {todayRecord.method === 'geolocation' ? 'GPS Geolocation' : 'Pindai QR'}.</p>
                              </div>
                            );
                          }
                        }

                        // Else (no record for today), show standard choices or sub-form
                        if (showAbsenceForm) {
                          return (
                            <form onSubmit={submitAbsenceRequest} className="space-y-3 font-semibold text-slate-700 animate-fadeIn">
                              <div className="flex justify-between items-center border-b border-slate-100 pb-1.5 mb-1">
                                <span className="font-extrabold text-slate-800 text-xs">Formulir Pengajuan Ketidakhadiran</span>
                                <button
                                  type="button"
                                  onClick={() => setShowAbsenceForm(false)}
                                  className="text-emerald-700 hover:underline font-extrabold text-[10.5px]"
                                >
                                  ← Kembali
                                </button>
                              </div>

                              <p className="text-[10.5px] text-slate-500 leading-relaxed font-semibold">
                                Sesuai panduan MASB, permohonan dispensasi wajib dilengkapi keterangan tertulis yang lengkap.
                              </p>

                              <div className="space-y-1">
                                <label className="text-[9.5px] uppercase font-bold text-slate-400 block">Status Kehadiran:</label>
                                <div className="grid grid-cols-2 gap-2">
                                  <button
                                    type="button"
                                    onClick={() => setAbsenceType("sakit")}
                                    className={`p-2.5 rounded-xl border text-center font-extrabold transition flex flex-col items-center justify-center gap-1 text-xs ${
                                      absenceType === "sakit"
                                        ? "bg-amber-50 text-amber-900 border-amber-400 shadow-sm"
                                        : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                                    }`}
                                  >
                                    <span className="text-sm">🤒</span>
                                    <span>Sakit</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setAbsenceType("izin")}
                                    className={`p-2.5 rounded-xl border text-center font-extrabold transition flex flex-col items-center justify-center gap-1 text-xs ${
                                      absenceType === "izin"
                                        ? "bg-blue-50 text-blue-900 border-blue-400 shadow-sm"
                                        : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                                    }`}
                                  >
                                    <span className="text-sm">✉️</span>
                                    <span>Izin</span>
                                  </button>
                                </div>
                              </div>

                              <div className="space-y-1">
                                <div className="flex justify-between items-center">
                                  <label className="text-[9.5px] uppercase font-bold text-slate-400 block">Keterangan / Alasan (Wajib):</label>
                                  <span className="text-[8px] text-rose-500 bg-rose-50 px-1.5 py-0.2 rounded font-black uppercase">Harus Diisi</span>
                                </div>
                                <textarea
                                  placeholder={
                                    absenceType === "sakit"
                                      ? "Contoh: Badan demam tinggi, sakit kepala, dan mual sejak tadi malam. Disarankan dokter minum obat dan istirahat selama 2 hari..."
                                      : "Contoh: Ada acara keluarga penting yaitu menghadiri pernikahan kakak kandung di luar kota. Izin tidak masuk sekolah selama 1 hari..."
                                  }
                                  rows={3}
                                  value={absenceNote}
                                  onChange={(e) => setAbsenceNote(e.target.value)}
                                  className="w-full bg-slate-50 border border-slate-250 focus:border-emerald-500 rounded-xl p-2.5 text-xs text-slate-800 font-bold placeholder-slate-400 outline-none transition"
                                  required
                                />
                              </div>

                              <button
                                type="submit"
                                className={`w-full py-2.5 rounded-xl text-white font-extrabold text-xs transition duration-300 shadow ${
                                  absenceType === "sakit"
                                    ? "bg-amber-600 hover:bg-amber-700"
                                    : "bg-blue-700 hover:bg-blue-800"
                                }`}
                              >
                                Kirim Surat Pengajuan {absenceType === "sakit" ? "Sakit 🤒" : "Izin ✉️"}
                              </button>
                            </form>
                          );
                        }

                        return (
                          <div className="space-y-3">
                            <p className="text-slate-655">Silakan pilih metode presensi di bawah ini:</p>
                            
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                onClick={triggerGeoCheckIn}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg p-3 text-center flex flex-col justify-center items-center gap-1.5 font-bold shadow-sm"
                              >
                                <MapPin className="w-5 h-5 text-amber-300" />
                                <span>Presensi Geolocation</span>
                              </button>

                              <button
                                onClick={triggerQrCheckIn}
                                className="bg-slate-800 hover:bg-slate-900 text-white rounded-lg p-3 text-center flex flex-col justify-center items-center gap-1.5 font-bold shadow-sm"
                              >
                                <QrCode className="w-5 h-5 text-amber-300" />
                                <span>Pindai QR Code</span>
                              </button>
                            </div>

                            {presensiLocationStatus && (
                              <div className="p-2.5 bg-slate-50 border border-slate-150 rounded text-center text-slate-650 font-bold">
                                {presensiLocationStatus}
                              </div>
                            )}

                            {qrScanning && (
                              <div className="bg-slate-900 text-white rounded-xl p-4 text-center space-y-3 relative overflow-hidden">
                                <div className="w-32 h-32 border-2 border-emerald-400 border-dashed mx-auto my-3 flex items-center justify-center animate-pulse">
                                  <span className="text-[10px] text-emerald-300">Hubungkan Kamera...</span>
                                </div>
                                <p className="text-xs">Mencari Frame Barcode Madrasah...</p>
                                <button onClick={()=>setQrScanning(false)} className="text-rose-450 underline font-bold text-[10px]">Batalkan</button>
                              </div>
                            )}

                            <div className="border-t border-slate-100 pt-3 mt-1 text-center">
                              <p className="text-slate-400 font-bold mb-1.5 text-[9.5px] uppercase tracking-wide">Berhalangan hadir langsung di sekolah?</p>
                              <button
                                type="button"
                                onClick={() => {
                                  setShowAbsenceForm(true);
                                  setAbsenceType("sakit");
                                  setAbsenceNote("");
                                }}
                                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 hover:text-slate-900 text-xs font-bold rounded-xl transition w-full shadow-sm"
                              >
                                📝 Kirim Surat Sakit / Izin Madrasah
                              </button>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* Right Column: Attendance History logs */}
                  <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm space-y-3">
                    <h3 className="font-extrabold text-sm text-slate-850 border-b border-slate-100 pb-2">
                      Riwayat Presensi Anggota Kelas
                    </h3>

                    <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                      {attendance.map((att) => {
                        const isPending = att.approvalStatus === "pending";
                        const isApproved = att.approvalStatus === "approved";
                        const isRejected = att.approvalStatus === "rejected";

                        return (
                          <div key={att.id} className="p-2.5 bg-slate-50 rounded border border-slate-150 flex flex-col justify-between text-[11px] font-medium space-y-1 text-slate-700">
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="font-black text-slate-805 text-xs truncate max-w-[150px]">{att.studentName}</p>
                                <span className="text-[10px] text-slate-400 font-bold">{att.date} • Jam {att.time} via {att.method}</span>
                              </div>
                              <div className="flex flex-col items-end gap-1">
                                <span className={`px-2 py-0.2 rounded font-black uppercase text-[9px] ${
                                  att.status === "hadir" ? "bg-emerald-100 text-emerald-800" :
                                  att.status === "sakit" ? "bg-amber-100 text-amber-805" :
                                  att.status === "izin" ? "bg-blue-100 text-blue-800" : "bg-rose-100 text-rose-700"
                                }`}>
                                  {att.status}
                                </span>
                                {att.approvalStatus && (
                                  <span className={`text-[8px] font-bold px-1.5 py-0.2 rounded-full border ${
                                    isPending ? "bg-amber-50 text-amber-800 border-amber-200 animate-pulse" :
                                    isApproved ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                                    "bg-rose-50 text-rose-500 border-rose-200"
                                  }`}>
                                    {isPending ? "Pending" : isApproved ? "Disetujui" : "Ditolak"}
                                  </span>
                                )}
                              </div>
                            </div>
                            {att.note && (
                              <div className="bg-white p-2 rounded-lg border border-slate-150 text-slate-500 italic text-[10px] font-medium">
                                <span className="text-[8.5px] font-extrabold text-slate-650 not-italic block uppercase tracking-wide mb-0.5">Catatan Izin/Sakit:</span>
                                &quot;{att.note}&quot;
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ====== TAB 5: E-RAPORT ====== */}
            {activeTab === "raport" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h2 className="text-2xl font-black text-slate-850">Laporan Hasil Belajar (E-Raport)</h2>
                    <p className="text-sm text-slate-500">Informasi nilai Asesmen Formatif, Sumatif, Sikap, dan Ekspor PDF.</p>
                  </div>
                  <button 
                    onClick={printRaport}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl px-4 py-2.5 flex items-center gap-2 shadow-sm"
                  >
                    <Printer className="w-4 h-4 text-emerald-250" />
                    <span>Cetak Rapor Digital</span>
                  </button>
                </div>

                {/* Raport Sheet Card */}
                {MOCK_RAPORTS.map((rap, rapIdx) => (
                  <div key={rapIdx} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4 text-xs">
                    
                    <div className="border-b-2 border-slate-200 pb-3 block">
                      <div className="text-center space-y-1">
                        <h3 className="font-black text-base text-slate-850 uppercase">KEMENTERIAN AGAMA REPUBLIK INDONESIA</h3>
                        <h4 className="font-extrabold text-sm text-slate-800 uppercase">KANTOR KABUPATEN BANYUWANGI - MIN 1 BANYUWANGI</h4>
                        <p className="text-[10px] text-slate-500">Alamat: Jl. KH. Wahid Hasyim No. 56, Banyuwangi, Jawa Timur</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mt-4 font-bold border-t border-slate-100 pt-3">
                        <div>
                          <p>Nama Siswa: <span className="text-slate-600 font-medium">{rap.studentName}</span></p>
                          <p>NISN: <span className="text-slate-600 font-medium">011245690</span></p>
                        </div>
                        <div className="text-right">
                          <p>Kelas / Semester: <span className="text-slate-600 font-medium">{rap.className} / Genap</span></p>
                          <p>Tahun Pelajaran: <span className="text-slate-600 font-medium">2025/2026</span></p>
                        </div>
                      </div>
                    </div>

                    {/* Raport Marks Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse border border-slate-200 rounded-lg overflow-hidden">
                        <thead>
                          <tr className="bg-emerald-800 text-white text-[11px] font-bold">
                            <th className="p-2 border border-emerald-950">Mata Pelajaran</th>
                            <th className="p-2 border border-emerald-950 text-center">Formatif (KB)</th>
                            <th className="p-2 border border-emerald-950 text-center">Sumatif (UH)</th>
                            <th className="p-2 border border-emerald-950 text-center">Proyek (P5)</th>
                            <th className="p-2 border border-emerald-950 text-center">Nilai Akhir</th>
                            <th className="p-2 border border-emerald-950 text-center">Sikap</th>
                          </tr>
                        </thead>
                        <tbody>
                          {rap.grades.map((g, gIdx) => (
                            <tr key={gIdx} className="hover:bg-slate-50 border-b border-slate-100 font-semibold">
                              <td className="p-2 text-slate-800">{g.subjectName}</td>
                              <td className="p-2 text-center text-slate-600">{g.formatif}</td>
                              <td className="p-2 text-center text-slate-600">{g.sumatif}</td>
                              <td className="p-2 text-center text-slate-600">{g.proyek}</td>
                              <td className="p-2 text-center text-emerald-800 font-black">{g.akhir}</td>
                              <td className="p-2 text-center"><span className="px-2 py-0.2 bg-emerald-100 text-emerald-900 rounded font-black">{g.sikap}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Teacher's personal commentary */}
                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg">
                      <p className="font-extrabold text-slate-800 text-xs">Catatan Wali Kelas:</p>
                      <p className="text-slate-600 italic mt-1 font-medium leading-relaxed">
                        &quot;{rap.catatanGuru}&quot;
                      </p>
                    </div>

                    {/* Attendance summary statistics */}
                    <div className="grid grid-cols-3 gap-2 text-center pt-2">
                      <div className="bg-rose-50 border border-rose-100 p-2 rounded">
                        <p className="text-[10px] text-rose-500 uppercase font-black">Sakit</p>
                        <p className="text-sm font-black text-rose-700">{rap.kehadiran.sakit} Hari</p>
                      </div>
                      <div className="bg-blue-50 border border-blue-100 p-2 rounded">
                        <p className="text-[10px] text-blue-500 uppercase font-black">Izin</p>
                        <p className="text-sm font-black text-blue-700">{rap.kehadiran.izin} Hari</p>
                      </div>
                      <div className="bg-emerald-50 border border-emerald-110 p-2 rounded">
                        <p className="text-[10px] text-emerald-500 uppercase font-black">Persentase Hadir</p>
                        <p className="text-sm font-black text-emerald-700">98.5%</p>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}

            {/* ====== TAB 6: PERPUSTAKAAN & VIDEO ====== */}
            {activeTab === "perpustakaan" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-2xl font-black text-slate-850">Perpustakaan Digital & Video Center</h2>
                    <p className="text-sm text-slate-500">Akes e-book pelajaran Kemristek/Kemenag, jurnal kreatif, dan mini-learning video.</p>
                  </div>
                  
                  {/* Category Pill filter */}
                  <div className="flex flex-wrap gap-1.5">
                    {["Semua", "Buku Pelajaran", "Modul Ajar", "E-book"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setLibraryFilter(cat)}
                        className={`text-[11px] font-bold px-3 py-1 rounded-full transition-all ${
                          libraryFilter === cat
                            ? "bg-slate-800 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-150"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Main section partitions: Library Books list & Video Learning Center */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
                  
                  {/* Part 1: Library catalog */}
                  <div className="space-y-4">
                    {/* Content Uploader for Books */}
                    <ContentUploader
                      type="perpustakaan"
                      currentUser={currentUser}
                      subjects={subjects}
                      setSubjects={setSubjects}
                      assignments={assignments}
                      setAssignments={setAssignments}
                      quizzes={quizzes}
                      setQuizzes={setQuizzes}
                      books={books}
                      setBooks={setBooks}
                      videos={videos}
                      setVideos={setVideos}
                      addToast={addToast}
                    />

                    <h3 className="font-extrabold text-sm text-slate-850 flex items-center justify-between">
                      <span>Daftar Buku Pelajaran Digital (Katalog)</span>
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold">{books.length} Buku</span>
                    </h3>

                    {/* Book lists */}
                    <div className="space-y-3">
                      {books
                        .filter(b => libraryFilter === "Semua" || b.category === libraryFilter)
                        .map((b) => (
                          <div key={b.id} className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex items-center justify-between hover:bg-slate-100 transition-all">
                            <div className="flex items-center gap-3">
                              <div className="p-3 bg-emerald-100 text-emerald-800 rounded-lg">
                                <BookOpen className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-805 text-xs">{b.title}</h4>
                                <p className="text-[10px] text-slate-400">Pengarang: {b.author} • {b.pagesCount} halaman</p>
                                <span className="bg-slate-200 text-slate-700 text-[9px] px-2 py-0.2 rounded mt-1 font-bold">
                                  {b.category}
                                </span>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => toggleFavoriteBook(b.id)}
                                className={`p-1.5 rounded-lg border ${b.isFavorite ? 'text-amber-500 bg-amber-50 border-amber-200' : 'text-slate-400 bg-white border-slate-200'}`}
                              >
                                <Heart className="w-3.5 h-3.5 fill-current" />
                              </button>
                              <button
                                onClick={() => {
                                  setReadingBook(b);
                                  setPoints(p => p + 10);
                                }}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold py-1 px-3 text-[10px]"
                              >
                                Baca
                              </button>
                            </div>
                          </div>
                        ))}
                    </div>

                    {/* Library Reader Panel Modal Simulator */}
                    {readingBook && (
                      <div className="p-4 border border-emerald-250 bg-emerald-50 flex flex-col rounded-xl space-y-3 relative">
                        <button onClick={() => setReadingBook(null)} className="absolute top-2 right-2 text-slate-504 font-bold text-xs hover:text-slate-800">Tutup</button>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold w-fit">SEDANG BACA</span>
                        <h4 className="font-extrabold text-slate-900 leading-tight pr-10">{readingBook.title}</h4>
                        <div className="bg-white p-3 rounded border border-emerald-150 leading-relaxed font-serif text-slate-700 whitespace-pre-wrap max-h-[180px] overflow-y-auto">
                          📚 Bab 1 - PENDAHULUAN INTEGRAL DAN MATERI DI MIN 1 BANYUWANGI.
                          <br /><br />
                          Pendidikan dasar yang diluncurkan oleh Kementerian Agama RI bertujuan mengharmoniskan ilmu IPTEK sains murni dengan pemahaman tulus IMTAK keagamaan akhlakul karimah.
                          <br /><br />
                          Ahmad Rayhan, ananda mandiri siap menempuh semester genap ini dengan penuh senyuman serta melatih akhlak mulia.
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Part 2: Video Learning center */}
                  <div className="space-y-4">
                    {/* Content Uploader for Videos */}
                    <ContentUploader
                      type="video"
                      currentUser={currentUser}
                      subjects={subjects}
                      setSubjects={setSubjects}
                      assignments={assignments}
                      setAssignments={setAssignments}
                      quizzes={quizzes}
                      setQuizzes={setQuizzes}
                      books={books}
                      setBooks={setBooks}
                      videos={videos}
                      setVideos={setVideos}
                      addToast={addToast}
                    />

                    <h3 className="font-extrabold text-sm text-slate-850 flex items-center justify-between">
                      <span>Video Center (Mini YouTube Madrasah)</span>
                      <span className="text-[10px] text-slate-400 font-bold">Terintegrasi Channel Madrasah</span>
                    </h3>

                    {/* Active Video Player frame mockup */}
                    <div className="border border-slate-250 rounded-xl overflow-hidden bg-slate-900 text-white shadow-sm space-y-2 pb-3">
                      <div className="aspect-video bg-black flex items-center justify-center relative cursor-pointer" onClick={() => alert("Simulasi: Video Pembelajaran Interaktif diputar.")}>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/25 flex flex-col justify-end p-4">
                          <Play className="w-12 h-12 text-amber-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-lg animate-pulse" />
                          <span className="text-[9px] uppercase tracking-widest text-amber-300 font-black">{activeVideo.category}</span>
                          <h4 className="font-bold text-xs text-white leading-tight mt-1">{activeVideo.title}</h4>
                        </div>
                      </div>
                      
                      <div className="px-3 flex justify-between items-center text-[10px] text-slate-300">
                        <span>Pembuat: {activeVideo.author}</span>
                        <span>Dilihat: {activeVideo.views} kali</span>
                      </div>
                    </div>

                    {/* Playlist lists */}
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">DAFTAR PUTAR TERSEDIA</p>
                      {videos.map((vid) => (
                        <div 
                          key={vid.id} 
                          onClick={() => setActiveVideo(vid)}
                          className={`p-2 rounded-lg border cursor-pointer transition-all flex items-center justify-between ${
                            activeVideo.id === vid.id 
                              ? 'bg-amber-50 text-amber-900 border-amber-300 font-bold' 
                              : 'bg-white text-slate-700 border-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded text-[9px] uppercase font-bold">MAPEL</span>
                            <span className="text-[11px] truncate max-w-[190px]">{vid.title}</span>
                          </div>
                          <span className="text-[10px] text-slate-400">{vid.duration}</span>
                        </div>
                      ))}
                    </div>

                  </div>
                </div>

                {/* Forum Diskusi Intern */}
                <div className="border-t border-slate-200 pt-6 space-y-4 text-xs">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-850">Layanan Forum & Community Diskusi (Min Classroom)</h3>
                      <p className="text-[11px] text-slate-500">Siswa bisa bebas bertanya dan didampingi langsung oleh Ustadz mengajar.</p>
                    </div>
                  </div>

                  {/* Submission form */}
                  <form onSubmit={submitNewDiscussion} className="bg-slate-50 border border-slate-150 p-3.5 rounded-xl space-y-2.5">
                    <p className="font-bold text-slate-750">Buat Topik Tanya Jawab Baru:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input 
                        type="text" 
                        placeholder="Subjek Pertanyaan (misal: Sifat Logam)"
                        className="bg-white border border-slate-300 rounded p-2 focus:ring-1 focus:ring-emerald-500 text-slate-850 w-full"
                        value={newPostTitle}
                        onChange={(e)=>setNewPostTitle(e.target.value)}
                      />
                      <select 
                        className="bg-white border border-slate-300 rounded p-2 text-slate-800"
                        value={newPostCategory}
                        onChange={(e) => setNewPostCategory(e.target.value)}
                      >
                        <option value="IPAS">IPAS (Sains)</option>
                        <option value="Fiqih">Fiqih Madrasah</option>
                        <option value="Akidah Akhlak">Akidah Akhlak</option>
                        <option value="Umum">Umum / Masukan</option>
                      </select>
                    </div>
                    <textarea
                      placeholder="Tuliskan detail pertanyaan atau materi yang Anda rasa sulit dipahami di madrasah di sini..."
                      rows={2}
                      className="bg-white border border-slate-300 rounded p-2 text-slate-850 w-full font-medium"
                      value={newPostText}
                      onChange={(e)=>setNewPostText(e.target.value)}
                    />
                    <button 
                      type="submit"
                      className="bg-emerald-700 text-white rounded font-bold px-4 py-1.5 flex items-center justify-center gap-2 hover:bg-emerald-800 ml-auto"
                    >
                      <Send className="w-3.5 h-3.5" /> Kirim Pertanyaan Ke Forum
                    </button>
                  </form>

                  {/* Active list discussions */}
                  <div className="space-y-4">
                    {discussions.map((d) => (
                      <div key={d.id} className="p-4 border border-slate-150 rounded-xl space-y-2 bg-white">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800">{d.user.name}</span>
                            <span className="bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.1 rounded text-[9px] uppercase">{d.user.role}</span>
                          </div>
                          <span className="text-[10px] text-emerald-700 bg-emerald-50 font-bold px-2 py-0.5 rounded capitalize">{d.category}</span>
                        </div>
                        {d.title && <h5 className="font-extrabold text-slate-850 text-xs">{d.title}</h5>}
                        <p className="text-slate-600 font-medium">{d.content}</p>

                        {/* Replies layout list */}
                        {d.replies && d.replies.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-slate-100 space-y-2 pl-4">
                            <p className="text-[10px] uppercase font-bold text-emerald-700 mb-1">Tanggapan/Komentar Guru:</p>
                            {d.replies.map((r) => (
                              <div key={r.id} className="p-3 bg-emerald-50/50 rounded-lg border-l-4 border-emerald-400">
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-emerald-950 text-xs">{r.user.name}</span>
                                  <span className="bg-emerald-600 text-white px-1.5 py-0.1 rounded text-[8px] font-bold">STAFF PENGAJAR</span>
                                </div>
                                <p className="text-slate-700 mt-1 font-medium">{r.content}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            )}

            {/* ====== TAB 7: AI MADRASAH ASSISTANT ====== */}
            {activeTab === "ai_assistant" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border border-emerald-250 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl space-y-1">
                  <div className="flex items-center gap-2 text-emerald-900">
                    <Sparkles className="w-5 h-5 text-amber-500 animate-spin" />
                    <h2 className="text-xl font-black">AI Madrasah Learning Assistant (Gemini-3.5)</h2>
                  </div>
                  <p className="text-xs text-emerald-700">
                    Kecerdasan Buatan Terintegrasi Server untuk membantu Guru (Modul, LKPD, RPP, Kuis, Analisis CP) &amp; Siswa (AI Tutor pendamping).
                  </p>
                </div>

                {/* Sub tabs selectors */}
                <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3 select-none">
                  {[
                    { id: "tutor", label: "AI Tutor Pintar (Siswa)", icon: HelpCircle },
                    { id: "quiz", label: "AI Quiz Generator (Guru)", icon: Plus },
                    { id: "modul", label: "AI Modul Maker (Guru)", icon: FileText },
                    { id: "lkpd", label: "AI LKPD Planner (Guru)", icon: ClipboardList },
                    { id: "cptpatp", label: "Analisis CP-TP-ATP (Kur Merdeka)", icon: ShieldCheck }
                  ].map((sub) => {
                    const SubIcon = sub.icon;
                    return (
                      <button
                        key={sub.id}
                        onClick={() => {
                          setAiModule(sub.id as any);
                          setAiResponse(null);
                        }}
                        className={`text-xs font-bold px-3 py-1.8 rounded-xl transition-all flex items-center gap-1.5 ${
                          aiModule === sub.id
                            ? "bg-emerald-600 text-white shadow-sm"
                            : "bg-slate-100 hover:bg-slate-150 text-slate-650"
                        }`}
                      >
                        <SubIcon className="w-4 h-4" />
                        <span>{sub.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs">
                  
                  {/* Left Column: Form parameter inputs based on sub tab selection */}
                  <div className="lg:col-span-1 bg-slate-50 border border-slate-150 rounded-xl p-4 space-y-4">
                    
                    {/* Sub Tab Inputs: AI Tutor */}
                    {aiModule === "tutor" && (
                      <div className="space-y-3">
                        <p className="font-extrabold text-slate-800 uppercase text-[10px]">REKOMENDASI TOPIK TANYA GURU / SISWA</p>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            "Jelaskan penyerbukan Kelas 6",
                            "Mengapa air kencing najis?",
                            "Beda penyerbukan tetangga & silang",
                            "Tips menghafal juz 30 cepat",
                            "Bagaimana lebah membantu bunga?"
                          ].map((query) => (
                            <button
                              key={query}
                              type="button"
                              onClick={() => {
                                setAiChatInput(query);
                                handleSendTutorChat(query);
                              }}
                              className="text-left text-[10px] p-2 bg-white hover:bg-emerald-50 hover:text-emerald-700 rounded-lg border border-slate-200 transition-colors block w-full text-slate-700 font-medium"
                            >
                              💬 {query}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Sub Tab Inputs: AI Quiz Generator */}
                    {aiModule === "quiz" && (
                      <div className="space-y-3">
                        <h4 className="font-bold text-slate-800">Form Pembuatan Kuis Otomatis</h4>
                        
                        <div className="space-y-1">
                          <label className="text-slate-500 block">Tema / Topik Pembelajaran:</label>
                          <input 
                            type="text" 
                            className="bg-white border rounded p-2 text-slate-800 w-full font-semibold"
                            value={aiQuizTopic}
                            onChange={(e) => setAiQuizTopic(e.target.value)}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-slate-500 block">Tingkatan Jenjang Kelas SD/MI:</label>
                          <select 
                            className="bg-white border rounded p-2 text-slate-800 w-full"
                            value={aiQuizGrade}
                            onChange={(e) => setAiQuizGrade(e.target.value)}
                          >
                            <option value="4">Kelas 4 SD/MI</option>
                            <option value="5">Kelas 5 SD/MI</option>
                            <option value="6">Kelas 6 SD/MI</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-slate-500 block">Tipe Soal:</label>
                          <select 
                            className="bg-white border rounded p-2 text-slate-850 w-full font-bold"
                            value={aiQuizType}
                            onChange={(e) => setAiQuizType(e.target.value)}
                          >
                            <option value="Pilihan Ganda">Pilihan Ganda (HOTS)</option>
                            <option value="Benar Salah">Benar / Salah</option>
                            <option value="Isian">Isian Singkat</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-slate-500 block">Jumlah Soal:</label>
                          <input 
                            type="number" 
                            className="bg-white border rounded p-2 text-slate-80 w-full"
                            value={aiQuizCount}
                            onChange={(e) => setAiQuizCount(e.target.value)}
                          />
                        </div>

                        <button
                          onClick={() => handleAiCall("generate-quiz", { topic: aiQuizTopic, grade: aiQuizGrade, type: aiQuizType, count: aiQuizCount })}
                          disabled={aiLoading}
                          className="bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg p-2.5 w-full font-bold"
                        >
                          Generasikan Soal Rapi ✨
                        </button>
                      </div>
                    )}

                    {/* Sub Tab Inputs: AI Modul Maker */}
                    {aiModule === "modul" && (
                      <div className="space-y-3">
                        <h4 className="font-bold text-slate-800">Form AI Pembuat Modul Ajar</h4>
                        
                        <div className="space-y-1">
                          <label className="text-slate-500 block">Mata Pelajaran:</label>
                          <input 
                            type="text" 
                            className="bg-white border rounded p-2 text-slate-80 w-full"
                            value={aiModulSubject}
                            onChange={(e) => setAiModulSubject(e.target.value)}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-slate-500 block">Materi Pembahasan Pokok:</label>
                          <input 
                            type="text" 
                            className="bg-white border rounded p-2 text-slate-850 w-full font-semibold"
                            value={aiModulTopic}
                            onChange={(e) => setAiModulTopic(e.target.value)}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-slate-500 block">Kelas:</label>
                          <select 
                            className="bg-white border rounded p-2 text-slate-80 w-full"
                            value={aiModulGrade}
                            onChange={(e) => setAiModulGrade(e.target.value)}
                          >
                            <option value="4">Kelas 4</option>
                            <option value="5">Kelas 5</option>
                            <option value="6">Kelas 6</option>
                          </select>
                        </div>

                        <button
                          onClick={() => handleAiCall("generate-modul", { topic: aiModulTopic, grade: aiModulGrade, subject: aiModulSubject })}
                          disabled={aiLoading}
                          className="bg-emerald-700 hover:bg-emerald-800 text-white rounded p-2.5 w-full font-bold"
                        >
                          Rancang Modul Ajar Merdeka ✨
                        </button>
                      </div>
                    )}

                    {/* Sub Tab Inputs: AI LKPD Planner */}
                    {aiModule === "lkpd" && (
                      <div className="space-y-3">
                        <h4 className="font-bold text-slate-800">Form AI Rencana LKPD Kreatif</h4>
                        
                        <div className="space-y-1">
                          <label className="text-slate-500 block">Judul / Topik LKPD:</label>
                          <input 
                            type="text" 
                            className="bg-white border rounded p-2 text-slate-80 w-full"
                            value={aiLkpdTopic}
                            onChange={(e) => setAiLkpdTopic(e.target.value)}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-slate-500 block">Mata Pelajaran:</label>
                          <input 
                            type="text" 
                            className="bg-white border rounded p-2 text-slate-80 w-full"
                            value={aiLkpdSubject}
                            onChange={(e) => setAiLkpdSubject(e.target.value)}
                          />
                        </div>

                        <button
                          onClick={() => handleAiCall("generate-lkpd", { topic: aiLkpdTopic, grade: aiLkpdGrade, subject: aiLkpdSubject })}
                          disabled={aiLoading}
                          className="bg-emerald-700 hover:bg-emerald-800 text-white rounded p-2.5 w-full font-bold"
                        >
                          Dapatkan LKPD Interaktif ✨
                        </button>
                      </div>
                    )}

                    {/* Sub Tab Inputs: AI Analisis CP-TP-ATP */}
                    {aiModule === "cptpatp" && (
                      <div className="space-y-3">
                        <h4 className="font-bold text-slate-800">Evaluasi Keselarasan Kurikulum</h4>
                        
                        <div className="space-y-1">
                          <label className="text-slate-550 block font-bold text-[10px]">Capaian Pembelajaran (CP) Kementerian Agama:</label>
                          <textarea 
                            rows={3}
                            className="bg-white border border-slate-300 rounded p-2 text-slate-800 w-full"
                            value={aiCpText}
                            onChange={(e) => setAiCpText(e.target.value)}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-slate-550 block font-bold text-[10px]">Tujuan Pembelajaran (TP) yang Dirancang Guru:</label>
                          <textarea 
                            rows={3}
                            className="bg-white border border-slate-300 rounded p-2 text-slate-800 w-full"
                            value={aiTpText}
                            onChange={(e) => setAiTpText(e.target.value)}
                          />
                        </div>

                        <button
                          onClick={() => handleAiCall("analyze-atp", { cpText: aiCpText, tpText: aiTpText })}
                          disabled={aiLoading}
                          className="bg-emerald-750 bg-emerald-700 hover:bg-emerald-850 text-white rounded-lg p-2.5 w-full font-bold"
                        >
                          Analisis Keselarasan Capaian ✨
                        </button>
                      </div>
                    )}

                  </div>

                  {/* Right Column: Rendering AI Output results nicely */}
                  <div className="lg:col-span-2 border border-slate-205 rounded-xl p-5 bg-white shadow-sm flex flex-col justify-between min-h-[400px]">
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center pb-2 border-b border-rose-100">
                        <span className="font-bold text-slate-400 capitalize">HASIL LUARAN KECERDASAN BUATAN</span>
                        {aiLoading && <span className="text-emerald-700 animate-pulse font-extrabold flex items-center gap-1">☕ Sedang memproses...</span>}
                      </div>

                      {/* Tutor chat history render */}
                      {aiModule === "tutor" && (
                        <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                          {aiChatHistory.map((chat, idx) => (
                            <div 
                              key={idx} 
                              className={`p-3 rounded-xl max-w-[85%] ${
                                chat.sender === "user" 
                                  ? "bg-slate-100 text-slate-800 ml-auto border border-slate-200" 
                                  : "bg-emerald-50 text-emerald-950 border border-emerald-100 font-medium leading-relaxed"
                              }`}
                            >
                              {chat.text}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Displaying raw/formatted JSON responses from Gemini model */}
                      {aiResponse ? (
                        <div className="bg-slate-50 border border-slate-250 rounded-xl p-4 space-y-3 font-medium text-slate-750 leading-relaxed max-h-[380px] overflow-y-auto font-sans">
                          
                          {/* 1. Quiz Response */}
                          {aiModule === "quiz" && Array.isArray(aiResponse) && (
                            <div className="space-y-4">
                              <h4 className="font-extrabold text-sm text-slate-900 border-b pb-1">Draf Lembar Soal Guru Berhasil Dibuat</h4>
                              {aiResponse.map((q: any, i: number) => (
                                <div key={i} className="bg-white p-3 border border-slate-200 rounded-lg">
                                  <p className="font-bold text-slate-800">Pertanyaan {i+1}: {q.question}</p>
                                  {q.options && q.options.length > 0 && (
                                    <div className="grid grid-cols-2 gap-1.5 mt-2 pl-2">
                                      {q.options.map((opt: string) => <div className="p-1 bg-slate-50 border whitespace-pre-wrap rounded text-[10px]" key={opt}>{opt}</div>)}
                                    </div>
                                  )}
                                  <p className="text-emerald-700 font-bold mt-2">Kunci Jawaban: {q.answer}</p>
                                  {q.explanation && <p className="text-slate-400 italic mt-0.5 text-[10px]">Alasan: {q.explanation}</p>}
                                </div>
                              ))}
                            </div>
                          )}

                          {/* 2. Modul Response */}
                          {aiModule === "modul" && aiResponse.title && (
                            <div className="space-y-3">
                              <div className="border-b pb-2 text-center">
                                <h3 className="font-extrabold text-sm text-emerald-800 uppercase">MODUL AJAR KURIKULUM MERDEKA</h3>
                                <p className="font-bold text-slate-800 text-[13px]">{aiResponse.title}</p>
                              </div>
                              <p><strong>Kompetensi Awal:</strong> {aiResponse.kompetensiAwal}</p>
                              <p><strong>Profil Pancasila &amp; RAHMATAN LIL ALAMIN:</strong> {aiResponse.profilPancasila}</p>
                              <p><strong>Tujuan Pelajaran:</strong> {aiResponse.tujuanPembelajaran}</p>
                              <p><strong>Pemahaman Bermakna (HOTS):</strong> {aiResponse.pemahamanBermakna}</p>
                              <p><strong>Pertanyaan Pemantik:</strong> {aiResponse.pertanyaanPemantik}</p>
                              <div className="p-3 bg-white border rounded">
                                <p className="font-extrabold text-slate-800 text-[10px] uppercase mb-1">PROSEDUR KEGIATAN INTI INSTRUKSIONAL:</p>
                                <p className="text-[11px]">{aiResponse.kegiatanInti}</p>
                              </div>
                              <p><strong>Asesmen &amp; Tindak Lanjut:</strong> {aiResponse.asesmenDetail}</p>
                            </div>
                          )}

                          {/* 3. LKPD Response */}
                          {aiModule === "lkpd" && aiResponse.title && (
                            <div className="space-y-3">
                              <div className="text-center bg-indigo-50 border border-indigo-200 p-2.5 rounded-lg mb-2">
                                <h4 className="font-extrabold uppercase text-indigo-900 text-xs">LEMBAR KERJA PESERTA DIDIK (LKPD) KREATIF</h4>
                                <p className="font-bold text-slate-800 text-xs mt-0.5">{aiResponse.title}</p>
                              </div>
                              <p><strong>Tujuan:</strong> {aiResponse.tujuan}</p>
                              <p><strong>Alat &amp; Bahan Utama:</strong> {aiResponse.alatBahan}</p>
                              <div>
                                <p className="font-bold">Langkah-langkah Kegiatan Kelompok:</p>
                                <ol className="list-decimal pl-4 space-y-1 mt-1 text-[11px] text-slate-650 font-medium">
                                  {aiResponse.langkahLangkah?.map((l: string, i: number) => <li key={i}>{l}</li>)}
                                </ol>
                              </div>
                              <div className="bg-amber-50 p-3 rounded border border-amber-205 mt-2">
                                <p className="font-extrabold text-amber-900">Pertanyaan Diskusi Reflektif (HOTS):</p>
                                <ul className="list-disc pl-4 space-y-0.2 mt-1 text-[11px]">
                                  {aiResponse.pertanyaanReflektif?.map((p: string, i: number) => <li key={i}>{p}</li>)}
                                </ul>
                              </div>
                            </div>
                          )}

                          {/* 4. CP-TP-ATP Audit Response */}
                          {aiModule === "cptpatp" && aiResponse.keselarasan && (
                            <div className="space-y-3">
                              <h4 className="font-extrabold text-sm border-b text-slate-800 pb-1">Review Hasil Keselarasan ATP</h4>
                              
                              <div className="p-3 bg-emerald-50 text-emerald-900 rounded border border-emerald-150">
                                <p className="font-bold">Kesimpulan Keselarasan:</p>
                                <p className="mt-1 text-[11px]">{aiResponse.keselarasan}</p>
                              </div>

                              <div>
                                <p className="font-bold">Saran Alur Urutan Tujuan Pembelajaran (ATP) Ideal:</p>
                                <ol className="list-decimal pl-4 space-y-1 mt-1 text-[11px] text-slate-600">
                                  {aiResponse.saranATP?.map((item: string, i: number) => <li key={i}>{item}</li>)}
                                </ol>
                              </div>

                              <div className="grid grid-cols-2 gap-2 mt-2">
                                <div className="p-2 border rounded">
                                  <p className="font-bold text-[10px] text-slate-500">MEDIA & ALOKASI WAKTU</p>
                                  <p className="text-[11px] mt-0.5">{aiResponse.rekomendasiMediaWaktu}</p>
                                </div>
                                <div className="p-2 border rounded">
                                  <p className="font-bold text-[10px] text-slate-500">FORMAT EVALUASI & ASESMEN</p>
                                  <p className="text-[11px] mt-0.5">{aiResponse.rekomendasiAsesmen}</p>
                                </div>
                              </div>
                            </div>
                          )}

                        </div>
                      ) : (
                        aiModule !== "tutor" && !aiLoading && (
                          <div className="text-center py-10 text-slate-400 font-medium">
                            Isi formulir parameter di kolom kiri dan tekan tombol generasikan untuk meluncurkan asisten pembantu kurikulum.
                          </div>
                        )
                      )}
                    </div>

                    {/* Chat Textbox for Tutor (Visible only when Tutor tab is active) */}
                    {aiModule === "tutor" && (
                      <div className="flex gap-2 border-t pt-3 mt-4">
                        <input 
                          type="text" 
                          placeholder="Ketik pertanyaan belajar madrasah Anda ke AI Tutor di sini..."
                          className="bg-slate-50 border border-slate-350 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500 text-slate-850 rounded-xl px-3 py-2 text-xs flex-1"
                          value={aiChatInput}
                          onChange={(e)=>setAiChatInput(e.target.value)}
                          onKeyDown={(e)=>e.key === "Enter" && handleSendTutorChat()}
                        />
                        <button 
                          onClick={() => handleSendTutorChat()}
                          className="bg-emerald-700 hover:bg-emerald-850 text-white rounded-xl px-4 py-2 text-xs font-bold shadow-sm"
                        >
                          Tanyakan AI
                        </button>
                      </div>
                    )}

                  </div>
                </div>
              </div>
            )}

            {/* ====== TAB 8: DASHBOARD ORANG TUA ====== */}
            {activeTab === "orang_tua_dashboard" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border border-indigo-200 p-4 bg-indigo-50/50 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] bg-indigo-100 text-indigo-700 font-bold px-2 py-0.5 rounded">AKUN ORANG TUA</span>
                    <h2 className="text-2xl font-black text-slate-850 mt-1">Portal Wali Murid: Bapak Sutrisno</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Monitoring ananda: <strong className="text-slate-800">Ahmad Rayhan</strong> (Kelas 6-A)</p>
                  </div>
                  <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center font-extrabold text-indigo-800">
                    BS
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-medium text-slate-700">
                  
                  {/* Part 1: Real-time Attendance & Behavior Notification */}
                  <div className="border border-slate-205 rounded-xl p-4 bg-white shadow-sm space-y-3">
                    <h3 className="font-extrabold text-sm text-slate-850 border-b border-slate-100 pb-2">
                       Presensi &amp; Ketuntasan Belajar
                    </h3>
                    
                    <div className="space-y-2.5">
                      <div className="p-2.5 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded flex justify-between items-center">
                        <span>Kehadiran Hari Ini (Sabtu, 20 Juni)</span>
                        <span className="font-black">HADIR (07:12 WIB)</span>
                      </div>
                      
                      <div className="p-2.5 bg-slate-50 border rounded flex justify-between items-center">
                        <span>Total Kehadiran Semester Genap</span>
                        <span className="font-black text-slate-800">125 / 127 Hari</span>
                      </div>

                      <div className="p-2.5 bg-amber-50 text-amber-900 border border-amber-200 rounded flex justify-between items-center">
                        <span>Pengerjaan Tugas Bab 1 IPAS</span>
                        <span className="font-bold">SUDAH DIKUMPUL (Format PDF)</span>
                      </div>
                    </div>
                  </div>

                  {/* Part 2: Teacher general recommendations and notes */}
                  <div className="border border-slate-205 rounded-xl p-4 bg-white shadow-sm space-y-3">
                    <h3 className="font-extrabold text-sm text-slate-850 border-b border-slate-100 pb-2">
                      Catatan &amp; Pembiasaan Hari Ini
                    </h3>

                    <div className="p-3 bg-violet-50 text-violet-900 rounded border border-violet-150 leading-relaxed italic">
                      &quot;Rayhan hari ini sangat aktif mendemonstrasikan penyerbukan pada kembang sepatu di kuis. Sikap sopan santun (akhlakul karimah) di mushola sangat baik, mohon dipertahankan nggih Bapak.&quot;
                      <p className="text-[10px] text-right text-slate-500 font-bold uppercase mt-2">— Ustadz Eko Prasetyo, S.Pd.I</p>
                    </div>

                    <div className="p-2.5 bg-slate-50 border rounded text-[11px] space-y-1">
                      <p className="font-extrabold text-slate-705 uppercase text-[10px]">Agenda Sekolah Besok Minggu:</p>
                      <p>• Libur Akademik mingguan - Persiapan Belajar di Rumah.</p>
                    </div>
                  </div>

                  {/* Part 3: Communication options to WhatsApp/Teacher */}
                  <div className="border border-slate-205 rounded-xl p-4 bg-white shadow-sm space-y-3">
                    <h3 className="font-extrabold text-sm text-slate-850 border-b border-slate-100 pb-2">
                      Hubungi Guru Pengajar (Wali Kelas)
                    </h3>
                    <p className="text-slate-500">
                      Anda dapat berkonsultasi mengenai perkembangan karakter, tilawah, hafalan, atau nilai rapor ananda.
                    </p>

                    <div className="space-y-2">
                      <button 
                        onClick={() => alert("Simulasi: Mengirim Chat konsultasi via WhatsApp Sekolah MIN 1 Banyuwangi.")}
                        className="w-full bg-emerald-600 text-white font-bold p-2.5 rounded-lg border hover:bg-emerald-700 block text-center"
                      >
                        Hubungi Ustadz Eko (Wali Kelas 6-A)
                      </button>
                      
                      <button 
                        onClick={() => alert("Simulasi: Masuk ke grup Paguyuban Wali Kelas 6-A.")}
                        className="w-full bg-slate-800 text-white font-bold p-2.5 rounded-lg border hover:bg-slate-900 block text-center"
                      >
                        Grup Paguyuban Kelas 6-A
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* ====== TAB 9: SUPERVISI & JURNAL GURU (SUPERVISOR/GURU ONLY) ====== */}
            {activeTab === "supervisi" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h2 className="text-2xl font-black text-slate-850">Dashboard Jurnal Mengajar &amp; Supervisi Kepala Madrasah</h2>
                    <p className="text-sm text-slate-500">Bahan evaluasi kelayakan mengajar untuk Pimpinan MIN 1 Banyuwangi.</p>
                  </div>
                  <span className="bg-amber-100 text-amber-800 text-xs px-3 py-1 rounded-full font-bold">Menu Khusus Guru &amp; Staff</span>
                </div>

                {/* ====== SEKSI STATISTIK KEHADIRAN MINGGUAN INTERAKTIF ====== */}
                <div id="attendance-statistics-section" className="border border-slate-200 rounded-2xl p-5 shadow-sm bg-white space-y-5">
                  
                  {/* Section Title Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-1 border-b border-slate-100">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] uppercase font-black tracking-wider px-2.5 py-0.5 rounded-full">
                          Integrated AI Analytics
                        </span>
                        <span className="bg-blue-100 text-blue-800 text-[10px] uppercase font-black tracking-wider px-2.5 py-0.5 rounded-full animate-pulse">
                          Interaktif &amp; Real-time
                        </span>
                      </div>
                      <h3 className="font-extrabold text-slate-800 text-lg md:text-xl flex items-center gap-2 mt-1.55">
                        <Activity className="w-5 h-5 text-emerald-600 font-bold" />
                        Analisis &amp; Grafik Statistik Kehadiran Siswa
                      </h3>
                      <p className="text-xs text-slate-550 mt-0.5 font-medium">
                        Sistem pelaporan kehadiran terpadu untuk pendeteksian dini ketidakhadiran kronis siswa MIN 1 Banyuwangi.
                      </p>
                    </div>

                    {/* View Switcher Tabs inside Section Header */}
                    <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shrink-0 self-start md:self-center">
                      <button
                        type="button"
                        onClick={() => setAttendanceViewMode("weekly")}
                        className={`text-xs px-3.5 py-1.5 font-black rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                          attendanceViewMode === "weekly"
                            ? "bg-white text-slate-850 shadow-sm border border-slate-200/40"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        🗓️ Mingguan
                      </button>
                      <button
                        type="button"
                        onClick={() => setAttendanceViewMode("monthly")}
                        className={`text-xs px-3.5 py-1.5 font-black rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                          attendanceViewMode === "monthly"
                            ? "bg-white text-slate-850 shadow-sm border border-slate-200/40"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        📈 Bulanan &amp; Absensi Kronis
                      </button>
                    </div>
                  </div>

                  {attendanceViewMode === "weekly" ? (
                    /* ================= VIEW 1: STATISTIK MINGGUAN ================= */
                    <div className="space-y-4 animate-fadeIn">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                        <div>
                          <p className="text-xs font-bold text-slate-700 flex items-center gap-1">
                            <span>Saringan Aktif:</span>
                            <span className="text-emerald-700 font-extrabold">{selectedAttendanceClass}</span>
                            <span>•</span>
                            <span className="text-blue-700 font-extrabold">{selectedAttendanceWeek}</span>
                          </p>
                        </div>

                        {/* Controls Toolbar */}
                        <div className="flex flex-wrap items-center gap-2">
                          {/* Class filter selection */}
                          <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg border border-slate-200">
                            <span className="text-[9px] font-extrabold text-slate-500 uppercase px-1">Kelas:</span>
                            <select
                              value={selectedAttendanceClass}
                              onChange={(e) => setSelectedAttendanceClass(e.target.value)}
                              className="bg-transparent text-[11px] font-bold text-slate-800 focus:outline-none cursor-pointer pr-1"
                            >
                              <option value="Semua Kelas">Semua Kelas</option>
                              <option value="Kelas 6-A">Kelas 6-A</option>
                              <option value="Kelas 6-B">Kelas 6-B</option>
                              <option value="Kelas 5-A">Kelas 5-A</option>
                            </select>
                          </div>

                          {/* Week filter selection */}
                          <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg border border-slate-200">
                            <span className="text-[9px] font-extrabold text-slate-500 uppercase px-1">Minggu:</span>
                            <select
                              value={selectedAttendanceWeek}
                              onChange={(e) => setSelectedAttendanceWeek(e.target.value)}
                              className="bg-transparent text-[11px] font-bold text-slate-800 focus:outline-none cursor-pointer pr-1"
                            >
                              <option value="Minggu 3 (Awal Juni)">Minggu 3 (Awal Juni)</option>
                              <option value="Minggu 2 (Akhir Mei)">Minggu 2 (Akhir Mei)</option>
                              <option value="Minggu 1 (Tengah Mei)">Minggu 1 (Tengah Mei)</option>
                            </select>
                          </div>

                          {/* Chart Type Selection */}
                          <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-slate-200">
                            {(["bar", "line", "area"] as const).map((type) => (
                              <button
                                key={type}
                                type="button"
                                onClick={() => setSelectedAttendanceChartType(type)}
                                className={`text-[10px] px-2.5 py-1 font-bold rounded transition ${
                                  selectedAttendanceChartType === type
                                    ? "bg-slate-800 text-white shadow-xs"
                                    : "text-slate-550 hover:text-slate-850"
                                }`}
                              >
                                {type === "bar" ? "Batang" : type === "line" ? "Garis" : "Area"}
                              </button>
                            ))}
                          </div>

                          {/* Export Button */}
                          <button
                            type="button"
                            onClick={() => {
                              addToast(
                                "📥 Laporan Presensi Diekspor",
                                `Statistik Presensi Mingguan (${selectedAttendanceClass} - ${selectedAttendanceWeek}) berhasil diekspor sebagai file excel .xlsx`,
                                "success"
                              );
                            }}
                            className="inline-flex items-center gap-1 text-[10px] px-2.5 py-1.5 font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition"
                          >
                            <Download className="w-3 h-3" />
                            Ekspor
                          </button>
                        </div>
                      </div>

                      {(() => {
                        const currentData = ATTENDANCE_STATISTICS_DATA[selectedAttendanceClass]?.[selectedAttendanceWeek] || [];
                        const totalDays = currentData.length || 1;
                        const avgHadir = Math.round(currentData.reduce((acc, curr) => acc + curr.hadir, 0) / totalDays);
                        const totalSakit = currentData.reduce((acc, curr) => acc + curr.sakit, 0);
                        const totalIzin = currentData.reduce((acc, curr) => acc + curr.izin, 0);
                        const totalAlpa = currentData.reduce((acc, curr) => acc + curr.alpa, 0);

                        let insightText = "";
                        let insightType: "success" | "warning" | "info" = "info";
                        if (avgHadir >= 97) {
                          insightText = "Persentase kehadiran luar biasa! Komitmen pembelajaran yang sangat baik. Madrasah merekomendasikan guru untuk memberikan apresiasi verbal di awal sesi kelas.";
                          insightType = "success";
                        } else if (avgHadir < 95 || totalAlpa > 3) {
                          insightText = "Deteksi penurunan tingkat presensi atau kenaikan ketidakhadiran tanpa keterangan (Alpa). Sangat direkomendasikan bagi wali kelas untuk melakukan panggilan telepon langsung kepada orang tua siswa terkait.";
                          insightType = "warning";
                        } else {
                          insightText = "Rasio presensi siswa dalam koridor aman. Tetap pantau kesehatan siswa pada pergantian cuaca ekstrem Banyuwangi untuk menekan jumlah siswa sakit.";
                          insightType = "info";
                        }

                        return (
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 font-extrabold text-sm shrink-0">
                                  %
                                </div>
                                <div>
                                  <p className="text-[10px] text-slate-400 font-bold uppercase leading-none">Rata-Rata Hadir</p>
                                  <p className="text-sm font-black text-slate-850 mt-1">{avgHadir}%</p>
                                </div>
                              </div>

                              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600 font-extrabold text-sm shrink-0">
                                  🤒
                                </div>
                                <div>
                                  <p className="text-[10px] text-slate-400 font-bold uppercase leading-none">Total Sakit</p>
                                  <p className="text-sm font-black text-slate-850 mt-1">{totalSakit} Siswa</p>
                                </div>
                              </div>

                              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 font-extrabold text-sm shrink-0">
                                  ✉️
                                </div>
                                <div>
                                  <p className="text-[10px] text-slate-400 font-bold uppercase leading-none">Total Izin</p>
                                  <p className="text-sm font-black text-slate-850 mt-1">{totalIzin} Siswa</p>
                                </div>
                              </div>

                              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center text-rose-600 font-extrabold text-sm shrink-0">
                                  ⚠️
                                </div>
                                <div>
                                  <p className="text-[10px] text-slate-400 font-bold uppercase leading-none">Total Alpa</p>
                                  <p className="text-sm font-black text-slate-850 mt-1">{totalAlpa} Siswa</p>
                                </div>
                              </div>
                            </div>

                            {/* Chart Render Block */}
                            <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4">
                              <div className="h-64 sm:h-72 w-full text-slate-705">
                                <ResponsiveContainer width="100%" height="100%">
                                  {selectedAttendanceChartType === "bar" ? (
                                    <BarChart
                                      data={currentData}
                                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                                    >
                                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                      <XAxis dataKey="day" tick={{ fontSize: 11, fontWeight: 700, fill: '#64748b' }} axisLine={false} tickLine={false} />
                                      <YAxis domain={[0, 100]} tick={{ fontSize: 10, fontWeight: 500 }} axisLine={false} tickLine={false} />
                                      <Tooltip 
                                        contentStyle={{ backgroundColor: "#1e293b", borderRadius: "12px", border: "none", color: "#fff", fontSize: "11px" }}
                                        formatter={(value: any, name: any) => {
                                          if (name === "hadir") return [`${value}%`, "Kehadiran"];
                                          if (name === "sakit") return [`${value} Anak`, "Sakit"];
                                          if (name === "izin") return [`${value} Anak`, "Izin"];
                                          if (name === "alpa") return [`${value} Anak`, "Alpa (Tanpa Keterangan)"];
                                          return [value, name];
                                        }}
                                      />
                                      <Legend wrapperStyle={{ fontSize: "11px", fontWeight: 700 }} />
                                      <Bar dataKey="hadir" name="Kehadiran (%)" fill="#10b981" radius={[4, 4, 0, 0]} barSize={24} />
                                      <Bar dataKey="sakit" name="Sakit" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={12} />
                                      <Bar dataKey="izin" name="Izin" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={12} />
                                      <Bar dataKey="alpa" name="Alpa" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={12} />
                                    </BarChart>
                                  ) : selectedAttendanceChartType === "line" ? (
                                    <LineChart
                                      data={currentData}
                                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                                    >
                                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                      <XAxis dataKey="day" tick={{ fontSize: 11, fontWeight: 700, fill: '#64748b' }} />
                                      <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                                      <Tooltip contentStyle={{ backgroundColor: "#1e293b", borderRadius: "12px", border: "none", color: "#fff", fontSize: "11px" }} />
                                      <Legend wrapperStyle={{ fontSize: "11px", fontWeight: 700 }} />
                                      <Line type="monotone" dataKey="hadir" name="Kehadiran (%)" stroke="#10b981" strokeWidth={3} activeDot={{ r: 6 }} />
                                      <Line type="monotone" dataKey="sakit" name="Sakit" stroke="#f59e0b" strokeWidth={2} />
                                      <Line type="monotone" dataKey="izin" name="Izin" stroke="#6366f1" strokeWidth={2} />
                                      <Line type="monotone" dataKey="alpa" name="Alpa" stroke="#f43f5e" strokeWidth={2} />
                                    </LineChart>
                                  ) : (
                                    <AreaChart
                                      data={currentData}
                                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                                    >
                                      <defs>
                                        <linearGradient id="colorHadir" x1="0" y1="0" x2="0" y2="1">
                                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                                          <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                                        </linearGradient>
                                      </defs>
                                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                      <XAxis dataKey="day" tick={{ fontSize: 11, fontWeight: 700, fill: '#64748b' }} />
                                      <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                                      <Tooltip contentStyle={{ backgroundColor: "#1e293b", borderRadius: "12px", border: "none", color: "#fff", fontSize: "11px" }} />
                                      <Legend wrapperStyle={{ fontSize: "11px", fontWeight: 700 }} />
                                      <Area type="monotone" dataKey="hadir" name="Kehadiran (%)" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorHadir)" />
                                      <Area type="monotone" dataKey="sakit" name="Sakit" stroke="#f59e0b" strokeWidth={1} fill="#f59e0b" fillOpacity={0.05} />
                                      <Area type="monotone" dataKey="izin" name="Izin" stroke="#6366f1" strokeWidth={1} fill="#6366f1" fillOpacity={0.05} />
                                      <Area type="monotone" dataKey="alpa" name="Alpa" stroke="#f43f5e" strokeWidth={1} fill="#f43f5e" fillOpacity={0.05} />
                                    </AreaChart>
                                  )}
                                </ResponsiveContainer>
                              </div>
                            </div>

                            {/* Smart AI Recommender Card */}
                            <div className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                              insightType === "success" 
                                ? "bg-emerald-50 border-emerald-150 text-emerald-800"
                                : insightType === "warning"
                                ? "bg-rose-50 border-rose-150 text-rose-800"
                                : "bg-blue-50 border-blue-150 text-blue-800"
                            }`}>
                              <span className="text-base shrink-0">💡</span>
                              <div className="space-y-0.5">
                                <h4 className="font-bold text-xs">Rekomendasi AI Asisten Supervisi</h4>
                                <p className="text-[10.5px] leading-relaxed font-semibold opacity-90">{insightText}</p>
                              </div>
                            </div>

                            {/* Toggle Day-by-Day Table */}
                            <div className="pt-1">
                              <button
                                type="button"
                                onClick={() => setShowAttendanceTable(!showAttendanceTable)}
                                className="text-[11px] font-extrabold text-slate-500 hover:text-emerald-700 hover:underline flex items-center gap-1 cursor-pointer"
                              >
                                <span>{showAttendanceTable ? "Sembunyikan" : "Tampilkan"} Data Rincian Presensi Harian</span>
                                <span className="text-[9px]">{showAttendanceTable ? "▲" : "▼"}</span>
                              </button>

                              {showAttendanceTable && (
                                <div className="mt-3 overflow-x-auto border border-slate-200 rounded-xl bg-white">
                                  <table className="w-full text-left border-collapse table-auto text-[11px] text-slate-700 font-medium font-sans">
                                    <thead>
                                      <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-black uppercase tracking-wider text-slate-500">
                                        <th className="p-2.5 pl-4">Hari/Sesi</th>
                                        <th className="p-2.5 text-center">Persentase Hadir</th>
                                        <th className="p-2.5 text-center">Sakit (Siswa)</th>
                                        <th className="p-2.5 text-center">Izin (Siswa)</th>
                                        <th className="p-2.5 text-center">Alpa/PPD (Siswa)</th>
                                        <th className="p-2.5 pr-4 text-right">Status Kesehatan Kelas</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {currentData.map((d) => (
                                        <tr key={d.day} className="border-b last:border-b-0 border-slate-100 hover:bg-slate-50/40">
                                          <td className="p-2.5 pl-4 font-bold text-slate-800">{d.day}</td>
                                          <td className="p-2.5 text-center font-black text-emerald-600">{d.hadir}%</td>
                                          <td className="p-2.5 text-center font-semibold text-amber-600">{d.sakit}</td>
                                          <td className="p-2.5 text-center font-semibold text-indigo-600">{d.izin}</td>
                                          <td className="p-2.5 text-center font-semibold text-rose-600">{d.alpa}</td>
                                          <td className="p-2.5 pr-4 text-right font-bold text-slate-500">
                                            {d.sakit > 3 ? "Perhatian Medis" : d.alpa > 1 ? "Butuh Tindak Lanjut" : "Kondusif"}
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  ) : (
                    /* ================= VIEW 2: TREN KEHADIRAN BULANAN (REQUESTED) ================= */
                    <div className="space-y-5 animate-fadeIn">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                        <div>
                          <p className="text-xs font-bold text-slate-700 flex items-center gap-1">
                            <span>Saringan Aktif:</span>
                            <span className="text-emerald-700 font-extrabold">{selectedAttendanceClass}</span>
                            <span>• Semester Genap 2026</span>
                          </p>
                        </div>

                        {/* Controls Toolbar for Monthly App */}
                        <div className="flex flex-wrap items-center gap-2">
                          {/* Class filter selection */}
                          <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg border border-slate-200">
                            <span className="text-[9px] font-extrabold text-slate-500 uppercase px-1">Kelas:</span>
                            <select
                              value={selectedAttendanceClass}
                              onChange={(e) => setSelectedAttendanceClass(e.target.value)}
                              className="bg-transparent text-[11px] font-bold text-slate-800 focus:outline-none cursor-pointer pr-1"
                            >
                              <option value="Semua Kelas">Semua Kelas</option>
                              <option value="Kelas 6-A">Kelas 6-A</option>
                              <option value="Kelas 6-B">Kelas 6-B</option>
                              <option value="Kelas 5-A">Kelas 5-A</option>
                            </select>
                          </div>

                          {/* Chart Type Selection */}
                          <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-slate-200">
                            {(["bar", "line", "area"] as const).map((type) => (
                              <button
                                key={type}
                                type="button"
                                onClick={() => setSelectedMonthlyChartType(type)}
                                className={`text-[10px] px-2.5 py-1 font-bold rounded transition ${
                                  selectedMonthlyChartType === type
                                    ? "bg-slate-800 text-white shadow-xs"
                                    : "text-slate-550 hover:text-slate-850"
                                }`}
                              >
                                {type === "bar" ? "Batang" : type === "line" ? "Garis" : "Area"}
                              </button>
                            ))}
                          </div>

                          {/* Export Button */}
                          <button
                            type="button"
                            onClick={() => {
                              addToast(
                                "📊 Laporan Bulanan Diekspor",
                                `Data Tren Kehadiran Bulanan Semester Genap (${selectedAttendanceClass}) berhasil diekspor sebagai file laporan evaluasi .xlsx`,
                                "success"
                              );
                            }}
                            className="inline-flex items-center gap-1 text-[10px] px-2.5 py-1.5 font-bold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition"
                          >
                            <Download className="w-3 h-3" />
                            Ekspor Tren
                          </button>
                        </div>
                      </div>

                      {(() => {
                        const monthlyData = MONTHLY_ATTENDANCE_DATA[selectedAttendanceClass] || [];
                        const totalMonths = monthlyData.length || 1;
                        const avgHadir = (monthlyData.reduce((acc, curr) => acc + curr.hadir, 0) / totalMonths).toFixed(1);
                        const totalSakit = monthlyData.reduce((acc, curr) => acc + curr.sakit, 0);
                        const totalIzin = monthlyData.reduce((acc, curr) => acc + curr.izin, 0);
                        const totalAlpa = monthlyData.reduce((acc, curr) => acc + curr.alpa, 0);
                        const totalChronicRiskCount = monthlyData.reduce((acc, curr) => Math.max(acc, curr.chronicAbsenteeCount), 0);

                        // Recommendation and highlights
                        let monthlyInsightText = "";
                        let monthlyInsightType: "success" | "warning" | "info" = "info";

                        const numAvgHadir = parseFloat(avgHadir);
                        if (numAvgHadir >= 96.5) {
                          monthlyInsightText = "Tren Kehadiran Jangka Panjang Sangat Sehat (Kategori Prima). Siswa menunjukkan minat belajar yang konsisten tinggi sepanjang semester. Rekomendasi: Pertahankan program iklim madrasah ramah anak.";
                          monthlyInsightType = "success";
                        } else if (numAvgHadir < 95.0 || totalAlpa > 15) {
                          monthlyInsightText = "Deteksi Bahaya Ketidakhadiran Kronis (Chronic Absenteeism Warning). Rerata kehadiran kumulatif menurun. Faktor utama adalah akumulasi libur kejepit dan izin sakit beruntun. Segera lakukan sosialisasi pentingnya kehadiran di tengah semester.";
                          monthlyInsightType = "warning";
                        } else {
                          monthlyInsightText = "Statistik kehadiran bulanan stabil dalam standar mutu akademis madrasah. Terdapat beberapa catatan ketidakhadiran berulang pada murid tertentu yang memerlukan pendekatan individual.";
                          monthlyInsightType = "info";
                        }

                        // Filter the registered students with chronic absenteeism risks
                        const filteredStudents = CHRONIC_ABSENTEES.filter(
                          (std) => selectedAttendanceClass === "Semua Kelas" || std.class === selectedAttendanceClass
                        );

                        return (
                          <div className="space-y-5">
                            {/* Monthly Overview Stats Row */}
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                              <div className="bg-emerald-50/55 border border-emerald-100 p-3.5 rounded-xl flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 font-extrabold text-sm shrink-0">
                                  📈
                                </div>
                                <div>
                                  <p className="text-[10px] text-slate-500 font-black uppercase leading-none">Rata-rata Hadir</p>
                                  <p className="text-sm font-black text-slate-850 mt-1">{avgHadir}%</p>
                                </div>
                              </div>

                              <div className="bg-amber-50/55 border border-amber-100 p-3.5 rounded-xl flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600 font-extrabold text-[11px] shrink-0">
                                  🤒
                                </div>
                                <div>
                                  <p className="text-[10px] text-slate-550 font-black uppercase leading-none">Akm. Sakit</p>
                                  <p className="text-sm font-black text-slate-850 mt-1">{totalSakit} Anak</p>
                                </div>
                              </div>

                              <div className="bg-indigo-50/55 border border-indigo-150 p-3.5 rounded-xl flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 font-extrabold text-[11px] shrink-0">
                                  ✉️
                                </div>
                                <div>
                                  <p className="text-[10px] text-slate-550 font-black uppercase leading-none">Akm. Izin</p>
                                  <p className="text-sm font-black text-slate-850 mt-1">{totalIzin} Anak</p>
                                </div>
                              </div>

                              <div className="bg-rose-50/55 border border-rose-100 p-3.5 rounded-xl flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center text-rose-600 font-extrabold text-[11px] shrink-0">
                                  🚫
                                </div>
                                <div>
                                  <p className="text-[10px] text-slate-550 font-black uppercase leading-none">Akm. Alpa</p>
                                  <p className="text-sm font-black text-slate-850 mt-1">{totalAlpa} Anak</p>
                                </div>
                              </div>

                              <div className="bg-violet-50/55 border border-violet-100 p-3.5 rounded-xl flex items-center gap-3 col-span-2 md:col-span-1">
                                <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center text-violet-600 font-extrabold text-sm shrink-0">
                                  ⚠️
                                </div>
                                <div>
                                  <p className="text-[10px] text-slate-550 font-black uppercase leading-none">Deteksi Risiko</p>
                                  <p className="text-sm font-black text-rose-700 mt-1">~{totalChronicRiskCount} Murid</p>
                                </div>
                              </div>
                            </div>

                            {/* Monthly Recharts block */}
                            <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4">
                              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3 pb-2 border-b border-slate-200/50">
                                <h4 className="text-xs font-black text-slate-700 uppercase tracking-wide">
                                  Grafik Tren Kumulatif Kehadiran Bulanan (Januari - Juni 2026)
                                </h4>
                                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-semibold bg-white px-2 py-0.5 rounded border">
                                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span> % Kehadiran (Target &gt;95%)
                                </div>
                              </div>

                              <div className="h-64 sm:h-72 w-full text-slate-705">
                                <ResponsiveContainer width="100%" height="100%">
                                  {selectedMonthlyChartType === "bar" ? (
                                    <BarChart
                                      data={monthlyData}
                                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                                    >
                                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                      <XAxis dataKey="month" tick={{ fontSize: 11, fontWeight: 700, fill: '#64748b' }} axisLine={false} tickLine={false} />
                                      <YAxis domain={[80, 100]} tick={{ fontSize: 10, fontWeight: 500 }} axisLine={false} tickLine={false} />
                                      <Tooltip 
                                        contentStyle={{ backgroundColor: "#1e293b", borderRadius: "12px", border: "none", color: "#fff", fontSize: "11px" }}
                                        formatter={(value: any, name: any) => {
                                          if (name === "hadir") return [`${value}%`, "Kehadiran Rerata"];
                                          if (name === "sakit") return [`${value} Kasus`, "Sakit Kumulatif"];
                                          if (name === "izin") return [`${value} Kasus`, "Izin Kumulatif"];
                                          if (name === "alpa") return [`${value} Kasus`, "Alpa Kumulatif"];
                                          if (name === "chronicAbsenteeCount") return [`${value} Anak`, "Siswa Berisiko Absen Kronis"];
                                          return [value, name];
                                        }}
                                      />
                                      <Legend wrapperStyle={{ fontSize: "11.5px", fontWeight: 750 }} />
                                      <Bar dataKey="hadir" name="Kehadiran (%)" fill="#10b981" radius={[4, 4, 0, 0]} barSize={26} />
                                      <Bar dataKey="sakit" name="Sakit (Kasus)" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={10} />
                                      <Bar dataKey="izin" name="Izin (Kasus)" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={10} />
                                      <Bar dataKey="alpa" name="Alpa (Kasus)" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={10} />
                                    </BarChart>
                                  ) : selectedMonthlyChartType === "line" ? (
                                    <LineChart
                                      data={monthlyData}
                                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                                    >
                                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                      <XAxis dataKey="month" tick={{ fontSize: 11, fontWeight: 700, fill: '#64748b' }} />
                                      <YAxis domain={[80, 100]} tick={{ fontSize: 10 }} />
                                      <Tooltip contentStyle={{ backgroundColor: "#1e293b", borderRadius: "12px", border: "none", color: "#fff", fontSize: "11px" }} />
                                      <Legend wrapperStyle={{ fontSize: "11px", fontWeight: 700 }} />
                                      <Line type="monotone" dataKey="hadir" name="Rata-Rata Kehadiran (%)" stroke="#10b981" strokeWidth={3} activeDot={{ r: 7 }} />
                                      <Line type="monotone" dataKey="sakit" name="Total Sakit (Kasus)" stroke="#f59e0b" strokeWidth={2} />
                                      <Line type="monotone" dataKey="izin" name="Total Izin (Kasus)" stroke="#6366f1" strokeWidth={2} />
                                      <Line type="monotone" dataKey="alpa" name="Total Alpa (Kasus)" stroke="#f43f5e" strokeWidth={2} />
                                    </LineChart>
                                  ) : (
                                    <AreaChart
                                      data={monthlyData}
                                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                                    >
                                      <defs>
                                        <linearGradient id="colorMonthlyHadirGrad" x1="0" y1="0" x2="0" y2="1">
                                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                                          <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                                        </linearGradient>
                                      </defs>
                                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                      <XAxis dataKey="month" tick={{ fontSize: 11, fontWeight: 700, fill: '#64748b' }} />
                                      <YAxis domain={[80, 100]} tick={{ fontSize: 10 }} />
                                      <Tooltip contentStyle={{ backgroundColor: "#1e293b", borderRadius: "12px", border: "none", color: "#fff", fontSize: "11px" }} />
                                      <Legend wrapperStyle={{ fontSize: "11px", fontWeight: 700 }} />
                                      <Area type="monotone" dataKey="hadir" name="Kehadiran Rerata (%)" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorMonthlyHadirGrad)" />
                                      <Area type="monotone" dataKey="sakit" name="Sakit" stroke="#f59e0b" strokeWidth={1.5} fill="#f59e0b" fillOpacity={0.05} />
                                      <Area type="monotone" dataKey="izin" name="Izin" stroke="#6366f1" strokeWidth={1.5} fill="#6366f1" fillOpacity={0.05} />
                                      <Area type="monotone" dataKey="alpa" name="Alpa" stroke="#f43f5e" strokeWidth={1.5} fill="#f43f5e" fillOpacity={0.05} />
                                    </AreaChart>
                                  )}
                                </ResponsiveContainer>
                              </div>
                            </div>

                            {/* Monthly Smart AI Advisory Card */}
                            <div className={`p-4 rounded-xl border flex items-start gap-3.5 leading-relaxed ${
                              monthlyInsightType === "success" 
                                ? "bg-emerald-50 border-emerald-150 text-emerald-800"
                                : monthlyInsightType === "warning"
                                ? "bg-rose-50 border-rose-150 text-rose-800"
                                : "bg-blue-50 border-blue-150 text-blue-800"
                            }`}>
                              <span className="text-lg shrink-0 mt-0.5">🤖</span>
                              <div className="space-y-1">
                                <h4 className="font-extrabold text-xs tracking-wider uppercase">Rekomendasi AI Penasihat Absensi Madrasah</h4>
                                <p className="text-[11px] leading-relaxed font-semibold opacity-95">{monthlyInsightText}</p>
                              </div>
                            </div>

                            {/* MODULE: INTERAKTIF DETEKSI ABSENSI KRONIS JANGKA PANJANG */}
                            <div className="border border-rose-100 rounded-2xl p-4 bg-rose-50/20 space-y-3.5">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-rose-100/60 pb-3">
                                <div>
                                  <h4 className="font-black text-rose-950 text-sm flex items-center gap-1.5">
                                    <span>⚠️</span> 
                                    Siswa Tergolong Risiko Absensi Kronis (Kehadiran Kumulatif &lt;91%)
                                  </h4>
                                  <p className="text-[10.5px] text-slate-500 font-medium">
                                    Deteksi otomatis siswa yang telah melewati ambang batas ketidakhadiran wajar semester ini.
                                  </p>
                                </div>
                                <div className="bg-rose-100 text-rose-900 text-[10px] font-black px-2.5 py-1 rounded-full shrink-0 self-start sm:self-center">
                                  {filteredStudents.length} Terdeteksi ({selectedAttendanceClass})
                                </div>
                              </div>

                              {filteredStudents.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                                  {filteredStudents.map((std) => (
                                    <div key={std.name} className="bg-white border border-rose-150/50 rounded-xl p-3 shadow-xs hover:shadow-md transition duration-200 flex flex-col justify-between space-y-3">
                                      <div className="space-y-2">
                                        <div className="flex justify-between items-start gap-1">
                                          <div>
                                            <h5 className="font-black text-slate-850 text-xs">{std.name}</h5>
                                            <p className="text-[10px] text-slate-400 font-bold uppercase">{std.class}</p>
                                          </div>
                                          <div className="text-right">
                                            <span className={`inline-block text-[10px] font-black px-2 py-0.5 rounded-full ${
                                              std.status === "Sangat Tinggi"
                                                ? "bg-rose-100 text-rose-700"
                                                : std.status === "Tinggi"
                                                ? "bg-amber-100 text-amber-700"
                                                : "bg-indigo-150 text-indigo-700"
                                            }`}>
                                              Risiko {std.status}
                                            </span>
                                            <p className="text-[11px] font-extrabold text-rose-600 mt-1">{std.attendanceRate}% Hadir</p>
                                          </div>
                                        </div>

                                        <div className="p-2 bg-slate-50 rounded-lg text-[10px] text-slate-650 grid grid-cols-3 gap-1 text-center font-bold">
                                          <div>
                                            <span className="text-slate-400 block text-[9px] uppercase font-black">Sakit</span>
                                            <span className="text-slate-700 text-xs font-black">{std.totalAbsences - std.alpaDays} Hari</span>
                                          </div>
                                          <div className="border-x border-slate-200">
                                            <span className="text-slate-400 block text-[9px] uppercase font-black">Alpa / Tanpa Keterangan</span>
                                            <span className="text-rose-600 text-xs font-black">{std.alpaDays} Hari</span>
                                          </div>
                                          <div>
                                            <span className="text-slate-400 block text-[9px] uppercase font-black">Mangkir Kumulatif</span>
                                            <span className="text-slate-705 text-xs font-black">{std.totalAbsences} Hari</span>
                                          </div>
                                        </div>

                                        <p className="text-[10.5px] italic text-slate-600 leading-relaxed font-semibold bg-amber-50/50 p-2 rounded-lg border border-amber-100/40">
                                          &ldquo;{std.notes}&rdquo;
                                        </p>
                                      </div>

                                      {/* Operational actions for the teacher to identify and fix absenteeism */}
                                      <div className="grid grid-cols-3 gap-1.5 pt-2 mt-2 border-t border-slate-100 font-medium">
                                        <button
                                          type="button"
                                          onClick={() => alert(`Simulasi: Membuka Whatsapp API untuk mengirim pesan peringatan dini absensi kepada orang tua/wali dari ${std.name}`)}
                                          className="text-[9px] font-black text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded p-1.5 flex justify-center items-center gap-1 cursor-pointer transition"
                                        >
                                          📱 Hubungi Wali
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => alert(`Simulasi: Mencetak Surat Pemanggilan Orang Tua Resmi MIN 1 Banyuwangi Kehadiran di bawah 90% atas murid ${std.name}`)}
                                          className="text-[9px] font-black text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded p-1.5 flex justify-center items-center gap-1 cursor-pointer transition"
                                        >
                                          ✉️ Panggil Ortu
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            const counselResult = prompt(`Tulis ringkasan hasil konseling/penanganan home visit untuk ${std.name}:`, "Sudah dikunjungi, ananda setuju rutin dijemput paguyuban.");
                                            if (counselResult) {
                                              addToast(
                                                "✅ Catatan Konseling Disimpan",
                                                `Riwayat tindak lanjut absensi untuk ${std.name} berhasil dimutakhirkan.`,
                                                "success"
                                              );
                                            }
                                          }}
                                          className="text-[9px] font-black text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded p-1.5 flex justify-center items-center gap-1 cursor-pointer transition"
                                        >
                                          📝 Catat Konseling
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-center py-6 text-slate-400 font-bold text-xs bg-white border rounded-xl">
                                  🎉 Hebat! Tidak ada siswa dengan risiko absensi kronis di pilihan {selectedAttendanceClass} semester ini.
                                </p>
                              )}
                            </div>

                            {/* Toggle Monthly Raw Details Table */}
                            <div className="pt-1">
                              <button
                                type="button"
                                onClick={() => setShowMonthlyAttendanceTable(!showMonthlyAttendanceTable)}
                                className="text-[11px] font-extrabold text-slate-500 hover:text-emerald-700 hover:underline flex items-center gap-1 cursor-pointer"
                              >
                                <span>{showMonthlyAttendanceTable ? "Sembunyikan" : "Tampilkan"} Data Rincian Tren Presensi Bulanan</span>
                                <span className="text-[9px]">{showMonthlyAttendanceTable ? "▲" : "▼"}</span>
                              </button>

                              {showMonthlyAttendanceTable && (
                                <div className="mt-3 overflow-x-auto border border-slate-200 rounded-xl bg-white">
                                  <table className="w-full text-left border-collapse table-auto text-[11px] text-slate-700 font-medium font-sans">
                                    <thead>
                                      <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-black uppercase tracking-wider text-slate-500">
                                        <th className="p-2.5 pl-4">Bulan</th>
                                        <th className="p-2.5 text-center">Persentase Rerata Hadir</th>
                                        <th className="p-2.5 text-center">Total Sakit (Kasus)</th>
                                        <th className="p-2.5 text-center">Total Izin (Kasus)</th>
                                        <th className="p-2.5 text-center">Total Alpa (Kasus)</th>
                                        <th className="p-2.5 text-center">Siswa Berisiko Tinggi</th>
                                        <th className="p-2.5 pr-4 text-right">Tingkat Penilaian Mandiri</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {monthlyData.map((d) => (
                                        <tr key={d.month} className="border-b last:border-b-0 border-slate-100 hover:bg-slate-50/40">
                                          <td className="p-2.5 pl-4 font-bold text-slate-800">{d.month}</td>
                                          <td className="p-2.5 text-center font-black text-emerald-600">{d.hadir}%</td>
                                          <td className="p-2.5 text-center font-semibold text-amber-600">{d.sakit}</td>
                                          <td className="p-2.5 text-center font-semibold text-indigo-600">{d.izin}</td>
                                          <td className="p-2.5 text-center font-semibold text-rose-600">{d.alpa}</td>
                                          <td className="p-2.5 text-center font-extrabold text-violet-750">{d.chronicAbsenteeCount} Murid</td>
                                          <td className="p-2.5 pr-4 text-right font-bold text-slate-500">
                                            {d.hadir >= 97.0 ? "Sangat Baik" : d.hadir >= 95.0 ? "Baik / Cukup" : "Perlu Koordinasi Khusus"}
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                  
                  {/* Left block: Journal update form */}
                  <div className="border border-slate-205 rounded-xl p-4 bg-white shadow-sm space-y-3">
                    <h3 className="font-extrabold text-sm text-slate-850 border-b border-slate-100 pb-2">
                      Input Jurnal Mengajar Baru (Guru)
                    </h3>

                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const formData = new FormData(e.currentTarget);
                      const classVal = formData.get("class") as string || "Kelas 6-A";
                      const subjectVal = formData.get("subject") as string || "IPAS";
                      const topicVal = formData.get("topic") as string || "Pemberkasan Jurnal";
                      const notesVal = formData.get("notes") as string || "Materi sukses dibahas.";

                      const newJournal: TeacherJournal = {
                        id: `journal-${Date.now()}`,
                        date: new Date().toISOString().split("T")[0],
                        className: classVal,
                        subject: subjectVal,
                        topic: topicVal,
                        absentees: [],
                        notes: notesVal
                      };
                      setJournals([newJournal, ...journals]);
                      alert("Jurnal mengajar berhasil disimpan! Pimpinan Madrasah sekarang dapat mensupervisi jurnal ajar Anda.");
                      e.currentTarget.reset();
                    }} className="space-y-3 font-medium">
                      
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-slate-400 block mb-0.5">Kelas:</label>
                          <select name="class" className="bg-slate-50 border p-2 rounded text-slate-800 w-full font-bold">
                            <option value="Kelas 6-A">Kelas 6-A</option>
                            <option value="Kelas 6-B">Kelas 6-B</option>
                            <option value="Kelas 5-A">Kelas 5-A</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-slate-400 block mb-0.5">Mata Pelajaran:</label>
                          <input type="text" name="subject" defaultValue="IPAS (Sains)" className="bg-slate-55 border p-2 rounded text-slate-80 w-full" />
                        </div>
                      </div>

                      <div>
                        <label className="text-slate-400 block mb-0.5">Topik Bahasan Hari Ini:</label>
                        <input type="text" name="topic" placeholder="Materi yang sudah tuntas diajarkan..." className="bg-slate-50 border p-2 rounded text-slate-850 font-semibold w-full" required />
                      </div>

                      <div>
                        <label className="text-slate-400 block mb-0.5">Catatan Pembelajaran &amp; Hambatan:</label>
                        <textarea name="notes" placeholder="Tulis perkembangan kelas, siswa berprestasi, atau yang perlu bimbingan..." rows={3} className="bg-slate-50 border p-2 rounded text-slate-80 w-full" required />
                      </div>

                      <button type="submit" className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded p-2.5 w-full text-center">
                        Simpan Jurnal Mengajar 📝
                      </button>
                    </form>
                  </div>

                  {/* Right block: Supervision lists & reports for Prinicpal/Admin view */}
                  <div className="border border-slate-205 rounded-xl p-4 bg-white shadow-sm space-y-3">
                    <h3 className="font-extrabold text-sm text-slate-850 border-b border-slate-100 pb-2">
                      Log Aktivitas Pembelajaran &amp; Supervisi Kepala Madrasah
                    </h3>

                    <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                      {journals.map((j) => (
                        <div key={j.id} className="p-3 bg-slate-50 rounded-lg border-l-4 border-amber-400 space-y-1 text-[11px] font-medium">
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="font-black text-amber-705 uppercase">TANGGAL: {j.date}</span>
                            <span className="text-slate-400 font-bold">{j.className} • {j.subject}</span>
                          </div>
                          <p className="font-bold text-slate-850">Topik: {j.topic}</p>
                          <p className="text-slate-600 italic">Catatan Guru: &quot;{j.notes}&quot;</p>
                          
                          {/* Supervise approval trigger */}
                          <div className="flex justify-between items-center pt-2 mt-2 border-t border-slate-100 font-bold text-[10px]">
                            <span className="text-emerald-700 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Disetujui Supervisi Kepala Madrasah
                            </span>
                            <span className="text-slate-400">Verifikator: Hj. Siti Mutmainah, M.Pd.I</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* ====== TAB 10: LEADERBOARD KELAS ====== */}
            {activeTab === "leaderboard" && (
              <div className="space-y-6 animate-fadeIn">
                {/* Header card with glassmorphism background */}
                <div className="bg-gradient-to-r from-emerald-800 to-teal-800 p-6 rounded-2xl text-white shadow-lg space-y-4 relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 translate-x-12 translate-y-6 opacity-10">
                    <Trophy className="w-64 h-64 rotate-12" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="bg-amber-400 text-slate-900 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-widest leading-none">
                        Wewenang Pendidik &amp; Kepala Madrasah
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-2.5">
                      <Trophy className="w-8 h-8 text-amber-300 animate-bounce shrink-0" />
                      <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white leading-tight">
                        Leaderboard Keaktifan &amp; Karakter (Kelas 6-A)
                      </h2>
                    </div>
                    <p className="text-xs md:text-sm text-emerald-100 max-w-2xl mt-1.5 font-medium leading-relaxed">
                      Sistem integrasi penilaian terpadu Kurikulum Merdeka. Memantau peringkat akumulatif keaktifan belajar siswa berdasarkan perolehan kuis akademis dan kepatuhan ibadah fardhu dhuha (Pembiasaan Sholat).
                    </p>
                  </div>

                  {/* Class general stats summary */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-3 border-t border-emerald-700/60 text-xs">
                    <div className="bg-emerald-900/40 p-2.5 rounded-xl border border-emerald-750/30">
                      <p className="text-emerald-300 font-bold text-[10px] uppercase">RATA-RATA XP KELAS</p>
                      <p className="text-lg font-extrabold text-white mt-0.5">
                        {Math.round(
                          classStudents.reduce((sum, s) => {
                            const pts = s.id === "siswa-1" ? points : s.quizScore + s.prayerScore;
                            return sum + pts;
                          }, 0) / classStudents.length
                        )} XP
                      </p>
                    </div>
                    <div className="bg-emerald-900/40 p-2.5 rounded-xl border border-emerald-750/30">
                      <p className="text-emerald-300 font-bold text-[10px] uppercase">SISWA TERAKTIF</p>
                      <p className="text-lg font-extrabold text-white mt-0.5 truncate leading-tight">
                        {(() => {
                          const sorted = [...classStudents].map(s => {
                            const pts = s.id === "siswa-1" ? points : s.quizScore + s.prayerScore;
                            return { ...s, pts };
                          }).sort((a, b) => b.pts - a.pts);
                          return sorted[0]?.name.split(' ')[0] || "-";
                        })()}
                      </p>
                    </div>
                    <div className="bg-emerald-900/40 p-2.5 rounded-xl border border-emerald-750/30">
                      <p className="text-emerald-300 font-bold text-[10px] uppercase">KETUNTASAN IBADAH</p>
                      <p className="text-lg font-extrabold text-emerald-200 mt-0.5">92.5% Tertib</p>
                    </div>
                    <div className="bg-emerald-900/40 p-2.5 rounded-xl border border-emerald-750/30">
                      <p className="text-emerald-300 font-bold text-[10px] uppercase">PEMBINAAN GURU</p>
                      <p className="text-lg font-extrabold text-amber-300 mt-0.5">Hari Ini Aktif</p>
                    </div>
                  </div>
                </div>

                {/* Info and Warning block on psychological protection */}
                <div className="p-4 bg-amber-500/10 border border-amber-500/20 text-amber-800 rounded-xl text-xs space-y-1">
                  <h4 className="font-extrabold flex items-center gap-1.5 text-amber-900 uppercase tracking-wide">
                    ⚠️ PROSEDUR DAN PERLINDUNGAN PSIKOSOSIAL ANANDA:
                  </h4>
                  <p className="leading-relaxed font-semibold">
                    Leaderboard kelas ini <strong>hanya dapat diakses secara intern oleh kepala madrasah dan guru wali kelas</strong>. Nilai peringkat ini tidak disebarluaskan secara langsung ke hadapan siswa atau grup whatsapp wali murid untuk menjaga iklim belajar yang inklusif serta menghindari kompetisi tidak sehat. Gunakan data ini semata-mata sebagai instrumen bimbingan akhlak dan pemberian insentif secara adil.
                  </p>
                </div>

                {/* Filters card */}
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex flex-col md:flex-row gap-4 items-center justify-between text-xs">
                  {/* Search input */}
                  <div className="relative w-full md:w-72">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input 
                      type="text"
                      placeholder="Cari nama siswa..."
                      value={leadSearch}
                      onChange={(e) => setLeadSearch(e.target.value)}
                      className="w-full bg-white border border-slate-300 focus:border-emerald-500 rounded-xl pl-9 pr-4 py-2 text-xs font-semibold placeholder-slate-400 text-slate-800 outline-none transition-all shadow-sm"
                    />
                    {leadSearch && (
                      <button 
                        onClick={() => setLeadSearch("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-450 hover:text-slate-600 font-bold"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* Gender Filter buttons */}
                  <div className="flex gap-1 bg-slate-200/60 p-1 rounded-xl w-full md:w-auto">
                    {[
                      { value: "Semua", label: "Semua Gender" },
                      { value: "L", label: "Siswa (L)" },
                      { value: "P", label: "Siswi (P)" }
                    ].map(opt => (
                      <button
                        key={opt.value}
                        onClick={() => setLeadGender(opt.value)}
                        className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg font-bold transition-all text-[11px] ${
                          leadGender === opt.value
                            ? "bg-white text-emerald-800 shadow-sm"
                            : "text-slate-550 hover:text-slate-805 hover:bg-slate-200/20"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Sort Field buttons */}
                  <div className="flex gap-1 items-center bg-slate-200/60 p-1 rounded-xl w-full md:w-auto">
                    <span className="text-[10px] uppercase font-black tracking-wider text-slate-500 px-2 hidden lg:inline">Urut:</span>
                    {[
                      { value: "total", label: "Total XP" },
                      { value: "quiz", label: "Kuis Belajar" },
                      { value: "prayer", label: "Ibadah Sholat" }
                    ].map(opt => (
                      <button
                        key={opt.value}
                        onClick={() => setLeadSort(opt.value)}
                        className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg font-bold transition-all text-[11px] ${
                          leadSort === opt.value
                            ? "bg-emerald-700 text-white shadow-sm"
                            : "text-slate-550 hover:text-slate-805 hover:bg-slate-200/20"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scoreboard List */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                  {/* Header Row */}
                  <div className="grid grid-cols-12 gap-2 text-xs font-black uppercase text-slate-400 bg-slate-50 p-4 border-b border-slate-200 tracking-wider">
                    <div className="col-span-2 md:col-span-1 text-center font-bold">Rank</div>
                    <div className="col-span-6 md:col-span-4 pl-2 font-bold">Siswa / Siswi</div>
                    <div className="col-span-4 md:col-span-4 font-bold">Performa &amp; Distribusi XP</div>
                    <div className="hidden md:block col-span-2 text-center font-bold">Ibadah Sholat</div>
                    <div className="col-span-12 md:col-span-1 text-right font-bold font-mono">Skor XP</div>
                  </div>

                  {/* Student Rows */}
                  {(() => {
                    const processed = classStudents
                      .map(s => {
                        const actualQuiz = s.quizScore;
                        const actualPrayer = s.prayerScore;
                        const total = s.id === "siswa-1" ? points : actualQuiz + actualPrayer;
                        return { 
                          ...s, 
                          totalScore: total,
                          quizScore: s.id === "siswa-1" ? Math.max(230, Math.floor(points * 0.67)) : s.quizScore,
                          prayerScore: s.id === "siswa-1" ? Math.max(110, Math.floor(points * 0.33)) : s.prayerScore
                        };
                      })
                      .filter(s => s.name.toLowerCase().includes(leadSearch.toLowerCase().trim()))
                      .filter(s => leadGender === "Semua" || s.gender === leadGender)
                      .sort((a, b) => {
                        if (leadSort === "quiz") {
                          return b.quizScore - a.quizScore;
                        } else if (leadSort === "prayer") {
                          return b.prayerScore - a.prayerScore;
                        } else {
                          return b.totalScore - a.totalScore;
                        }
                      });

                    if (processed.length === 0) {
                      return (
                        <div className="p-12 text-center text-slate-400 font-bold text-xs space-y-1">
                          <p>Tidak ada siswa yang sesuai dengan filter pencarian.</p>
                          <button 
                            onClick={() => { setLeadSearch(""); setLeadGender("Semua"); }}
                            className="text-emerald-650 hover:underline font-bold"
                          >
                            Reset pencarian &amp; filter
                          </button>
                        </div>
                      );
                    }

                    return processed.map((student, index) => {
                      const rankNum = index + 1;
                      const maxPoints = Math.max(...processed.map(x => x.totalScore));
                      const relativeWidth = Math.round((student.totalScore / (maxPoints || 1)) * 100);

                      return (
                        <div key={student.id} className="border-b border-slate-100 last:border-0">
                          <div 
                            className={`grid grid-cols-12 gap-2 items-center p-4 transition-all hover:bg-slate-50/50 ${
                              student.id === "siswa-1" ? "bg-emerald-500/5 border-l-4 border-emerald-500" : ""
                            }`}
                          >
                            {/* Ranking spot */}
                            <div className="col-span-2 md:col-span-1 flex justify-center">
                              {rankNum === 1 ? (
                                <div className="h-8 w-8 bg-amber-400 text-slate-900 rounded-full flex items-center justify-center font-black shadow relative">
                                  <Trophy className="w-3.5 h-3.5 text-amber-950 absolute -top-1" />
                                  1
                                </div>
                              ) : rankNum === 2 ? (
                                <div className="h-8 w-8 bg-slate-200 text-slate-800 rounded-full flex items-center justify-center font-black shadow">
                                  2
                                </div>
                              ) : rankNum === 3 ? (
                                <div className="h-8 w-8 bg-amber-700 text-amber-50 rounded-full flex items-center justify-center font-black shadow">
                                  3
                                </div>
                              ) : (
                                <span className="font-extrabold text-slate-400 font-mono text-sm">{rankNum}</span>
                              )}
                            </div>

                            {/* Column 2: student details */}
                            <div className="col-span-6 md:col-span-4 flex items-center gap-3">
                              <img 
                                src={student.avatarUrl} 
                                alt={student.name}
                                referrerPolicy="no-referrer"
                                className="w-9 h-9 rounded-full object-cover border border-slate-200' shrink-0"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="font-extrabold text-xs text-slate-805 truncate leading-snug">{student.name}</span>
                                  {student.id === "siswa-1" && (
                                    <span className="text-[8px] font-black uppercase text-white bg-emerald-600 px-1.5 py-0.2 rounded-full leading-none">
                                      Kamu
                                    </span>
                                  )}
                                  <span className={`text-[8px] font-bold px-1 py-0.2 rounded ${student.gender === 'L' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'}`}>
                                    {student.gender === 'L' ? 'L' : 'P'}
                                  </span>
                                </div>
                                <p className="text-[10px] text-slate-405">{student.grade} • ID: {student.id}</p>
                              </div>
                            </div>

                            {/* Column 3: perform bar */}
                            <div className="col-span-4 md:col-span-4 space-y-1 pr-2">
                              <div className="flex justify-between text-[9px] font-black uppercase tracking-wider text-slate-500">
                                <span className="text-emerald-700">Kuis: {student.quizScore} XP</span>
                                <span className="text-amber-600">Ibadah: {student.prayerScore} XP</span>
                              </div>
                              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden flex">
                                <div 
                                  className="bg-emerald-500 h-full transition-all duration-500" 
                                  style={{ width: `${(student.quizScore / student.totalScore) * relativeWidth}%` }}
                                />
                                <div 
                                  className="bg-amber-400 h-full transition-all duration-500" 
                                  style={{ width: `${(student.prayerScore / student.totalScore) * relativeWidth}%` }}
                                />
                              </div>
                              <p className="text-[8px] text-slate-400 font-bold leading-none mt-0.5">
                                {student.quizzesDone} Kuis Selesai • {student.prayersDone} Amalliyah Sholat
                              </p>
                            </div>

                            {/* Column 4: Prayer status */}
                            <div className="hidden md:block col-span-2 text-center text-[11px] font-extrabold text-slate-700">
                              <span className="px-2 py-0.5 bg-amber-50 rounded text-amber-805 border border-amber-200/50 block w-full text-center truncate font-bold font-sans">
                                {student.statusSholat}
                              </span>
                            </div>

                            {/* Column 5: total space / bonus buttons */}
                            <div className="col-span-12 md:col-span-1 text-right flex md:flex-col items-center md:items-end justify-between md:justify-center gap-1.5 mt-2 md:mt-0 pt-2 md:pt-0 border-t border-dashed border-slate-100 md:border-0">
                              <div className="md:text-right">
                                <span className="text-xs font-black text-slate-800 font-mono block leading-none">{student.totalScore}</span>
                                <span className="text-[8px] text-slate-400 font-bold tracking-wider block">XP</span>
                              </div>
                              <button 
                                onClick={() => {
                                  if (bonusStudentId === student.id) {
                                    setBonusStudentId(null);
                                  } else {
                                    setBonusStudentId(student.id);
                                    setBonusReason("");
                                  }
                                }}
                                className={`px-2 py-0.5 text-[9px] font-black uppercase rounded border transition-colors ${
                                  bonusStudentId === student.id 
                                    ? "bg-slate-705 text-white border-slate-700" 
                                    : "bg-emerald-50 text-emerald-850 hover:bg-emerald-600 hover:text-white border-emerald-200"
                                }`}
                              >
                                {bonusStudentId === student.id ? "Batal" : "Apresiasi"}
                              </button>
                            </div>
                          </div>

                          {/* Collapsible Slide Down Bonus Panel */}
                          {bonusStudentId === student.id && (
                            <div className="bg-slate-50 border-t border-b border-slate-200/60 p-4 animate-fadeIn space-y-3">
                              <div className="flex items-center justify-between border-b border-slate-150 pb-1.5">
                                <span className="text-[9px] uppercase font-black text-slate-500 tracking-widest flex items-center gap-1">
                                  <Award className="w-4 h-4 text-amber-500" /> PANEL APRESIASI &amp; BONUS GURU
                                </span>
                                <span className="text-[10px] text-slate-500 font-bold">
                                  Penerima: <strong className="text-slate-800">{student.name}</strong>
                                </span>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-bold">
                                {/* Option 1: XP amount */}
                                <div className="space-y-1">
                                  <label className="text-slate-400 text-[9px] uppercase tracking-wider block">Jumlah Bonus XP</label>
                                  <div className="flex gap-1.5">
                                    {[
                                      { value: 10, label: "+10 XP", desc: "Sederhana" },
                                      { value: 25, label: "+25 XP", desc: "Istimewa" },
                                      { value: 50, label: "+50 XP", desc: "Teladan" }
                                    ].map(x => (
                                      <button
                                        key={x.value}
                                        type="button"
                                        onClick={() => setBonusAmount(x.value)}
                                        className={`flex-1 flex flex-col items-center justify-center p-2 rounded-xl border font-bold transition ${
                                          bonusAmount === x.value
                                            ? "bg-amber-400 text-slate-900 border-amber-400 shadow-sm"
                                            : "bg-white text-slate-650 border-slate-200 hover:bg-slate-100"
                                        }`}
                                      >
                                        <span className="text-xs font-black">{x.label}</span>
                                        <span className="text-[7.5px] opacity-75">{x.desc}</span>
                                      </button>
                                    ))}
                                  </div>
                                </div>

                                {/* Option 2: Category */}
                                <div className="space-y-1">
                                  <label className="text-slate-400 text-[9px] uppercase tracking-wider block">Kategori Prestasi</label>
                                  <div className="grid grid-cols-2 gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => setBonusCategory("sholat")}
                                      className={`p-2 rounded-xl border text-center font-bold transition flex flex-col items-center text-[10px] p-2 ${
                                        bonusCategory === "sholat"
                                          ? "bg-emerald-600 text-white border-emerald-600"
                                          : "bg-white text-slate-650 border-slate-200 hover:bg-slate-100"
                                      }`}
                                    >
                                      <Zap className="w-3.5 h-3.5 mb-1 text-amber-450" />
                                      <span>Ibadah &amp; Karakter</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setBonusCategory("akademis")}
                                      className={`p-2 rounded-xl border text-center font-bold transition flex flex-col items-center text-[10px] p-2 ${
                                        bonusCategory === "akademis"
                                          ? "bg-emerald-600 text-white border-emerald-600"
                                          : "bg-white text-slate-650 border-slate-200 hover:bg-slate-100"
                                      }`}
                                    >
                                      <BookOpen className="w-3.5 h-3.5 mb-1 text-emerald-500" />
                                      <span>Keaktifan Kelas</span>
                                    </button>
                                  </div>
                                </div>

                                {/* Option 3: Reason */}
                                <div className="space-y-1">
                                  <label className="text-slate-400 text-[9px] uppercase tracking-wider block">Catatan Apresiasi (Opsional)</label>
                                  <input 
                                    type="text"
                                    placeholder="Contoh: Sangat disiplin sholat subuh awal waktu"
                                    value={bonusReason}
                                    onChange={(e) => setBonusReason(e.target.value)}
                                    className="w-full bg-white border border-slate-300 focus:border-emerald-500 rounded-xl p-2.5 text-xs text-slate-800 font-semibold placeholder-slate-400 outline-none transition"
                                  />
                                </div>
                              </div>

                              {/* Button triggers */}
                              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                                <button
                                  type="button"
                                  onClick={() => setBonusStudentId(null)}
                                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-750 font-bold text-xs rounded-xl transition"
                                >
                                  Batal
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    handleGiveBonusXP(student.id, bonusAmount, bonusCategory as any, bonusReason);
                                    setBonusStudentId(null);
                                    setBonusReason("");
                                  }}
                                  className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-xs rounded-xl shadow transition"
                                >
                                  Submit Bonus (+{bonusAmount} XP)
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>
            )}

          </div>

          {/* 3. Footer Branding */}
          <footer className="mt-12 pt-5 border-t border-slate-200 text-center text-xs text-slate-400 space-y-1">
            <p className="font-bold text-slate-500">Learning Ecosystem (MASB v2.1) — Madrasah Digital Terpadu MIN 1 Banyuwangi</p>
            <p>Sistem ini dirangkai untuk memenuhi kebutuhan Kurikulum Merdeka Kemenag, pembiasaan karakter akhlak mulia dan kecerdasan buatan.</p>
            <p className="text-[10px] text-slate-400">© 2026 MIN 1 Banyuwangi. All Rights Reserved. Terintegrasi dengan Google Workspace Education.</p>
          </footer>

        </main>
      </div>

      {/* Toast Overlay Container */}
      <div 
        id="toast-container" 
        className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 max-w-md w-full px-4 sm:px-0"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            id={`toast-${toast.id}`}
            className={`p-4 rounded-xl shadow-xl border flex gap-3 transform transition-all duration-300 animate-slideIn ${
              toast.type === "success" 
                ? "bg-emerald-950 text-emerald-50 border-emerald-800/60" 
                : toast.type === "info"
                ? "bg-slate-900 border-slate-800 text-slate-100"
                : "bg-amber-950 border-amber-900/60 text-amber-50"
            }`}
          >
            <div className="shrink-0 mt-0.5">
              {toast.type === "success" ? (
                <div className="p-1 rounded-full bg-emerald-900/60 text-emerald-300">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              ) : toast.type === "info" ? (
                <div className="p-1 rounded-full bg-slate-800 text-amber-400">
                  <Bell className="w-5 h-5 animate-bounce" />
                </div>
              ) : (
                <div className="p-1 rounded-full bg-amber-900/60 text-amber-300">
                  <AlertCircle className="w-5 h-5" />
                </div>
              )}
            </div>
            
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs tracking-tight leading-none uppercase">
                  {toast.title}
                </span>
                <span className="font-mono text-[9px] opacity-60">
                  {toast.timestamp}
                </span>
              </div>
              <p className="text-[11px] opacity-90 leading-relaxed font-semibold">
                {toast.message}
              </p>
              
              {/* WhatsApp notification status ticker */}
              <div className="pt-1.5 border-t border-white/10 mt-1.5 flex items-center justify-between text-[9px] opacity-75 font-bold">
                <span className="flex items-center gap-1 text-emerald-400">
                  <Smartphone className="w-3 h-3" /> WhatsApp Wali Santri: Terkirim &amp; Aktif
                </span>
                <span className="bg-emerald-600/20 text-emerald-300 px-1 py-0.2 rounded uppercase">
                  Sistem Webhook
                </span>
              </div>
            </div>

            <button 
              onClick={() => removeToast(toast.id)}
              className="text-white/40 hover:text-white shrink-0 self-start p-0.5 transition-colors"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>
        ))}
      </div>

      {/* 4. Browser-Based Interactive PDF & E-Book Viewer Modal */}
      {activePdfDoc && (
        <div 
          id="pdf-viewer-modal" 
          className="fixed inset-0 z-[5000] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4"
        >
          {(() => {
            const docData = MOCK_PDF_CONTENTS[activePdfDoc.id] || {
              title: activePdfDoc?.title || "Buku Panduan Belajar",
              totalPages: 3,
              outline: [
                { label: "Pendahuluan", page: 1 },
                { label: "Materi Inti", page: 2 },
                { label: "Kesimpulan & Evaluasi", page: 3 }
              ],
              pages: {
                1: {
                  title: `Bab 1: Pendahuluan - ${activePdfDoc?.title || "Materi"}`,
                  content: `Selamat membaca materi belajar digital "${activePdfDoc?.title || 'Buku Ajar'}". Dokumen ini terdaftar dalam sistem madrasah integratif MIN 1 Banyuwangi.

Pendidikan madrasah di era Kurikulum Merdeka menitikberatkan pada kemandirian berpikir kritis, pembiasaan budi pekerti yang luhur (akhlakul karimah), dan kecerdasan literasi siswa.

Gunakan navigasi di atas untuk beralih halaman atau gunakan fitur stabilo penyorot untuk mencatat poin penting belajar Anda.`
                },
                2: {
                  title: "Materi Utama & Pembahasan Komprehensif",
                  content: `Setiap sub-materi ajar di madrasah kami dirancang untuk langsung terintegrasi secara praktis. Keterkaitan antara ilmu sains umum, geografi wilayah Banyuwangi, hingga fiqih amalliyah merupakan aspek utama belajar kita hari ini.

Sangat disarankan bagi para siswa untuk mencatat poin kunci di panel kanan. Catatan belajar tersebut akan terekam ke dalam dashboard profil prestasi Anda dan mempermudah dalam menjawab kuis asesmen.`
                },
                3: {
                  title: "Evaluasi & Tindak Lanjut Orang Tua",
                  content: `Selesainya membaca materi ajar ini akan memberikan dampak positif pada pemahaman ananda. Orang tua dapat langsung memantau durasi belajar aktif siswa melalui gawai pintar masing-masing yang terhubung via notifikasi instan.

Tingkatkan terus keaktifan belajar Anda, kumpulkan poin prestasi, dan raihlah Lencana Kebaikan tertinggi!`
                }
              }
            };

            const currentPageData = docData.pages[pdfPage] || docData.pages[1];

            // Helper to highlight matches
            const highlightMatchedText = (text: string, search: string, isHighlighted: boolean) => {
              if (!search.trim()) {
                if (isHighlighted) {
                  return <span className="bg-yellow-200 text-slate-900 px-1 rounded">{text}</span>;
                }
                return text;
              }
              const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
              const regex = new RegExp(`(${escaped})`, 'gi');
              const parts = text.split(regex);
              return parts.map((part, index) => 
                regex.test(part) 
                  ? <mark key={index} className="bg-yellow-300 text-slate-950 font-bold px-0.5 rounded border border-yellow-400">{part}</mark> 
                  : part
              );
            };

            return (
              <div className="w-full h-full max-w-6xl max-h-[92vh] bg-slate-900 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100 border border-slate-700/80">
                {/* Modal Header Toolbar */}
                <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded bg-emerald-600/20 text-emerald-400 font-extrabold text-[10px] uppercase tracking-wider border border-emerald-800">
                      PDF.js v2.1
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-200 line-clamp-1 max-w-[220px] md:max-w-xs">{docData.title}</h3>
                      <p className="text-[10px] text-slate-400 leading-none">Dokumen Madrasah Terverifikasi</p>
                    </div>
                  </div>

                  {/* Page and Nav Controls */}
                  <div className="flex items-center gap-2.5 bg-slate-900 border border-slate-800 px-2 py-1 rounded-lg">
                    <button 
                      disabled={pdfPage <= 1}
                      onClick={() => {
                        setPdfRendering(true);
                        setPdfPage(p => Math.max(1, p - 1));
                        setTimeout(() => setPdfRendering(false), 300);
                      }}
                      className="p-1 hover:bg-slate-850 rounded disabled:opacity-40 transition-colors"
                      title="Halaman Sebelumnya"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    
                    <span className="font-bold select-none text-slate-300">
                      Halaman <span className="text-emerald-400 font-extrabold">{pdfPage}</span> dari <span className="font-extrabold text-white">{docData.totalPages}</span>
                    </span>

                    <button 
                      disabled={pdfPage >= docData.totalPages}
                      onClick={() => {
                        setPdfRendering(true);
                        setPdfPage(p => Math.min(docData.totalPages, p + 1));
                        setTimeout(() => setPdfRendering(false), 300);
                      }}
                      className="p-1 hover:bg-slate-850 rounded disabled:opacity-40 transition-colors"
                      title="Halaman Berikutnya"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Zoom Controls */}
                  <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-2 py-1 rounded-lg">
                    <button 
                      onClick={() => setPdfZoom(z => Math.max(50, z - 25))}
                      className="p-1 hover:bg-slate-850 text-slate-300 rounded hover:text-white transition"
                      title="Perkecil Zoom"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono font-bold text-[10px] w-9 text-center text-slate-200 select-none">
                      {pdfZoom}%
                    </span>
                    <button 
                      onClick={() => setPdfZoom(z => Math.min(200, z + 25))}
                      className="p-1 hover:bg-slate-850 text-slate-300 rounded hover:text-white transition"
                      title="Perbesar Zoom"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Highlight, Reader Themes & Search controls */}
                  <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                    {/* Highlighter pen checkbox */}
                    <button
                      onClick={() => {
                        setPdfHighlightEnabled(!pdfHighlightEnabled);
                        addToast(
                          pdfHighlightEnabled ? "Penyorot Dinonaktifkan" : "Spidol Penyorot Aktif",
                          pdfHighlightEnabled 
                            ? "Penyorot teks penting dimatikan." 
                            : "Teks penting pada materi sekarang disorot otomatis dengan warna kuning terang.",
                          "info"
                        );
                      }}
                      className={`p-1.5 rounded-lg border transition flex items-center gap-1 ${
                        pdfHighlightEnabled 
                          ? "bg-amber-600 border-amber-400 text-white" 
                          : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                      }`}
                      title="Aktifkan Penyorot Stabilo"
                    >
                      <Highlighter className="w-4 h-4" />
                      <span className="hidden sm:inline text-[10px] font-bold">Stabilo</span>
                    </button>

                    {/* Theme switcher */}
                    <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 p-1 rounded-lg">
                      <button 
                        onClick={() => setPdfTheme("light")} 
                        className={`w-4 h-4 rounded-full bg-white border border-slate-600 transition ${pdfTheme === "light" ? "ring-2 ring-emerald-500 scale-110" : "opacity-60"}`}
                        title="Tema Terang"
                      />
                      <button 
                        onClick={() => setPdfTheme("sepia")} 
                        className={`w-4 h-4 rounded-full bg-amber-100 border border-amber-600 transition ${pdfTheme === "sepia" ? "ring-2 ring-emerald-500 scale-110" : "opacity-60"}`}
                        title="Tema Sepia"
                      />
                      <button 
                        onClick={() => setPdfTheme("night")} 
                        className={`w-4 h-4 rounded-full bg-slate-950 border border-slate-700 transition ${pdfTheme === "night" ? "ring-2 ring-emerald-500 scale-110" : "opacity-60"}`}
                        title="Tema Malam"
                      />
                    </div>

                    {/* Outline / Bookmark Sidebar toggle */}
                    <button
                      onClick={() => setPdfSidebarOpen(!pdfSidebarOpen)}
                      className={`p-1.5 rounded-lg border transition ${
                        pdfSidebarOpen 
                          ? "bg-slate-800 border-slate-700 text-white" 
                          : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                      }`}
                      title={pdfSidebarOpen ? "Sembunyikan Sidebar" : "Tampilkan Sidebar"}
                    >
                      <BookOpen className="w-4 h-4" />
                    </button>

                    {/* PDF Search field */}
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input 
                        type="text"
                        placeholder="Klik & Cari kata..."
                        value={pdfSearchText}
                        onChange={(e) => setPdfSearchText(e.target.value)}
                        className="bg-slate-900 border border-slate-800 hover:border-slate-700 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500 rounded-lg pl-8 pr-3 py-1.5 text-[11px] w-[130px] md:w-[155px] text-slate-200 font-semibold"
                      />
                      {pdfSearchText && (
                        <button 
                          onClick={() => setPdfSearchText("")}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>

                    {/* Close modal */}
                    <button 
                      onClick={() => setActivePdfDoc(null)}
                      className="p-1.5 rounded-lg bg-red-950/40 border border-red-905 text-red-400 hover:bg-red-900 hover:text-white transition ml-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Main Split Content Workspace */}
                <div className="flex-1 flex overflow-hidden">
                  
                  {/* Left Sidebar: Outline chapter indexing & study notes */}
                  {pdfSidebarOpen && (
                    <div className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col p-3 space-y-4 shrink-0 overflow-y-auto">
                      <div>
                        <h4 className="text-[10px] font-black tracking-wider text-slate-400 uppercase mb-2">Daftar Isi & Bab</h4>
                        <div className="space-y-1">
                          {docData.outline.map((o, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setPdfRendering(true);
                                setPdfPage(o.page);
                                setTimeout(() => setPdfRendering(false), 250);
                              }}
                              className={`w-full text-left p-2 rounded-lg text-[11px] transition flex items-center justify-between ${
                                pdfPage === o.page 
                                  ? "bg-emerald-950/80 text-emerald-300 border border-emerald-900 font-bold" 
                                  : "text-slate-350 hover:bg-slate-900"
                              }`}
                            >
                              <span className="truncate">{o.label}</span>
                              <span className="text-[9px] bg-slate-800 text-slate-400 px-1.5 py-0.2 rounded shrink-0">Hlm {o.page}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Study Notes Container */}
                      <div className="border-t border-slate-800 pt-3 flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-1.5">
                          <h4 className="text-[10px] font-black tracking-wider text-slate-400 uppercase">Buku Catatan Belajar</h4>
                          <span className="text-[8px] bg-amber-600/20 text-amber-300 px-1 rounded uppercase font-bold">Autosave</span>
                        </div>
                        <p className="text-[9px] text-slate-500 mb-2 leading-relaxed">
                          Tulis pemahaman atau tugas rangkumanmu di sini sambil membaca halaman materi.
                        </p>
                        <textarea
                          placeholder="Tulis ringkasan atau coretan amalliyah belajarmu di sini..."
                          value={pdfNotes[activePdfDoc.id] || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            setPdfNotes(prev => ({
                              ...prev,
                              [activePdfDoc.id]: val
                            }));
                          }}
                          className="w-full flex-1 min-h-[140px] bg-slate-900 border border-slate-800 focus:border-amber-600 focus:ring-1 focus:ring-amber-500 p-2.5 rounded-lg text-slate-200 text-[11px] font-sans resize-none"
                        />
                        <button
                          onClick={() => {
                            addToast(
                              "📝 Catatan Belajar Disimpan!",
                              "Catatan belajar Anda dikirimkan ke server guru MIN 1 Banyuwangi. Anda mendapatkan +10 EXP keaktifan!",
                              "success"
                            );
                            setPoints(p => p + 10);
                          }}
                          disabled={!(pdfNotes[activePdfDoc.id] || "").trim()}
                          className="w-full mt-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded-lg py-1.5 text-[10px] transition disabled:opacity-40"
                        >
                          Simpan Catatan ke Portofolio (+10 XP)
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Right Content Area: Canvas Page sheet */}
                  <div className="flex-1 bg-slate-950 flex justify-center items-start p-4 md:p-6 overflow-y-auto relative">
                    
                    {/* Rendering Layer Loading Animation */}
                    {pdfRendering ? (
                      <div className="absolute inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex flex-col justify-center items-center text-center space-y-3">
                        <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin" />
                        <span className="text-xs text-emerald-300 font-bold tracking-widest animate-pulse uppercase">
                          Rendering halaman {pdfPage} dengan PDF.js...
                        </span>
                        <div className="w-40 h-1 bg-slate-800 rounded-full overflow-hidden">
                          <div className="w-1/2 h-full bg-emerald-500 animate-pulse" />
                        </div>
                      </div>
                    ) : null}

                    {/* Canvas Area Sheet Paper */}
                    <div 
                      id={`page-sheet-${pdfPage}`}
                      className={`shadow-2xl rounded-xl border p-6 md:p-8 w-full max-w-2xl transform transition-all duration-300 ${
                        pdfTheme === "light" 
                          ? "bg-white border-slate-250 text-slate-900 shadow-slate-950/20" 
                          : pdfTheme === "sepia"
                          ? "bg-[#faf6eb] border-[#ebdcb9] text-[#2c1d11] shadow-black/30"
                          : "bg-slate-900 border-slate-800 text-slate-200 shadow-black/40"
                      }`}
                      style={{ 
                        fontSize: `${pdfZoom / 100}rem`,
                        lineHeight: "1.7"
                      }}
                    >
                      {/* Watermark of school */}
                      <div className="w-full text-center border-b pb-2 mb-4 opacity-50 flex items-center justify-between text-[10px] uppercase tracking-widest font-bold">
                        <span>MIN 1 BANYUWANGI</span>
                        <span className="bg-emerald-650 text-white px-1 rounded lowercase text-[9px] font-normal">e-learning</span>
                        <span>Fase C: Kelas VI-A</span>
                      </div>

                      {/* Header of Page */}
                      <h2 className="font-extrabold text-lg md:text-xl tracking-tight leading-tight mb-4 border-b pb-2">
                        {currentPageData.title}
                      </h2>

                      {/* Paragraph Content */}
                      <div className="space-y-4 font-sans text-sm font-medium whitespace-pre-wrap">
                        {currentPageData.content.split('\n\n').map((para, pIdx) => (
                          <p key={pIdx}>
                            {highlightMatchedText(para, pdfSearchText, pdfHighlightEnabled)}
                          </p>
                        ))}
                      </div>

                      {/* Diagram representation (if any defined) */}
                      {currentPageData.diagram && (
                        <div className="mt-6 p-4 rounded-xl border border-dashed text-center flex flex-col justify-center items-center bg-emerald-500/5 text-emerald-500/90 border-emerald-500/30">
                          <span className="text-[10px] font-extrabold tracking-wider uppercase opacity-80 mb-1.5 flex items-center gap-1">
                            <Activity className="w-3.5 h-3.5 animate-pulse" /> Alur Konsep Diagram (PDF-Anatomi)
                          </span>
                          <p className="text-xs font-mono font-bold leading-normal text-slate-400">
                            {currentPageData.diagram}
                          </p>
                        </div>
                      )}

                      {/* Completed Reward Actions if on last page */}
                      {pdfPage === docData.totalPages && (
                        <div className="mt-8 p-4 bg-emerald-500/10 border border-emerald-500/35 rounded-xl text-center space-y-2.5">
                          <Award className="w-8 h-8 text-emerald-500 mx-auto animate-bounce" />
                          <div>
                            <h4 className="font-extrabold text-sm text-slate-850">Selamat! Kamu Telah Menuntaskan Bacaan</h4>
                            <p className="text-[10px] text-slate-500 mt-0.5 leading-normal">
                              Satu langkah lebih dekat menuju ketuntasan belajar semester ini. Klaim bonus XP keaktifan sekarang!
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              if (!completedMaterials.includes(activePdfDoc.id)) {
                                toggleMaterialCompleted(activePdfDoc.id, activePdfDoc.title);
                              } else {
                                addToast("ℹ️ Sudah Selesai", "Materi ini sudah kamu tandai selesai sebelumnya.", "info");
                              }
                            }}
                            className={`px-4 py-2 text-xs font-black rounded-lg transition-all ${
                              completedMaterials.includes(activePdfDoc.id)
                                ? "bg-emerald-100 text-emerald-700 cursor-default border border-emerald-300"
                                : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20"
                            }`}
                          >
                            {completedMaterials.includes(activePdfDoc.id) ? "✓ Sudah Ditandai Selesai" : "Materi Selesai Dibaca (+15 XP)"}
                          </button>
                        </div>
                      )}

                      {/* End of Page line */}
                      <div className="pt-6 mt-6 border-t border-dashed border-slate-350 opacity-60 flex justify-between items-center text-[10px]">
                        <span className="font-bold">Materi: {activePdfDoc.title}</span>
                        <span>Hlm {pdfPage} dari {docData.totalPages}</span>
                      </div>

                    </div>
                  </div>

                </div>

                {/* Modal Footer status bar */}
                <div className="bg-slate-950/90 px-4 py-2 border-t border-slate-800 text-[10px] text-slate-400 flex flex-wrap justify-between items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span>Layanan PDF Madrasah terhubung langsung ke gdrive penyimpanan</span>
                  </div>
                  <div>
                    <span>Pembaca Aktif: <strong className="text-slate-200">Ahmad Rayhan</strong> (Murid Kelas 6-A)</span>
                  </div>
                </div>

              </div>
            );
          })()}
        </div>
      )}

      {/* 5. Detail Acara Kalender Akademik Modal */}
      {selectedCalendarEventDetail && (
        <div className="fixed inset-0 z-[5000] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl border border-slate-100 animate-scaleUp">
            {(() => {
              const ev = selectedCalendarEventDetail;
              const isSaved = savedCalendarReminders.includes(ev.id);
              let headerBg = "bg-slate-100 text-slate-855";
              let catLabel = ev.category;
              if (ev.category === "libur") {
                headerBg = "bg-rose-500 text-white";
                catLabel = "Hari Libur";
              } else if (ev.category === "ujian") {
                headerBg = "bg-indigo-600 text-white";
                catLabel = "Jadwal Ujian";
              } else if (ev.category === "keagamaan") {
                headerBg = "bg-emerald-600 text-white";
                catLabel = "Peringatan Keagamaan";
              } else if (ev.category === "kegiatan") {
                headerBg = "bg-amber-500 text-white";
                catLabel = "Kegiatan Madrasah";
              }

              const getIndonesianMonthName = (dateStr: string) => {
                const parts = dateStr.split("-");
                if (parts.length < 2) return "";
                const monthNum = parseInt(parts[1], 10);
                const indonesianMonths = [
                  "", "Januari", "Februari", "Maret", "April", "Mei", "Juni",
                  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
                ];
                return indonesianMonths[monthNum] || "";
              };

              const formatCalendarDate = (startDate: string, endDate?: string) => {
                const formatSingle = (dateStr: string) => {
                  const parts = dateStr.split("-");
                  if (parts.length < 3) return dateStr;
                  const day = parseInt(parts[2], 10);
                  const month = getIndonesianMonthName(dateStr);
                  const year = parts[0];
                  return `${day} ${month} ${year}`;
                };

                if (!endDate) {
                  return formatSingle(startDate);
                }

                const startSplit = startDate.split("-");
                const endSplit = endDate.split("-");
                if (startSplit[0] === endSplit[0] && startSplit[1] === endSplit[1]) {
                  const sDay = parseInt(startSplit[2], 10);
                  const eDay = parseInt(endSplit[2], 10);
                  const month = getIndonesianMonthName(startDate);
                  const year = startSplit[0];
                  return `${sDay} s.d. ${eDay} ${month} ${year}`;
                }

                return `${formatSingle(startDate)} s.d. ${formatSingle(endDate)}`;
              };

              return (
                <>
                  <div className={`p-4 ${headerBg} flex items-center justify-between`}>
                    <div>
                      <span className="text-[9px] uppercase font-black tracking-widest bg-white/20 px-2 py-0.5 rounded-full text-white">
                        {catLabel}
                      </span>
                      <h4 className="font-extrabold text-sm mt-1.5 leading-snug">{ev.title}</h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCalendarEventDetail(null)}
                      className="p-1 rounded-lg bg-black/10 hover:bg-black/20 text-white transition shrink-0"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-4 space-y-3.5">
                    <div className="space-y-3 text-xs text-slate-700">
                      <div>
                        <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">Tanggal & Rentang</p>
                        <p className="text-xs font-bold text-slate-800 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3.5 h-3.5 text-slate-500" />
                          {formatCalendarDate(ev.startDate, ev.endDate)}
                        </p>
                      </div>

                      {ev.hijriDate && (
                        <div>
                          <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">Penanggalan Hijriah</p>
                          <p className="text-xs font-bold text-emerald-800 flex items-center gap-1.5 mt-0.5">
                            <span>🕌</span> {ev.hijriDate}
                          </p>
                        </div>
                      )}

                      {ev.category === "libur" && (
                        <div>
                          <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">Status Libur</p>
                          <div className="inline-flex items-center gap-1 bg-rose-50 border border-rose-100 text-rose-800 text-[9px] font-bold px-2 py-0.5 rounded-md mt-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                            {ev.isNationalHoliday ? "Hari Libur Nasional" : "Libur Khusus Madrasah"}
                          </div>
                        </div>
                      )}

                      <div>
                        <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">Keterangan / Agenda</p>
                        <p className="text-xs text-slate-600 leading-relaxed font-semibold bg-slate-50 border border-slate-100 p-3 rounded-lg mt-0.5 whitespace-pre-wrap">
                          {ev.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-150 flex items-center justify-end gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setSelectedCalendarEventDetail(null)}
                        className="p-1.5 px-3 font-bold text-slate-500 hover:text-slate-800 bg-slate-100 rounded-lg transition"
                      >
                        Tutup
                      </button>

                      {ev.category === "ujian" && (
                        <button
                          type="button"
                          onClick={() => {
                            if (isSaved) {
                              setSavedCalendarReminders(prev => prev.filter(id => id !== ev.id));
                              addToast(
                                "🔕 Pengingat Dinonaktifkan",
                                `Anda tidak lagi mendapat alarm untuk ujian "${ev.title}".`,
                                "warning"
                              );
                            } else {
                              setSavedCalendarReminders(prev => [...prev, ev.id]);
                              addToast(
                                "⏰ Alarm Ujian Aktif",
                                `Sistem akan secara otomatis mengirimkan alarm push 5 menit sebelum aktivitas "${ev.title}" diselenggarakan!`,
                                "success"
                              );
                            }
                          }}
                          className={`p-1.5 px-3 font-extrabold rounded-lg border transition flex items-center gap-1 ${
                            isSaved
                              ? "bg-amber-150 text-amber-900 border-amber-300"
                              : "bg-amber-600 hover:bg-amber-700 text-white border-transparent"
                          }`}
                        >
                          <Bell className={`w-3 h-3 ${isSaved ? "text-amber-800 fill-amber-500" : "text-amber-100"}`} />
                          <span>{isSaved ? "Alarm Aktif" : "Set Alarm (H-5m)"}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* 6. Tambah Acara Kalender Akademik Modal (Guru) */}
      {showAddEventModal && (
        <div className="fixed inset-0 z-[5000] bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-100 animate-scaleUp">
            <div className="p-4 bg-emerald-600 text-white flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-sm">Tambah Acara Kalender</h4>
                <p className="text-[9px] text-emerald-100 mt-0.5">Sampaikan rencana ujian, libur, atau kegiatan madrasah</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddEventModal(false)}
                className="p-1 rounded-lg bg-black/10 hover:bg-black/20 text-white transition shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCalendarEvent} className="p-4 space-y-3.5 text-xs">
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="font-extrabold text-slate-500 uppercase text-[9px]">Nama Kegiatan / Acara</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Penilaian Tengah Semester (PTS)"
                    value={newEventTitle}
                    onChange={(e) => setNewEventTitle(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="font-extrabold text-slate-500 uppercase text-[9px]">Kategori</label>
                    <select
                      value={newEventCategory}
                      onChange={(e) => setNewEventCategory(e.target.value as any)}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800 text-xs font-semibold cursor-pointer"
                    >
                      <option value="ujian">Jadwal Ujian</option>
                      <option value="libur">Hari Libur</option>
                      <option value="keagamaan">Hari Besar Keagamaan</option>
                      <option value="kegiatan">Kegiatan Madrasah</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-extrabold text-slate-500 uppercase text-[9px]">Keterangan Hijriah</label>
                    <input
                      type="text"
                      placeholder="Misal: 10 Muharram"
                      value={newEventHijri}
                      onChange={(e) => setNewEventHijri(e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="font-extrabold text-slate-500 uppercase text-[9px]">Tanggal Mulai</label>
                    <input
                      type="date"
                      required
                      value={newEventStartDate}
                      onChange={(e) => setNewEventStartDate(e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-extrabold text-slate-500 uppercase text-[9px]">Tanggal Selesai</label>
                    <input
                      type="date"
                      value={newEventEndDate}
                      onChange={(e) => setNewEventEndDate(e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-extrabold text-slate-500 uppercase text-[9px]">Deskripsi Lengkap & Lokasi</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Detail anjuran pakaian, penanggung jawab, dll..."
                    value={newEventDescription}
                    onChange={(e) => setNewEventDescription(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-150 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddEventModal(false)}
                  className="px-3 py-1.5 font-bold text-slate-550 hover:text-slate-800 bg-slate-50 rounded-lg border border-slate-200 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-3 py-1.5 font-black text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-650/10 rounded-lg transition active:translate-y-0.5 cursor-pointer"
                >
                  Publikasikan Acara
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
