/**
 * mockData.ts
 * Pre-populated educational database for MIN 1 Banyuwangi.
 */

import { 
  UserProfile, 
  Announcement, 
  ScheduleItem, 
  Subject, 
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

export const USER_PROFILES: UserProfile[] = [
  {
    id: "guru-1",
    name: "Ustadz Eko Prasetyo, S.Pd.I",
    role: "guru",
    email: "eko_prasetyo@min1banyuwangi.sch.id",
    teacherSubject: "IPAS & Akidah Akhlak",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
  },
  {
    id: "siswa-1",
    name: "Ahmad Rayhan",
    role: "siswa",
    email: "rayhan@min1banyuwangi.sch.id",
    className: "Kelas 6-A",
    points: 340,
    level: 4,
    avatarUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150",
    badges: [
      {
        id: "b1",
        title: "Juara Literasi",
        description: "Membaca 5 e-book dalam satu minggu",
        icon: "BookOpen",
        color: "bg-emerald-500",
        achievedAt: "2026-06-15"
      },
      {
        id: "b2",
        title: "Hafidz Mingguan",
        description: "Menyelesaikan hafalan Surat pendek pilihan",
        icon: "Award",
        color: "bg-amber-500",
        achievedAt: "2026-06-18"
      }
    ]
  },
  {
    id: "ortu-1",
    name: "Bapak Sutrisno",
    role: "orang_tua",
    email: "sutrisno@gmail.com",
    className: "Kelas 6-A",
    studentId: "siswa-1",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
  },
  {
    id: "kepsek-1",
    name: "Hj. Siti Mutmainah, M.Pd.I",
    role: "kepala_sekolah",
    email: "mutmainah@min1banyuwangi.sch.id",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150"
  }
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-1",
    title: "Pelaksanaan Asesmen Akhir Semester Berbasis Digital",
    content: "Diberitahukan kepada seluruh siswa Kelas 4, 5, dan 6 bahwa Penilaian Sumatif Akhir Semester akan dilaksanakan menggunakan sistem digital LMS Madrasah mulai tanggal 25 Juni 2026. Persiapkan perangkat tablet/handphone dengan baterai penuh dan kuota yang memadai.",
    date: "2026-06-20",
    author: "Hj. Siti Mutmainah, M.Pd.I",
    role: "Kepala Madrasah",
    category: "Penting"
  },
  {
    id: "ann-2",
    title: "Program Pembiasaan Pagi: Dhuha Bersama dan Tilawah",
    content: "Sebagai bagian dari penguatan Profil Pelajar Rahmatan Lil Alamin, setiap hari Selasa s.d. Kamis seluruh siswa wajib hadir jam 06.45 untuk mengikuti salat Dhuha berjamaah dan murottal juz 30 di mushola MIN 1 Banyuwangi.",
    date: "2026-06-18",
    author: "Ustadz Sulaiman",
    role: "Kesiswaan",
    category: "Akademik"
  },
  {
    id: "ann-3",
    title: "Pendaftaran Ekstrakurikuler Robotika Madrasah",
    content: "Telah dibuka pendaftaran ekskul Robotika MIN 1 Banyuwangi untuk melatih kreativitas teknologi siswa. Kuota terbatas hanya untuk 20 siswa. Pendaftaran dapat diisi melalui menu Google Form di Google Workspace integrasi dashboard.",
    date: "2026-06-17",
    author: "Tim Robotik MIN1",
    role: "Kesiswaan",
    category: "Kegiatan"
  }
];

export const STUDENT_SCHEDULE: ScheduleItem[] = [
  { id: "s-1", time: "07:30 - 09:00", subject: "Al-Qur'an Hadits", teacher: "Ustadz Ahmad Fauzi", class: "6-A", room: "Ruang Al-Kindi" },
  { id: "s-2", time: "09:00 - 10:30", subject: "IPAS (Penyerbukan Tumbuhan)", teacher: "Ustadz Eko Prasetyo, S.Pd.I", class: "6-A", room: "Ruang Al-Kindi" },
  { id: "s-3", time: "10:45 - 12:15", subject: "Matematika (Geometri)", teacher: "Ustadz Farhan Basri", class: "6-A", room: "Ruang Al-Kindi" }
];

