/**
 * types.ts
 * Defines interfaces and types for MIN 1 Banyuwangi Learning Ecosystem
 */

export type UserRole = "guru" | "siswa" | "orang_tua" | "admin" | "kepala_sekolah";

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  email: string;
  className?: string; // For Siswa / Orang Tua
  studentId?: string; // For Orang Tua to link to their child
  teacherSubject?: string; // For Guru
  points?: number; // Gamification
  level?: number; // Gamification
  badges?: Badge[]; // Gamification
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
  color: string;
  achievedAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  role: string;
  category: "Penting" | "Kegiatan" | "Akademik" | "Umum";
}

export interface ScheduleItem {
  id: string;
  time: string;
  subject: string;
  class: string;
  teacher: string;
  room?: string;
}

export interface MaterialItem {
  id: string;
  title: string;
  type: "pdf" | "ppt" | "video" | "audio" | "e-book" | "lkpd" | "infografis" | "link";
  url: string;
  description?: string;
  duration?: string; // e.g., "10m Video", "24 hlm"
  isBookmarked?: boolean;
}

export interface Chapter {
  id: string;
  title: string;
  description?: string;
  materials: MaterialItem[];
}

export interface Subject {
  id: string;
  name: string;
  grade: string; // e.g. "Kelas 6"
  icon: string; // Lucide icon identifier
  color: string; // Tailwind class
  chapters: Chapter[];
}

export interface TeacherJournal {
  id: string;
  date: string;
  className: string;
  subject: string;
  topic: string;
  absentees: string[];
  notes: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: "pilihan_ganda" | "benar_salah" | "menjodohkan" | "isian" | "uraian";
  options?: string[]; // main choices
  matchingLeft?: string[]; // for menjodohkan
  matchingRight?: string[]; // for menjodohkan
  correctAnswer: string; // or correct matches
  explanation?: string;
}

export interface Quiz {
  id: string;
  title: string;
  subject: string;
  grade: string;
  durationMinutes: number;
  questions: QuizQuestion[];
  dueDate: string;
  status: "aktif" | "selesai" | "draft";
}

export interface QuizResult {
  quizId: string;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  correctCount: number;
  timeSpentMinutes: number;
  submittedAt: string;
  studentName: string;
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  grade: string;
  description: string;
  rubricCriteria: string[];
  dueDate: string;
  status: "aktif" | "selesai" | "draft";
  submissions?: AssignmentSubmission[];
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  filePath: string;
  fileName: string;
  fileType: "pdf" | "image" | "video" | "document";
  submittedAt: string;
  grade?: number;
  feedback?: string;
  rubricGrades?: { [key: string]: number }; // criteria name -> score
}

export interface AttendanceRecord {
  id: string;
  date: string;
  studentId: string;
  studentName: string;
  className: string;
  status: "hadir" | "izin" | "sakit" | "alpha";
  method: "manual" | "qr" | "rfid" | "geolocation";
  time: string;
  coordinate?: string;
  note?: string;
  approvalStatus?: "pending" | "approved" | "rejected";
}

export interface RaportRecord {
  studentId: string;
  studentName: string;
  className: string;
  semester: string;
  grades: {
    subjectId: string;
    subjectName: string;
    formatif: number;
    sumatif: number;
    proyek: number;
    sikap: "A" | "B" | "C" | "D"; // Nilai sikap
    akhir: number;
  }[];
  catatanGuru: string;
  kehadiran: {
    sakit: number;
    izin: number;
    alpha: number;
    totalHadir: number;
  };
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  category: "Buku Pelajaran" | "Modul Ajar" | "LKPD" | "E-book" | "Video Pembelajaran";
  coverUrl?: string; // placeholder text or URL
  isFavorite?: boolean;
  historyRead?: string; // last read date
  pagesCount: number;
}

export interface VideoItem {
  id: string;
  title: string;
  category: string; // e.g. "IPAS", "PABP", "Bahasa Indonesia"
  videoId: string; // simulated
  duration: string;
  views: number;
  author: string;
  playlist?: string;
}

export interface DiscussionPost {
  id: string;
  user: {
    name: string;
    role: UserRole;
    avatarUrl?: string;
  };
  title?: string;
  content: string;
  createdAt: string;
  category: string; // "IPAS", "Umum", "Homework Helper", etc.
  likes: number;
  replies: DiscussionReply[];
}

export interface DiscussionReply {
  id: string;
  user: {
    name: string;
    role: UserRole;
    avatarUrl?: string;
  };
  content: string;
  createdAt: string;
}

export interface AcademicCalendarEvent {
  id: string;
  title: string;
  category: "libur" | "ujian" | "keagamaan" | "kegiatan";
  startDate: string;
  endDate?: string;
  description: string;
  isNationalHoliday?: boolean;
  hijriDate?: string;
}

