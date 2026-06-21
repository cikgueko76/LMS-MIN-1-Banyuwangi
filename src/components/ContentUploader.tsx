import React, { useState, useRef } from "react";
import { 
  Plus, 
  Trash2, 
  Check, 
  Upload, 
  FileText, 
  Video, 
  BookOpen, 
  Award, 
  Sparkles, 
  Book, 
  Clock, 
  Calendar, 
  AlertCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { 
  Subject, 
  Chapter, 
  MaterialItem, 
  Quiz, 
  QuizQuestion, 
  Assignment, 
  LibraryBook, 
  VideoItem,
  UserProfile
} from "../types";

interface ContentUploaderProps {
  type: "materi" | "tugas_kuis" | "perpustakaan" | "video";
  currentUser: UserProfile;
  subjects: Subject[];
  setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>;
  assignments: Assignment[];
  setAssignments: React.Dispatch<React.SetStateAction<Assignment[]>>;
  quizzes: Quiz[];
  setQuizzes: React.Dispatch<React.SetStateAction<Quiz[]>>;
  books: LibraryBook[];
  setBooks: React.Dispatch<React.SetStateAction<LibraryBook[]>>;
  videos: VideoItem[];
  setVideos: React.Dispatch<React.SetStateAction<VideoItem[]>>;
  addToast: (title: string, message: string, type?: "success" | "info" | "warning") => void;
}

export const ContentUploader: React.FC<ContentUploaderProps> = ({
  type,
  currentUser,
  subjects,
  setSubjects,
  assignments,
  setAssignments,
  quizzes,
  setQuizzes,
  books,
  setBooks,
  videos,
  setVideos,
  addToast
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeForm, setActiveForm] = useState<"add_subject" | "upload_material" | "add_assignment" | "add_quiz" | "add_book" | "add_video">(
    type === "materi" ? "upload_material" : type === "tugas_kuis" ? "add_assignment" : type === "perpustakaan" ? "add_book" : "add_video"
  );

  // File drag & drop simulator states
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fakeFileName, setFakeFileName] = useState<string>("");
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form states - Subject block
  const [subjectName, setSubjectName] = useState("");
  const [subjectGrade, setSubjectGrade] = useState("Kelas 6");
  const [subjectIcon, setSubjectIcon] = useState("BookOpen");
  const [subjectColor, setSubjectColor] = useState("bg-emerald-600");

  // Form states - Material block
  const [targetSubjectId, setTargetSubjectId] = useState(subjects[0]?.id || "");
  const [chapterTitle, setChapterTitle] = useState("");
  const [materialTitle, setMaterialTitle] = useState("");
  const [materialType, setMaterialType] = useState<"pdf" | "ppt" | "video" | "audio" | "e-book" | "lkpd" | "infografis">("pdf");
  const [materialDesc, setMaterialDesc] = useState("");
  const [materialDuration, setMaterialDuration] = useState("");

  // Form states - Assignment block
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [assignmentSubject, setAssignmentSubject] = useState("");
  const [assignmentGrade, setAssignmentGrade] = useState("Kelas 6-A");
  const [assignmentDesc, setAssignmentDesc] = useState("");
  const [assignmentRubrics, setAssignmentRubrics] = useState("Kesesuaian Materi, Kerapian Tulisan, Ketepatan Struktur");
  const [assignmentDueDate, setAssignmentDueDate] = useState("2026-06-30");

  // Form states - Quiz block
  const [quizTitle, setQuizTitle] = useState("");
  const [quizSubject, setQuizSubject] = useState("");
  const [quizGrade, setQuizGrade] = useState("Kelas 6-A");
  const [quizDuration, setQuizDuration] = useState(15);
  const [quizDueDate, setQuizDueDate] = useState("2026-06-30");
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([
    {
      id: "q-1",
      question: "Apakah nama organel sel tanaman yang berfungsi untuk fotosintesis?",
      type: "pilihan_ganda",
      options: ["Mitokondria", "Kloroplas", "Dinding Sel", "Vakuola"],
      correctAnswer: "Kloroplas",
      explanation: "Kloroplas mengandung zat hijau daun (klorofil) untuk menangkap cahaya matahari."
    }
  ]);
  const [newQuestionText, setNewQuestionText] = useState("");
  const [newQuestionType, setNewQuestionType] = useState<"pilihan_ganda" | "benar_salah" | "isian">("pilihan_ganda");
  const [newQuestionOptions, setNewQuestionOptions] = useState<string[]>(["", "", "", ""]);
  const [newQuestionCorrect, setNewQuestionCorrect] = useState("");
  const [newQuestionExplanation, setNewQuestionExplanation] = useState("");

  // Form states - Library Book block
  const [bookTitle, setBookTitle] = useState("");
  const [bookAuthor, setBookAuthor] = useState("");
  const [bookCategory, setBookCategory] = useState<"Buku Pelajaran" | "Modul Ajar" | "LKPD" | "E-book">("Buku Pelajaran");
  const [bookPages, setBookPages] = useState<number>(45);

  // Form states - Video block
  const [videoTitle, setVideoTitle] = useState("");
  const [videoCategory, setVideoCategory] = useState("IPAS");
  const [videoYoutubeId, setVideoYoutubeId] = useState("");
  const [videoDuration, setVideoDuration] = useState("10 menit");
  const [videoAuthor, setVideoAuthor] = useState("");

  // Default sets when type changes
  React.useEffect(() => {
    if (type === "materi") setActiveForm("upload_material");
    else if (type === "tugas_kuis") setActiveForm("add_assignment");
    else if (type === "perpustakaan") setActiveForm("add_book");
    else if (type === "video") setActiveForm("add_video");
  }, [type]);

  // Set default subjects if not loaded
  React.useEffect(() => {
    if (subjects.length > 0 && !targetSubjectId) {
      setTargetSubjectId(subjects[0].id);
    }
    if (subjects.length > 0) {
      if (!assignmentSubject) setAssignmentSubject(subjects[0].name);
      if (!quizSubject) setQuizSubject(subjects[0].name);
    }
  }, [subjects]);

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const simulateUpload = (fileName: string, onComplete: () => void) => {
    setUploadProgress(10);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev === null) return 10;
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setUploadProgress(null);
            onComplete();
          }, 350);
          return 100;
        }
        return prev + 20;
      });
    }, 200);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      setFakeFileName(file.name);
      addToast("📂 File Terdeteksi", `File "${file.name}" siap diunggah.`, "info");
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setFakeFileName(file.name);
      addToast("📂 File Dipilih", `File "${file.name}" siap diunggah.`, "info");
    }
  };

  const triggerFileSelect = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Submission handlers
  // 1. ADD SUBJECT
  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjectName.trim()) {
      addToast("⚠️ Kesalahan Input", "Nama mata pelajaran wajib diisi.", "warning");
      return;
    }

    const newSubject: Subject = {
      id: `subj-${Date.now()}`,
      name: subjectName,
      grade: subjectGrade,
      icon: subjectIcon,
      color: subjectColor,
      chapters: []
    };

    setSubjects(prev => [...prev, newSubject]);
    addToast(
      "🎉 Pelajaran Ditambahkan",
      `Mata pelajaran "${subjectName}" untuk ${subjectGrade} berhasil ditambahkan!`,
      "success"
    );

    // Reset Form
    setSubjectName("");
    setTargetSubjectId(newSubject.id);
    setActiveForm("upload_material");
  };

  // 2. UPLOAD MATERIAL
  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetSubjectId) {
      addToast("⚠️ Kesalahan", "Harap pilih mata pelajaran terlebih dahulu.", "warning");
      return;
    }
    if (!chapterTitle.trim() || !materialTitle.trim()) {
      addToast("⚠️ Kesalahan Input", "Nama Bab dan Judul Materi wajib diisi.", "warning");
      return;
    }

    const processSave = () => {
      setSubjects(prev => {
        return prev.map(subj => {
          if (subj.id !== targetSubjectId) return subj;

          // Find if chapter exists
          let updatedChapters = [...subj.chapters];
          let chapIndex = updatedChapters.findIndex(
            ch => ch.title.toLowerCase().trim() === chapterTitle.toLowerCase().trim()
          );

          const newMaterial: MaterialItem = {
            id: `mat-${Date.now()}`,
            title: materialTitle,
            type: materialType,
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", // simulated pdf
            description: materialDesc || `Modul ajar lengkap terkait materi ${materialTitle}.`,
            duration: materialDuration || (materialType === "video" ? "10m Video" : "15 hlm"),
            isBookmarked: false
          };

          if (chapIndex > -1) {
            // Append material to existing chapter
            updatedChapters[chapIndex] = {
              ...updatedChapters[chapIndex],
              materials: [...updatedChapters[chapIndex].materials, newMaterial]
            };
          } else {
            // Create new chapter
            const newChapter: Chapter = {
              id: `chap-${Date.now()}`,
              title: chapterTitle,
              materials: [newMaterial]
            };
            updatedChapters.push(newChapter);
          }

          return {
            ...subj,
            chapters: updatedChapters
          };
        });
      });

      addToast(
        "📚 Materi Ditambahkan",
        `Materi "${materialTitle}" berhasil diunggah ke Bab "${chapterTitle}"!`,
        "success"
      );

      // Reset Form
      setMaterialTitle("");
      setMaterialDesc("");
      setMaterialDuration("");
      setSelectedFile(null);
      setFakeFileName("");
    };

    if (fakeFileName || selectedFile) {
      simulateUpload(fakeFileName || selectedFile?.name || "materi.pdf", processSave);
    } else {
      processSave();
    }
  };

  // 3. ADD ASSIGNMENT
  const handleAddAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignmentTitle.trim() || !assignmentDesc.trim()) {
      addToast("⚠️ Kesalahan Input", "Judul Tugas dan Deskripsi wajib diisi.", "warning");
      return;
    }

    const processSave = () => {
      const newAsg: Assignment = {
        id: `asg-${Date.now()}`,
        title: assignmentTitle,
        subject: assignmentSubject || subjects[0]?.name || "IPAS",
        grade: assignmentGrade,
        description: assignmentDesc,
        rubricCriteria: assignmentRubrics.split(",").map(r => r.trim()).filter(Boolean),
        dueDate: assignmentDueDate,
        status: "aktif"
      };

      setAssignments(prev => [newAsg, ...prev]);
      addToast(
        "📝 Tugas Diaktifkan",
        `Tugas "${assignmentTitle}" untuk pelajaran ${newAsg.subject} berhasil dipublikasikan ke siswa!`,
        "success"
      );

      // Reset
      setAssignmentTitle("");
      setAssignmentDesc("");
      setSelectedFile(null);
      setFakeFileName("");
    };

    if (fakeFileName || selectedFile) {
      simulateUpload(fakeFileName || selectedFile?.name || "instruksi.pdf", processSave);
    } else {
      processSave();
    }
  };

  // 4. ADD QUIZ
  const handleAddQuestion = () => {
    if (!newQuestionText.trim()) {
      addToast("⚠️ Input Kosong", "Isi teks pertanyaan terlebih dahulu.", "warning");
      return;
    }
    if (newQuestionType === "pilihan_ganda" && newQuestionOptions.some(o => !o.trim())) {
      addToast("⚠️ Opsi Kosong", "Untuk pilihan ganda, semua 4 opsi jawaban wajib terisi.", "warning");
      return;
    }
    if (!newQuestionCorrect.trim()) {
      addToast("⚠️ Kunci Jawaban Kosong", "Tentukan kunci jawaban yang benar.", "warning");
      return;
    }

    const q: QuizQuestion = {
      id: `q-${Date.now()}-${quizQuestions.length}`,
      question: newQuestionText,
      type: newQuestionType as any,
      options: newQuestionType === "pilihan_ganda" ? [...newQuestionOptions] : ["Benar", "Salah"],
      correctAnswer: newQuestionCorrect,
      explanation: newQuestionExplanation || "Jawaban terverifikasi sesuai materi kurikulum."
    };

    setQuizQuestions(prev => [...prev, q]);
    addToast("❓ Soal Ditambahkan", "Pertanyaan kuis berhasil direkam di memori draf.", "success");

    // Reset Question fields
    setNewQuestionText("");
    setNewQuestionCorrect("");
    setNewQuestionExplanation("");
    setNewQuestionOptions(["", "", "", ""]);
  };

  const handleCreateQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quizTitle.trim()) {
      addToast("⚠️ Judul Kosong", "Harap tentukan judul kuis terlebih dahulu.", "warning");
      return;
    }
    if (quizQuestions.length === 0) {
      addToast("⚠️ Soal Kosong", "Kuis harus memiliki minimal satu pertanyaan aktif.", "warning");
      return;
    }

    const newQuiz: Quiz = {
      id: `quiz-${Date.now()}`,
      title: quizTitle,
      subject: quizSubject || subjects[0]?.name || "IPAS",
      grade: quizGrade,
      durationMinutes: quizDuration,
      questions: quizQuestions,
      dueDate: quizDueDate,
      status: "aktif"
    };

    setQuizzes(prev => [newQuiz, ...prev]);
    addToast(
      "🎯 Kuis Dipublikasikan",
      `Asesmen Kuis "${quizTitle}" berisi ${quizQuestions.length} pertanyaan selesai diposkan!`,
      "success"
    );

    // Reset Quiz
    setQuizTitle("");
    setQuizQuestions([
      {
        id: "q-1",
        question: "Apakah nama organel sel tanaman yang berfungsi untuk fotosintesis?",
        type: "pilihan_ganda",
        options: ["Mitokondria", "Kloroplas", "Dinding Sel", "Vakuola"],
        correctAnswer: "Kloroplas",
        explanation: "Kloroplas mengandung zat hijau daun (klorofil) untuk menangkap cahaya matahari."
      }
    ]);
  };

  // 5. ADD LIBRARY BOOK
  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle.trim() || !bookAuthor.trim()) {
      addToast("⚠️ Kesalahan Input", "Judul Buku dan Pengarang wajib diisi.", "warning");
      return;
    }

    const processSave = () => {
      const newBook: LibraryBook = {
        id: `book-${Date.now()}`,
        title: bookTitle,
        author: bookAuthor,
        category: bookCategory,
        pagesCount: bookPages,
        coverUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=150",
        isFavorite: false
      };

      setBooks(prev => [newBook, ...prev]);
      addToast(
        "📖 Buku Perpustakaan Ditambahkan",
        `E-book "${bookTitle}" berhasil masuk rak digital perpustakaan madrasah!`,
        "success"
      );

      setBookTitle("");
      setBookAuthor("");
      setBookPages(45);
      setSelectedFile(null);
      setFakeFileName("");
    };

    if (fakeFileName || selectedFile) {
      simulateUpload(fakeFileName || selectedFile?.name || "buku.pdf", processSave);
    } else {
      processSave();
    }
  };

  // 6. ADD VIDEO
  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoTitle.trim() || !videoAuthor.trim()) {
      addToast("⚠️ Kesalahan Input", "Judul Video dan Pembuat wajib diisi.", "warning");
      return;
    }

    const finalVideo: VideoItem = {
      id: `vid-${Date.now()}`,
      title: videoTitle,
      category: videoCategory,
      videoId: videoYoutubeId || "dQw4w9WgXcQ", // rickroll as fallback
      duration: videoDuration,
      views: 0,
      author: videoAuthor
    };

    setVideos(prev => [finalVideo, ...prev]);
    addToast(
      "🎥 Video Pembelajaran Ditambahkan",
      `Video "${videoTitle}" berhasil disinkronisasi ke daftar putar siswa!`,
      "success"
    );

    setVideoTitle("");
    setVideoYoutubeId("");
    setVideoDuration("10 menit");
    setVideoAuthor("");
  };

  const currentRoleIsAllowed = currentUser.role === "guru" || currentUser.role === "admin" || currentUser.role === "kepala_sekolah";

  return (
    <div id="school-content-uploader-box" className="border border-slate-200 rounded-2xl bg-white shadow-sm overflow-hidden text-xs">
      {/* Header Panel */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-slate-50 hover:bg-slate-100 transition-colors px-4 py-3 flex justify-between items-center cursor-pointer border-b border-slate-150"
      >
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-extrabold flex items-center justify-center">
            <Upload className="w-4 h-4 animate-bounce" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
              <span>Menu Pengunggahan &amp; Penambahan Mata Pelajaran</span>
              <span className="bg-emerald-100 text-emerald-805 text-[9px] px-2 py-0.5 rounded-full font-bold">Akses Pendidik</span>
            </h3>
            <p className="text-[10.5px] text-slate-400">Integrasikan materi belajar, kuis asesmen, file digital, draf buku, dan modul video kreatif.</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {!currentRoleIsAllowed && (
            <span className="text-[9px] text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full font-bold border border-amber-200">
              Demo Mode Aktif
            </span>
          )}
          {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
      </div>

      {isOpen && (
        <div className="p-4 space-y-4 bg-white">
          {/* Tabs header inside local context */}
          <div className="flex gap-1.5 border-b border-slate-100 pb-2.5 overflow-x-auto">
            {type === "materi" && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveForm("upload_material")}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all text-[11px] ${
                    activeForm === "upload_material" ? "bg-emerald-600 text-white shadow" : "bg-slate-100 text-slate-600 hover:bg-slate-150"
                  }`}
                >
                  📥 Upload File Materi Belajar
                </button>
                <button
                  type="button"
                  onClick={() => setActiveForm("add_subject")}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all text-[11px] ${
                    activeForm === "add_subject" ? "bg-amber-600 text-white shadow" : "bg-slate-100 text-slate-600 hover:bg-slate-150"
                  }`}
                >
                  ➕ Tambah Mata Pelajaran Baru
                </button>
              </>
            )}

            {type === "tugas_kuis" && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveForm("add_assignment")}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all text-[11px] ${
                    activeForm === "add_assignment" ? "bg-emerald-600 text-white shadow" : "bg-slate-100 text-slate-600 hover:bg-slate-150"
                  }`}
                >
                  📝 Publikasikan Tugas (LKPD)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveForm("add_quiz")}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all text-[11px] ${
                    activeForm === "add_quiz" ? "bg-purple-600 text-white shadow" : "bg-slate-100 text-slate-600 hover:bg-slate-150"
                  }`}
                >
                  🎯 Buat Asesmen Kuis Interaktif
                </button>
              </>
            )}

            {type === "perpustakaan" && (
              <button
                type="button"
                onClick={() => setActiveForm("add_book")}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all text-[11px] ${
                  activeForm === "add_book" ? "bg-emerald-650 bg-slate-800 text-white shadow" : "bg-slate-100 text-slate-600 hover:bg-slate-150"
                }`}
              >
                📚 Tambah Buku / E-book Digital
              </button>
            )}

            {type === "video" && (
              <button
                type="button"
                onClick={() => setActiveForm("add_video")}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all text-[11px] ${
                  activeForm === "add_video" ? "bg-amber-500 text-white shadow relative" : "bg-slate-100 text-slate-600 hover:bg-slate-150"
                }`}
              >
                📹 Hubungkan Link Video Belajar Baru
              </button>
            )}
          </div>

          {/* Form Contexts */}
          
          {/* 1. FORM ADD SUBJECT (MATERI) */}
          {activeForm === "add_subject" && (
            <form onSubmit={handleAddSubject} className="space-y-3.5 bg-amber-50/50 p-3.5 rounded-xl border border-amber-200/55 animate-fadeIn">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <h4 className="font-bold text-amber-900">Form Pembuatan Mata Pelajaran Baru</h4>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Nama Pelajaran / Mapel</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Matematika, Bahasa Inggris, Seni Rupa..."
                    value={subjectName}
                    onChange={(e) => setSubjectName(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 focus:ring-1 focus:ring-amber-500 text-slate-800 font-semibold text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Tingkat Kelas</label>
                  <select
                    value={subjectGrade}
                    onChange={(e) => setSubjectGrade(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-850 font-semibold text-xs"
                  >
                    <option value="Kelas 1">Kelas 1 (Kurikulum Merdeka)</option>
                    <option value="Kelas 2">Kelas 2 (Kurikulum Merdeka)</option>
                    <option value="Kelas 3">Kelas 3 (Kurikulum Merdeka)</option>
                    <option value="Kelas 4">Kelas 4 (Kurikulum Merdeka)</option>
                    <option value="Kelas 5">Kelas 5 (Kurikulum Merdeka)</option>
                    <option value="Kelas 6">Kelas 6 (Kurikulum Merdeka)</option>
                    <option value="Semua Kelas">Semua Kelas Terpadu</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Ikon Representasi</label>
                  <div className="flex gap-2 bg-white p-2 rounded-lg border border-slate-200 flex-wrap">
                    {[
                      { name: "BookOpen", label: "Buku Terbuka" },
                      { name: "Award", label: "Piagam/Asesmen" },
                      { name: "Globe", label: "Navigasi/Umum" },
                      { name: "Sparkles", label: "Kreativitas" },
                      { name: "FileText", label: "Dokumentasi" }
                    ].map((iconObj) => (
                      <button
                        key={iconObj.name}
                        type="button"
                        onClick={() => setSubjectIcon(iconObj.name)}
                        className={`px-3 py-1 rounded text-[10px] font-bold border transition-colors ${
                          subjectIcon === iconObj.name 
                            ? "bg-amber-100 border-amber-400 text-amber-800" 
                            : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        {iconObj.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Warna Identitas Visual</label>
                  <div className="flex gap-2 mt-1">
                    {[
                      { class: "bg-emerald-600", label: "Emerald" },
                      { class: "bg-sky-600", label: "Sky Blue" },
                      { class: "bg-amber-500", label: "Amber/Gold" },
                      { class: "bg-rose-500", label: "Crimson" },
                      { class: "bg-indigo-600", label: "Indigo" }
                    ].map((col) => (
                      <button
                        key={col.class}
                        type="button"
                        onClick={() => setSubjectColor(col.class)}
                        className={`w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center ${col.class} ${
                          subjectColor === col.class ? "border-slate-800 scale-110 shadow-sm" : "border-transparent hover:scale-105"
                        }`}
                        title={col.label}
                      >
                        {subjectColor === col.class && <Check className="w-3.5 h-3.5 text-white" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-700 text-white font-extrabold rounded-lg px-4 py-2 transition-colors inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Amankan Mata Pelajaran Baru
                </button>
              </div>
            </form>
          )}

          {/* 2. FORM UPLOAD MATERIAL */}
          {activeForm === "upload_material" && (
            <form onSubmit={handleAddMaterial} className="space-y-3.5 bg-emerald-50/20 p-3.5 rounded-xl border border-emerald-100/60 animate-fadeIn">
              <div className="flex justify-between items-center pb-1.5 border-b border-dashed border-slate-200">
                <div className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  <h4 className="font-bold text-emerald-950">Form Pengunggahan File & Materi Kurikulum</h4>
                </div>
                {subjects.length === 0 && (
                  <span className="text-[10px] text-red-600 bg-red-50 p-1 rounded font-bold">Harap buat Mata Pelajaran baru dulu!</span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Mata Pelajaran Induk</label>
                  <select
                    value={targetSubjectId}
                    onChange={(e) => setTargetSubjectId(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-850 font-bold block"
                  >
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.grade})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Nama Bab / Urutan</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Bab 3: Ekosistem Penyerbukan"
                    value={chapterTitle}
                    onChange={(e) => setChapterTitle(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Format/Tipe Dokumen</label>
                  <select
                    value={materialType}
                    onChange={(e) => setMaterialType(e.target.value as any)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-850 font-semibold uppercase"
                  >
                    <option value="pdf">📄 PDF Dokumen</option>
                    <option value="ppt">📊 PPT Slides</option>
                    <option value="video">🎥 Video Mini-learning</option>
                    <option value="e-book">📙 Buku Digital</option>
                    <option value="link">🔗 Tautan Interaktif</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Judul Ringkas Materi</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Mengenal Bagian Putik dan Benang Sari"
                    value={materialTitle}
                    onChange={(e) => setMaterialTitle(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Durasi / Jumlah Hal (Opsional)</label>
                  <input
                    type="text"
                    placeholder="Contoh: 18 halaman, atau 12 menit"
                    value={materialDuration}
                    onChange={(e) => setMaterialDuration(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Ringkasan Deskripsi Belajar</label>
                <textarea
                  placeholder="Ceritakan gambaran singkat isi dokumen materi ajar agar menarik minat baca ananda..."
                  value={materialDesc}
                  rows={2}
                  onChange={(e) => setMaterialDesc(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold"
                />
              </div>

              {/* Usability Drag and Drop File Input Area */}
              <div>
                <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Upload File Utama (PDF, PPT, dll)</label>
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  className="hidden" 
                  accept=".pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.mp4"
                />
                
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={triggerFileSelect}
                  className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all ${
                    dragOver 
                      ? "border-emerald-500 bg-emerald-50 text-emerald-800" 
                      : fakeFileName 
                      ? "border-emerald-400 bg-emerald-50/30 text-emerald-900" 
                      : "border-slate-200 hover:border-emerald-350 bg-slate-50/60 text-slate-500"
                  }`}
                >
                  <div className="flex flex-col items-center justify-center gap-1.5">
                    <Upload className={`w-6 h-6 ${dragOver ? "text-emerald-600 animate-bounce" : "text-slate-400"}`} />
                    {fakeFileName ? (
                      <div>
                        <p className="font-extrabold text-xs text-emerald-700">✓ File Siap Diunggah: {fakeFileName}</p>
                        <p className="text-[10px] text-slate-400">Klik di sini atau jatuhkan file baru untuk merubah file pilihan.</p>
                      </div>
                    ) : (
                      <div>
                        <p className="font-bold text-slate-600 text-xs">Seret &amp; Jatuhkan file ajar ke sini atau <span className="text-emerald-600 underline">Cari File Lokal</span></p>
                        <p className="text-[10px] text-slate-400">Mendukung format PDF, PPT, Word, Video MP4, Gambar (Maks 20MB)</p>
                      </div>
                    )}
                  </div>
                </div>

                {uploadProgress !== null && (
                  <div className="mt-3.5 space-y-1.5 p-2 bg-emerald-50 border border-emerald-150 rounded-lg">
                    <div className="flex justify-between items-center text-[10.5px] font-bold text-emerald-800">
                      <span>Mengunggah berkas ke server AWS Cloud Madrasah...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={subjects.length === 0}
                  className={`font-extrabold rounded-lg px-4 py-2 transition-colors inline-flex items-center gap-1 ${
                    subjects.length === 0 
                      ? "bg-slate-300 text-slate-500 cursor-not-allowed" 
                      : "bg-emerald-600 hover:bg-emerald-700 text-white"
                  }`}
                >
                  <Check className="w-3.5 h-3.5" /> Publikasikan Materi secara Instan
                </button>
              </div>
            </form>
          )}

          {/* 3. FORM ADD ASSIGNMENT (TUGAS) */}
          {activeForm === "add_assignment" && (
            <form onSubmit={handleAddAssignment} className="space-y-3.5 bg-slate-50/50 p-3.5 rounded-xl border border-slate-200 animate-fadeIn">
              <div className="flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                <FileText className="w-4 h-4 text-emerald-600" />
                <h4 className="font-bold text-slate-800">Form Pembuatan Tugas Kelas (LKPD / Proyek Kreatif)</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Mata Pelajaran</label>
                  <select
                    value={assignmentSubject}
                    onChange={(e) => setAssignmentSubject(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-850 font-semibold"
                  >
                    {subjects.map(s => (
                      <option key={s.id} value={s.name}>{s.name} ({s.grade})</option>
                    ))}
                    {subjects.length === 0 && (
                      <>
                        <option value="IPAS">IPAS (Sains)</option>
                        <option value="Akidah Akhlak">Akidah Akhlak</option>
                        <option value="Fiqih">Fiqih</option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Sasaran Kelas</label>
                  <select
                    value={assignmentGrade}
                    onChange={(e) => setAssignmentGrade(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-850 font-semibold"
                  >
                    <option value="Kelas 6-A">Kelas 6-A</option>
                    <option value="Kelas 6-B">Kelas 6-B</option>
                    <option value="Kelas 5-A">Kelas 5-A</option>
                    <option value="Kelas 4">Kelas 4 Terpadu</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Batas Selesai (Due Date)</label>
                  <input
                    type="date"
                    required
                    value={assignmentDueDate}
                    onChange={(e) => setAssignmentDueDate(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-slate-800 font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Judul Tugas / Nama Proyek</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Membuat Bagan Ekosistem Rantai Makanan Sederhana"
                  value={assignmentTitle}
                  onChange={(e) => setAssignmentTitle(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Kriteria Penilaian / Rubrik (Pisahkan dengan koma)</label>
                <input
                  type="text"
                  placeholder="Kesesuaian Materi, Kerapian Tulisan, Ketepatan Struktur, Estetika Media"
                  value={assignmentRubrics}
                  onChange={(e) => setAssignmentRubrics(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold"
                />
                <p className="text-[9.5px] text-slate-400 mt-1">Rubrik ini otomatis terekam dan menjadi tolok ukur pemberian skor digital.</p>
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Skenario Lengkap Instruksi Tugas</label>
                <textarea
                  placeholder="Tuliskan petunjuk pengerjaan tugas secara rinci agar ananda dapat mengerjakan mandiri di rumah..."
                  value={assignmentDesc}
                  rows={3}
                  onChange={(e) => setAssignmentDesc(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold"
                />
              </div>

              {/* Upload Attachment */}
              <div>
                <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Lampiran Lembar LKPD / Format Penugasan (Opsional)</label>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={triggerFileSelect}
                  className={`border border-dashed rounded-lg p-4 text-center cursor-pointer transition-all ${
                    dragOver ? "border-emerald-500 bg-emerald-50" : fakeFileName ? "border-emerald-400 bg-emerald-50/10" : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <p className="font-bold text-slate-600 text-[10px]">
                    {fakeFileName ? `✓ Lampiran Siap: ${fakeFileName}` : "Seret & jatuhkan lembar instruksi di sini (Klik untuk mencari berkas)"}
                  </p>
                </div>
                {uploadProgress !== null && (
                  <div className="mt-2 space-y-1 p-2 bg-emerald-50 text-[10px] text-emerald-800 border rounded">
                    Menyimpan lampiran tugas... {uploadProgress}%
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-lg px-4 py-2 inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Sebarkan Tugas ke Portal Murid
                </button>
              </div>
            </form>
          )}

          {/* 4. FORM ADD QUIZ */}
          {activeForm === "add_quiz" && (
            <div className="space-y-4 bg-purple-50/25 p-3.5 rounded-xl border border-purple-200 animate-fadeIn">
              <div className="flex items-center gap-1.5 border-b border-purple-100 pb-1.5">
                <Award className="w-4 h-4 text-purple-600" />
                <h4 className="font-bold text-purple-950">Konstruktor Kuis Interaktif Baru</h4>
              </div>

              {/* Info Kuis dasar */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Mata Pelajaran</label>
                  <select
                    value={quizSubject}
                    onChange={(e) => setQuizSubject(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-850 font-semibold"
                  >
                    {subjects.map(s => (
                      <option key={s.id} value={s.name}>{s.name} ({s.grade})</option>
                    ))}
                    {subjects.length === 0 && (
                      <>
                        <option value="IPAS">IPAS (Sains)</option>
                        <option value="Akidah Akhlak">Akidah Akhlak</option>
                        <option value="Fiqih">Fiqih</option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Sasaran Siswa</label>
                  <input
                    type="text"
                    value={quizGrade}
                    onChange={(e) => setQuizGrade(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 font-extrabold uppercase mb-1">Durasi (Menit)</label>
                  <input
                    type="number"
                    value={quizDuration}
                    onChange={(e) => setQuizDuration(Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-slate-800 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 font-extrabold uppercase mb-1">Batas Ambil Kuis</label>
                  <input
                    type="date"
                    value={quizDueDate}
                    onChange={(e) => setQuizDueDate(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-slate-800 font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-purple-950 font-extrabold uppercase mb-1">Judul / Sesi Asesmen Kuis</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Kuis Harian Bab 1: Organ Tubuh Manusia kelas 6"
                  value={quizTitle}
                  onChange={(e) => setQuizTitle(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-bold text-xs shadow-inner"
                />
              </div>

              {/* State Soal yang Sudah Terdaftar */}
              <div className="border border-purple-100 rounded-xl bg-white p-3 space-y-2">
                <p className="text-[10px] text-slate-400 font-extrabold uppercase border-b pb-1">Daftar Pertanyaan Kuis ({quizQuestions.length})</p>
                {quizQuestions.length === 0 ? (
                  <p className="text-slate-450 italic p-4 text-center">Belum ada pertanyaan yang dibuat. Isi formulir pembuatan soal di bawah.</p>
                ) : (
                  <div className="space-y-2 max-h-[150px] overflow-y-auto">
                    {quizQuestions.map((q, id) => (
                      <div key={q.id} className="p-2 border-b border-slate-100 last:border-0 flex justify-between items-start gap-2 text-[11px]">
                        <div>
                          <strong className="text-slate-700">Soal {id + 1}: {q.question}</strong>
                          <div className="text-[10px] text-slate-400 mt-0.5">
                            Jenis: <span className="uppercase text-purple-700 font-bold">{q.type}</span> • Jawaban Benar: <span className="font-extrabold text-emerald-700">{q.correctAnswer}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setQuizQuestions(prev => prev.filter(item => item.id !== q.id))}
                          className="text-red-500 hover:text-red-700 p-0.5"
                          title="Hapus Soal"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Form Tambah Soal Satuan */}
              <div className="bg-white p-3.5 border border-purple-150 rounded-xl space-y-3.5">
                <span className="bg-purple-100 text-purple-800 text-[9px] px-2 py-0.5 rounded font-extrabold">Form Tambah Pertanyaan Satuan</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-slate-400 font-extrabold mb-0.5">Tipe Soal</label>
                    <select
                      value={newQuestionType}
                      onChange={(e) => {
                        const val = e.target.value as any;
                        setNewQuestionType(val);
                        if (val === "benar_salah") {
                          setNewQuestionCorrect("Benar");
                        } else {
                          setNewQuestionCorrect("");
                        }
                      }}
                      className="w-full border rounded p-1.5 text-xs text-slate-800"
                    >
                      <option value="pilihan_ganda">Pilihan Ganda (A, B, C, D)</option>
                      <option value="benar_salah">Benar atau Salah</option>
                      <option value="isian">Isian Singkat Mandiri</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-extrabold mb-0.5">Kunci Jawaban Tepat</label>
                    {newQuestionType === "benar_salah" ? (
                      <select
                        value={newQuestionCorrect}
                        onChange={(e) => setNewQuestionCorrect(e.target.value)}
                        className="w-full border rounded p-1.5 text-xs text-slate-800"
                      >
                        <option value="Benar">Benar</option>
                        <option value="Salah">Salah</option>
                      </select>
                    ) : (
                      <input
                        type="text"
                        required
                        placeholder="Masukkan teks jawaban yang benar"
                        value={newQuestionCorrect}
                        onChange={(e) => setNewQuestionCorrect(e.target.value)}
                        className="w-full border rounded p-1.5 text-xs text-slate-80 */ shadow-inner"
                      />
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 font-extrabold mb-0.5">Teks Pertanyaan Kuis</label>
                  <input
                    type="text"
                    placeholder="Contoh: Mengapa tanaman membutuhkan gas karbon dioksida di siang hari?"
                    value={newQuestionText}
                    onChange={(e) => setNewQuestionText(e.target.value)}
                    className="w-full border rounded p-1.5 text-xs text-slate-800 font-medium"
                  />
                </div>

                {newQuestionType === "pilihan_ganda" && (
                  <div className="space-y-1.5 bg-slate-50 p-2.5 rounded border border-slate-150">
                    <p className="text-[10px] text-slate-500 font-extrabold uppercase">Masukan Opsi Pilihan Ganda (A, B, C, D)</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {newQuestionOptions.map((opt, i) => (
                        <div key={i} className="flex items-center gap-1">
                          <span className="font-extrabold text-slate-500 bg-slate-200 px-2.5 py-1 rounded text-[10px]">{String.fromCharCode(65 + i)}</span>
                          <input
                            type="text"
                            placeholder={`Pilihan opsi ${String.fromCharCode(65 + i)}...`}
                            value={opt}
                            onChange={(e) => {
                              const updated = [...newQuestionOptions];
                              updated[i] = e.target.value;
                              setNewQuestionOptions(updated);
                            }}
                            className="w-full border rounded px-2 py-1 text-xs text-slate-800 shadow-sm"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[10px] text-slate-400 font-extrabold mb-0.5">Uraian Penjelasan / Solusi Kunci Jawaban</label>
                  <input
                    type="text"
                    placeholder="Contoh: Karbon dioksida diperlukan untuk fotosintesis menghasilkan glukosa dan oksigen."
                    value={newQuestionExplanation}
                    onChange={(e) => setNewQuestionExplanation(e.target.value)}
                    className="w-full border rounded p-1.5 text-xs text-slate-800 italic"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleAddQuestion}
                    className="bg-purple-650 bg-slate-850 hover:bg-slate-900 border text-slate-100 font-bold px-3.5 py-1.5 rounded-lg inline-flex items-center gap-1 text-[10px]"
                  >
                    <Plus className="w-3.5 h-3.5" /> Simpan Soal ke Daftar Draf
                  </button>
                </div>
              </div>

              {/* Submit kuis akhir */}
              <div className="pt-2 flex justify-between items-center border-t border-purple-100">
                <span className="text-[10.5px] italic text-slate-450">*Pastikan Anda telah memasukan seluruh pertanyaan sebelum memposting.</span>
                <button
                  type="button"
                  onClick={handleCreateQuiz}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-black rounded-lg px-5 py-2 inline-flex items-center gap-1"
                >
                  <Award className="w-4 h-4" /> Publikasikan Kuis Digital Sekarang
                </button>
              </div>
            </div>
          )}

          {/* 5. FORM ADD BOOK */}
          {activeForm === "add_book" && (
            <form onSubmit={handleAddBook} className="space-y-3.5 bg-slate-50/50 p-3.5 rounded-xl border border-slate-200 animate-fadeIn">
              <div className="flex items-center gap-1.5 border-b border-slate-150 pb-1.5">
                <Book className="w-4 h-4 text-emerald-600" />
                <h4 className="font-extrabold text-slate-800">Form Pengisian Buku Perpustakaan Baru</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Judul Buku / E-book</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Seri Akhlak Terpuji Anak Muslim"
                    value={bookTitle}
                    onChange={(e) => setBookTitle(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Pengarang / Penulis Utama</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Dr. Nurul Iman, M.Ag."
                    value={bookAuthor}
                    onChange={(e) => setBookAuthor(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Kategori Buku Rak Digital</label>
                  <select
                    value={bookCategory}
                    onChange={(e) => setBookCategory(e.target.value as any)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-850 font-bold block"
                  >
                    <option value="Buku Pelajaran">Buku Pelajaran Utama</option>
                    <option value="Modul Ajar">Modul Ajar Guru</option>
                    <option value="LKPD">Lembar Kerja Siswa (LKPD)</option>
                    <option value="E-book">E-book Literasi Agama &amp; Umum</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Jumlah Halaman</label>
                  <input
                    type="number"
                    value={bookPages}
                    onChange={(e) => setBookPages(Number(e.target.value))}
                    className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-slate-800 font-bold"
                  />
                </div>
              </div>

              {/* Drag & Drop File */}
              <div>
                <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Upload Berkas Full Buku / E-book PDF</label>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={triggerFileSelect}
                  className="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer bg-slate-50 text-slate-540 hover:border-slate-350 transition-colors"
                >
                  <p className="font-bold text-[10.5px]">
                    {fakeFileName ? `✓ Berkas Ebook: ${fakeFileName}` : "Letakkan draf PDF e-book ke sini (Klik untuk menelusuri)"}
                  </p>
                </div>
                {uploadProgress !== null && (
                  <div className="mt-2 text-[10px] text-emerald-800">Menyimpan berkas buku... {uploadProgress}%</div>
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-emerald-650 bg-slate-800 hover:bg-slate-900 border text-white font-extrabold rounded-lg px-4 py-2"
                >
                  <Check className="w-3.5 h-3.5" /> Daftarkan Buku ke Rak Literasi
                </button>
              </div>
            </form>
          )}

          {/* 6. FORM ADD VIDEO */}
          {activeForm === "add_video" && (
            <form onSubmit={handleAddVideo} className="space-y-3.5 bg-amber-50/20 p-3.5 rounded-xl border border-amber-200 animate-fadeIn">
              <div className="flex items-center gap-1.5 border-b border-amber-150 pb-1.5">
                <Video className="w-4 h-4 text-amber-500" />
                <h4 className="font-extrabold text-amber-900">Form Pengunggahan Link Video Center</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Judul Video Pembelajaran</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Seri Fiqih: Tata Cara Shalat Jamak & Qosor"
                    value={videoTitle}
                    onChange={(e) => setVideoTitle(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Kategori / Klasifikasi Pelajaran</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Fiqih, IPAS, atau Akidah"
                    value={videoCategory}
                    onChange={(e) => setVideoCategory(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">ID Video YouTube (Simulasi)</label>
                  <input
                    type="text"
                    placeholder="Contoh: dQw4w9WgXcQ (Atau kode acak)"
                    value={videoYoutubeId}
                    onChange={(e) => setVideoYoutubeId(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Durasi Video</label>
                  <input
                    type="text"
                    placeholder="Contoh: 8 menit 40 detik"
                    value={videoDuration}
                    onChange={(e) => setVideoDuration(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Nama Pembuat / Guru Pemateri</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Ibu Siti Aminah, S.Pd."
                    value={videoAuthor}
                    onChange={(e) => setVideoAuthor(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 font-semibold"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-600 text-white font-extrabold rounded-lg px-4 py-2"
                >
                  <Check className="w-3.5 h-3.5" /> Sinkronkan Video ke Daftar Putar
                </button>
              </div>
            </form>
          )}

        </div>
      )}
    </div>
  );
};