export const TEACHER_SCHEDULE: ScheduleItem[] = [
  { id: "t-1", time: "07:30 - 09:00", subject: "IPAS (Penyerbukan)", class: "Kelas 6-B", teacher: "Ustedz Eko", room: "Ruang Avicenna" },
  { id: "t-2", time: "09:00 - 10:30", subject: "IPAS (Penyerbukan)", class: "Kelas 6-A", teacher: "Ustadz Eko", room: "Ruang Al-Kindi" },
  { id: "t-3", time: "11:00 - 12:30", subject: "Akidah Akhlak", class: "Kelas 5-A", teacher: "Ustadz Eko", room: "Ruang Al-Ghazali" }
];

export const SUBJECTS_DATABASE: Subject[] = [
  {
    id: "subj-ipas",
    name: "IPAS (Ilmu Pengetahuan Alam & Sosial)",
    grade: "Kelas 6",
    icon: "Leaf",
    color: "bg-emerald-550 border-emerald-500 text-emerald-750",
    chapters: [
      {
        id: "ipas-ch-1",
        title: "Bab 1: Perkembangbiakan Tumbuhan",
        description: "Membahas perkembangbiakan vegetatif dan perkembangbiakan generatif melalui penyerbukan.",
        materials: [
          {
            id: "mat-1-1",
            title: "Video Pembelajaran: Proses Penyerbukan Generatif",
            type: "video",
            url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            description: "Video animasi cara serbuk sari membuahi kepala putik pada bunga kembang sepatu.",
            duration: "8 Menit Video"
          },
          {
            id: "mat-1-2",
            title: "Modul Ajar: Kurikulum Merdeka Penyerbukan",
            type: "pdf",
            url: "#",
            description: "Modul ajar lengkap berisi materi bacaan, struktur anatomi bunga, dan bagan.",
            duration: "12 Halaman PDF"
          },
          {
            id: "mat-1-3",
            title: "LKPD: Pengamatan Struktur Bunga Sempurna",
            type: "lkpd",
            url: "#",
            description: "Lembar Kerja Siswa interaktif untuk diisi setelah mengamati bunga asli di sekitar madrasah.",
            duration: "Interaktif"
          },
          {
            id: "mat-1-4",
            title: "Buku Pelajaran Digital IPAS - Bab 1",
            type: "e-book",
            url: "#",
            description: "Bab 1 Buku teks utama terbitan Kemenag RI.",
            duration: "18 Halaman"
          }
        ]
      },
      {
        id: "ipas-ch-2",
        title: "Bab 2: Siklus Air dan Pelestarian Lingkungan",
        description: "Memahami evaporasi, kondensasi, presipitasi, dan aktivitas menjaga kebersihan air.",
        materials: [
          {
            id: "mat-2-1",
            title: "Infografis Siklus Hidrologi Hidup",
            type: "infografis",
            url: "#",
            description: "Poster berwarna resolusi tinggi mengenai siklus hidrologi bumi.",
            duration: "File Poster"
          }
        ]
      }
    ]
  },
  {
    id: "subj-aqidah",
    name: "Akidah Akhlak",
    grade: "Kelas 6",
    icon: "HeartHandshake",
    color: "bg-teal-550 border-teal-500 text-teal-750",
    chapters: [
      {
        id: "aq-ch-1",
        title: "Bab 1: Mengenal Sifat-Sifat Allah melalui Asmaul Husna",
        description: "Mempelajari makna Al-Qawiyyu, Al-Majid, Al-Qayyum dan pembiasaan implementasinya.",
        materials: [
          {
            id: "mat-aq-1",
            title: "E-Book: Pembiasaan Karakter Mulia",
            type: "e-book",
            url: "#",
            description: "Petunjuk praktis penanaman akhlak mulia sehari-hari.",
            duration: "25 Hlaman"
          }
        ]
      }
    ]
  },
  {
    id: "subj-fiqih",
    name: "Fiqih Madrasah",
    grade: "Kelas 6",
    icon: "BookOpen",
    color: "bg-sky-550 border-sky-500 text-sky-750",
    chapters: [
      {
        id: "fiqih-ch-1",
        title: "Bab 1: Makanan dan Minuman Halal Haram",
        description: "Rambu-rambu mengonsumsi makanan halal serta ciri-ciri makanan haram sesuai syariat.",
        materials: [
          {
            id: "mat-fiqih-1",
            title: "Presentasi PPT Makanan Thayyib",
            type: "ppt",
            url: "#",
            description: "Slide presentasi guru tentang beda halal zatnya dengan halal cara memperolehnya.",
            duration: "15 Slide PPT"
          }
        ]
      }
    ]
  }
];

export const MOCK_QUIZZES: Quiz[] = [
  {
    id: "quiz-1",
    title: "Kuis Bab 1 IPAS: Penyerbukan Tumbuhan",
    subject: "IPAS",
    grade: "6-A",
    durationMinutes: 15,
    dueDate: "2026-06-25",
    status: "aktif",
    questions: [
      {
        id: "q1-1",
        question: "Apakah nama alat kelamin jantan pada bunga?",
        type: "pilihan_ganda",
        options: ["A. Kepala Putik", "B. Benang Sari", "C. Kelopak Bunga", "D. Mahkota Bunga"],
        correctAnswer: "B. Benang Sari",
        explanation: "Benang sari menghasilkan serbuk sari sebagai sel gamet jantan pada bunga."
      },
      {
        id: "q1-2",
        question: "Peristiwa penyerbukan yang terjadi jika serbuk sari jatuh ke kepala putik bunga lain tetapi masih dalam satu pohon disebut penyerbukan tetangga (Geitonogami).",
        type: "benar_salah",
        options: ["Benar", "Salah"],
        correctAnswer: "Benar",
        explanation: "Benar, penyerbukan tetangga terjadi ketika serbuk sari jatuh pada putik bunga lain yang masih berada dalam satu tumbuhan."
      },
      {
        id: "q1-3",
        question: "Penyerbukan yang dibantu oleh serangga (misal lebah, kupu-kupu) memiliki ciri-ciri bunga yang bermahkota menarik, berwarna cerah, dan menghasilkan nektar manis.",
        type: "benar_salah",
        options: ["Benar", "Salah"],
        correctAnswer: "Benar",
        explanation: "Warna cerah dan nektar menarik perhatian serangga untuk mendekap mahkota bunga."
      },
      {
        id: "q1-4",
        question: "Sebutkan nama bagian bunga yang berfungsi untuk menarik perhatian serangga pembantu penyerbukan!",
        type: "isian",
        correctAnswer: "mahkota bunga",
        explanation: "Mahkota bunga (corolla) yang berwarna-warni berfungsi memancing kehadiran serangga pengisap nektar."
      },
      {
        id: "q1-5",
        question: "Bagaimanakah proses pembuahan generatif terjadi pada bunga setelah terjadinya proses penyerbukan? Jelaskan secara singkat!",
        type: "uraian",
        correctAnswer: "Serbuk sari berkecambah membentuk buluh serbuk sari yang berjalan menuju bakal buah, kemudian membuahi sel telur.",
        explanation: "Pembuahan generatif terjadi ketika inti sel kelamin jantan (serbuk sari) menyatu dengan inti sel kelamin betina (sel telur) di dalam bakal biji."
      }
    ]
  },
  {
    id: "quiz-2",
    title: "Latihan Soal 1: Makanan dan Minuman Halal",
    subject: "Fiqih",
    grade: "6-A",
    durationMinutes: 10,
    dueDate: "2026-06-28",
    status: "aktif",
    questions: [
      {
        id: "q2-1",
        question: "Salah satu kriteria makanan halal adalah harus Thayyib. Apa arti dari Thayyib?",
        type: "pilihan_ganda",
        options: ["A. Mahal dan mewah", "B. Bersih, suci, menyehatkan, dan baik untuk tubuh", "C. Diimpor dari luar negeri", "D. Berwarna cerah"],
        correctAnswer: "B. Bersih, suci, menyehatkan, dan baik untuk tubuh",
        explanation: "Thayyib berarti baik, aman dikonsumsi, bergizi, dan bebas kontaminasi kotoran."
      },
      {
        id: "q2-2",
        question: "Semua hewan laut bangkainya berstatus haram untuk dimakan bagi umat Muslim.",
        type: "benar_salah",
        options: ["Benar", "Salah"],
        correctAnswer: "Salah",
        explanation: "Sesuai hadis, air laut itu suci dan bangkai hewannya (ikan) adalah halal."
      }
    ]
  }
];

export const MOCK_ASSIGNMENTS: Assignment[] = [
  {
    id: "asg-1",
    title: "Proyek LKPD Mandiri: Menggambar dan Melabeli Anatomi Bunga",
    subject: "IPAS",
    grade: "6-A",
    description: "Carilah satu kuntum bunga utuh di pekarangan rumah Anda (misal kembang sepatu, kamboja, atau pepaya). Amati bagian-bagian bunga tersebut secara teliti. Gambarlah sketsa anatomi bunga tersebut di atas kertas gambar A4, lalu beri label bagian (Kepala Putik, Benang Sari, Mahkota, Bakal Biji, Tangkai). Foto hasil gambarmu dan unggah dalam format PDF/Gambar.",
    rubricCriteria: [
      "Kerapihan menggambar (Skor maks: 30)",
      "Ketepatan melabeli 5 bagian utama bunga (Skor maks: 50)",
      "Ketepatan pengumpulan waktu (Skor maks: 20)"
    ],
    dueDate: "2026-06-26",
    status: "aktif",
    submissions: [
      {
        id: "sub-1",
        assignmentId: "asg-1",
        studentId: "siswa-1",
        studentName: "Ahmad Rayhan",
        filePath: "#",
        fileName: "Rayhan_AnatomiBunga_Kelas6A.pdf",
        fileType: "pdf",
        submittedAt: "2026-06-19",
        grade: 95,
        feedback: "Bagus sekali Rayhan! Gambar sangat detail, rapi, dan semua label ditempatkan secara tepat.",
        rubricGrades: {
          "Kerapihan menggambar (Skor maks: 30)": 28,
          "Ketepatan melabeli 5 bagian utama bunga (Skor maks: 50)": 48,
          "Ketepatan pengumpulan waktu (Skor maks: 20)": 19
        }
      }
    ]
  }
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { id: "att-pending-1", date: "2026-06-21", studentId: "siswa-2", studentName: "Lailatul Fitriyah", className: "Kelas 6-A", status: "izin", method: "manual", time: "07:05", note: "Menghadiri acara pernikahan kakak kandung di luar kota", approvalStatus: "pending" },
  { id: "att-pending-2", date: "2026-06-21", studentId: "siswa-3", studentName: "Faisal Rahman", className: "Kelas 6-A", status: "sakit", method: "manual", time: "07:45", note: "Demam tinggi dan flu, disarankan istirahat oleh dokter (Surat dokter menyusul)", approvalStatus: "pending" },
  { id: "att-1", date: "2026-06-20", studentId: "siswa-1", studentName: "Ahmad Rayhan", className: "Kelas 6-A", status: "hadir", method: "geolocation", time: "07:12", coordinate: "-8.2144, 114.3695" },
  { id: "att-2", date: "2026-06-20", studentId: "siswa-2", studentName: "Bambang Wijaya", className: "Kelas 6-A", status: "hadir", method: "qr", time: "07:22" },
  { id: "att-3", date: "2026-06-20", studentId: "siswa-3", studentName: "Siti Rahmawati", className: "Kelas 6-A", status: "sakit", method: "manual", time: "08:15", note: "Sakit diare ringan", approvalStatus: "approved" },
  { id: "att-4", date: "2026-06-20", studentId: "siswa-4", studentName: "Farhan Mahendra", className: "Kelas 6-A", status: "izin", method: "manual", time: "07:30", note: "Acara keluarga penting", approvalStatus: "approved" },
  { id: "att-5", date: "2026-06-19", studentId: "siswa-1", studentName: "Ahmad Rayhan", className: "Kelas 6-A", status: "hadir", method: "qr", time: "06:58" },
];

export const MOCK_RAPORTS: RaportRecord[] = [
  {
    studentId: "siswa-1",
    studentName: "Ahmad Rayhan",
    className: "Kelas 6-A",
    semester: "Semester Genap 2025/2026",
    catatanGuru: "Rayhan menunjukkan minat yang sangat tinggi pada materi sains (IPAS) dan keaktifannya di kelas sangat baik. Pertahankan kedisiplinan dan akhlak mulia dalam pergaulan sehari-hari.",
    kehadiran: {
      sakit: 1,
      izin: 1,
      alpha: 0,
      totalHadir: 125
    },
    grades: [
      { subjectId: "subj-ipas", subjectName: "IPAS (Sains)", formatif: 92, sumatif: 88, proyek: 95, sikap: "A", akhir: 91 },
      { subjectId: "subj-aqidah", subjectName: "Akidah Akhlak", formatif: 95, sumatif: 90, proyek: 90, sikap: "A", akhir: 92 },
      { subjectId: "subj-fiqih", subjectName: "Fiqih Madrasah", formatif: 88, sumatif: 85, proyek: 80, sikap: "B", akhir: 85 },
      { subjectId: "subj-mat", subjectName: "Matematika", formatif: 85, sumatif: 82, proyek: 80, sikap: "B", akhir: 83 },
      { subjectId: "subj-alqur", subjectName: "Al-Qur'an Hadits", formatif: 92, sumatif: 88, proyek: 90, sikap: "A", akhir: 90 },
      { subjectId: "subj-barab", subjectName: "Bahasa Arab", formatif: 82, sumatif: 80, proyek: 85, sikap: "B", akhir: 81 }
    ]
  }
];

export const MOCK_LIBRARY_BOOKS: LibraryBook[] = [
  { id: "b-1", title: "Buku Siswa IPAS Kelas 6 SD/MI", author: "Kemristekdikbud", category: "Buku Pelajaran", pagesCount: 210, isFavorite: true },
  { id: "b-2", title: "Buku Siswa Fiqih Kelas 6 Madrasah Ibtidaiyah", author: "Kementerian Agama RI", category: "Buku Pelajaran", pagesCount: 160, isFavorite: false, historyRead: "2026-06-19" },
  { id: "b-3", title: "E-Book: Cerita 25 Nabi dan Rasul Berwarna", author: "Yudi Prasetyo", category: "E-book", pagesCount: 124, isFavorite: true },
  { id: "b-4", title: "E-Book: Berpikir Komputasional & Coding Anak", author: "Ratih Sukma", category: "E-book", pagesCount: 88, isFavorite: false },
  { id: "b-5", title: "Modul Ajar Pembelajaran Berbasis STEAM MI", author: "Ustadz Eko Prasetyo", category: "Modul Ajar", pagesCount: 45, isFavorite: false },
];

export const MOCK_VIDEOS: VideoItem[] = [
  { id: "v-1", title: "Animasi Kreatif: Bagaimana Tumbuhan Menangkap Cahaya Matahari?", category: "IPAS", videoId: "bIco1u-7j3Y", duration: "05:42", views: 245, author: "Ustadz Eko Prasetyo", playlist: "Sains Menyenangkan" },
  { id: "v-2", title: "Tata Cara Wudhu Sesuai Sunnah Nabi SAW (Anak-Anak)", category: "Fiqih", videoId: "dQw4w9WgXcQ", duration: "10:15", views: 320, author: "Ustadzah Fatimah", playlist: "Fardu Ain MI" },
  { id: "v-3", title: "Mengenal Rumah Adat Jawa Timur & Budaya Banyuwangen", category: "IPAS", videoId: "bIco1u-7j3Y", duration: "08:12", views: 189, author: "Ustadz Eko Prasetyo", playlist: "Budaya Lokal" }
];

export const MOCK_DISCUSSIONS: DiscussionPost[] = [
  {
    id: "d-1",
    user: {
      name: "Ahmad Rayhan",
      role: "siswa",
      avatarUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150"
    },
    title: "Mengapa kumbang sangat suka bunga yang berwarna kuning cerah?",
    content: "Teman-teman dan Ustadz, kemarin saya mengamati bunga matahari di kebun belakang madrasah. Ada banyak kumbang kecil yang hinggap di sana dibanding bunga melati putih yang ada disampingnya. Apakah kaitan warna kelopak mahkota dengan datangnya serangga pembantu penyerbukan tersebut?",
    createdAt: "2026-06-20T10:15:00Z",
    category: "IPAS",
    likes: 12,
    replies: [
      {
        id: "rep-1",
        user: {
          name: "Ustadz Eko Prasetyo, S.Pd.I",
          role: "guru",
          avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
        },
        content: "Masya Allah, pertanyaan yang kritis Rayhan! Serangga seperti kumbang dan lebah memiliki reseptor cahaya khusus yang sangat sensitif terhadap warna terang seperti kuning, jingga, dan biru. Selain itu bunga kuning berukuran besar umumnya menguapkan aroma nectar yang kuat pada siang hari. Itulah salah satu tanda kesempurnaan ciptaan-Nya agar bunga tersebut mudah diserbuki. Hebat pengamatanmu!",
        createdAt: "2026-06-20T11:00:00Z"
      }
    ]
  },
  {
    id: "d-2",
    user: {
      name: "Siti Rahmawati",
      role: "siswa",
      avatarUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150"
    },
    title: "Tanya Cara Menghitung Luas Juring Lingkaran",
    content: "Halo ustadz Farhan dan teman-teman, ada yang punya cara cepat mengingat rumus luas juring lingkaran? Saya sering tertukar dengan panjang busur.",
    createdAt: "2026-06-19T14:30:00Z",
    category: "Matematika",
    likes: 4,
    replies: []
  }
];

export const TEACHER_JOURNALS: TeacherJournal[] = [
  {
    id: "j-1",
    date: "2026-06-20",
    className: "6-A",
    subject: "IPAS",
    topic: "Macam-macam penyerbukan (Klever, Anemogami, Hidrogami, Antropogami)",
    absentees: ["Siti Rahmawati (Sakit)", "Farhan Mahendra (Izin)"],
    notes: "Pembelajaran berjalan sangat interaktif. Anak-anak praktik membedakan benang sari dan kepala putik menggunakan kembang sepatu asli. Sebagian besar anak sudah tuntas memahami konsep penyerbukan tetangga."
  },
  {
    id: "j-2",
    date: "2026-06-19",
    className: "6-B",
    subject: "IPAS",
    topic: "Organ Kelamin Bunga Sempurna",
    absentees: [],
    notes: "Siswa kelas 6-B kondusif. Mulai mengenalkan konsep penyerbukan sendiri (Autogami)."
  }
];

export const INITIAL_CALENDAR_EVENTS: AcademicCalendarEvent[] = [
  {
    id: "cal-1",
    title: "Penilaian Sumatif Akhir Semester (PSAS) Genap",
    category: "ujian",
    startDate: "2026-06-25",
    endDate: "2026-07-02",
    description: "Evaluasi hasil belajar siswa selama semester genap TA 2025/2026 berbasis digital menggunakan tablet/smartphone mandiri."
  },
  {
    id: "cal-2",
    title: "Libur Kenaikan Kelas & Akhir Semester Genap",
    category: "libur",
    startDate: "2026-06-25",
    endDate: "2026-07-10",
    description: "Pembagian Raport Semester Genap dilaksanakan pada 24 Juni 2026, diikuti masa libur kenaikan kelas untuk seluruh siswa MIN 1 Banyuwangi.",
    isNationalHoliday: false
  },
  {
    id: "cal-3",
    title: "Tahun Baru Islam 1448 Hijriah",
    category: "keagamaan",
    startDate: "2026-07-16",
    description: "Hari besar keagamaan menyambut 1 Muharram 1448 H. Siswa diharapkan mengikuti istighosah dan do'a bersama di lingkungan tempat tinggal masing-masing.",
    isNationalHoliday: true,
    hijriDate: "1 Muharram 1448 H"
  },
  {
    id: "cal-4",
    title: "Hari Pertama Masuk Sekolah Semester Ganjil TA 2026/2027",
    category: "kegiatan",
    startDate: "2026-07-13",
    description: "Daftar ulang, pembagian kelas baru, orientasi wali kelas, serta pengenalan buku teks digital Kurikulum Merdeka."
  },
  {
    id: "cal-5",
    title: "Masa Ta'aruf Siswa Madrasah (MATSAMA)",
    category: "kegiatan",
    startDate: "2026-07-14",
    endDate: "2026-07-16",
    description: "Khusus siswa baru Kelas 1 guna mengenali kultur belajar, tata krama, adab kepada guru, serta lingkungan fisik MIN 1 Banyuwangi."
  },
  {
    id: "cal-6",
    title: "Hari Kemerdekaan Republik Indonesia Ke-81",
    category: "libur",
    startDate: "2026-08-17",
    description: "Upacara bendera merah putih serentak diikuti pawai festival budaya tradisional khas Banyuwangi (Kuda Kencak & Gandrung).",
    isNationalHoliday: true
  },
  {
    id: "cal-7",
    title: "Peringatan Maulid Nabi Muhammad SAW 1448 H / Sholawat Akbar",
    category: "keagamaan",
    startDate: "2026-09-05",
    description: "Pembacaan Kitab Al-Barzanji, tausiyah hikmah maulid, serta pembagian kembang endog (tradisi Muludan khas Banyuwangi).",
    isNationalHoliday: true,
    hijriDate: "12 Rabi'ul Awwal 1448 H"
  },
  {
    id: "cal-8",
    title: "Penilaian Tengah Semester (PTS) Ganjil",
    category: "ujian",
    startDate: "2026-09-14",
    endDate: "2026-09-19",
    description: "Ujian tengah semester untuk menguji pemahaman materi 3 bulan pertama. Berbentuk Computer Based Test (CBT) di kelas."
  },
  {
    id: "cal-9",
    title: "Hari Santri Nasional MIN 1 (Apel Akbar & Pawai Obor)",
    category: "keagamaan",
    startDate: "2026-10-22",
    description: "Menggunakan pakaian ala santri (sarung-koko untuk putra, gamis putih untuk putri). Meneladani perjuangan resolusi jihad para ulama nusantara."
  },
  {
    id: "cal-10",
    title: "Khotmil Qur'an & Doa Bersama Wali Murid",
    category: "kegiatan",
    startDate: "2026-10-25",
    description: "Sinergi madrasah dan wali murid untuk kelancaran studi ananda kelas 6 menuju ujian akhir tingkat madrasah."
  }
];

