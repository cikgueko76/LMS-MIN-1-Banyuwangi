import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini client on server with correct User-Agent for AI Studio telemetry
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // Use gemini-3.5-flash as the fast, standard model
  const MODEL_NAME = "gemini-3.5-flash";

  // --- AI API Endpoints ---

  // 1. AI Tutor Q&A Chat for Students
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      // Build context
      const systemInstruction = 
        "Anda adalah AI Tutor Madrasah untuk MIN 1 Banyuwangi. Jawablah sesuai tingkat pemahaman " +
        "siswa Madrasah Ibtidaiyah (SD/MI) kelas 1-6 dengan bahasa Indonesia yang ramah, " +
        "sangat memotivasi, dan mudah dipahami. Berikan contoh yang dekat dengan dunia mereka, " +
        "dan sisipkan nilai-nilai akhlak mulia atau petuah bijak secara alami jika relevan. " +
        "Gunakan format Markdown yang terbaca rapi (bullet points, bold text).";

      const chat = ai.chats.create({
        model: MODEL_NAME,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      // Send the current message. (In @google/genai chats keep tracking if needed,
      // but to keep it simple and robust, we can just feed previous exchange or use the native chat send)
      const response = await chat.sendMessage({ message });
      res.json({ text: response.text });
    } catch (error: any) {
      console.error("AI Chat Error:", error);
      res.status(500).json({ error: error.message || "Gagal menghubungi AI Tutor" });
    }
  });

  // 2. AI Quiz Generator for Teachers (Returns structured JSON)
  app.post("/api/ai/generate-quiz", async (req, res) => {
    try {
      const { topic, grade, type, count } = req.body;
      const topicStr = topic || "Penyerbukan Tumbuhan";
      const gradeStr = grade || "6";
      const qType = type || "Pilihan Ganda";
      const qCount = parseInt(count) || 5;

      const prompt = `Buatkan soal latihan untuk jenjang SD/MI Kelas ${gradeStr} dengan tema/topik "${topicStr}".
Jenis soal: ${qType}.
Jumlah soal: ${qCount} butir.
Pastikan materi sesuai dengan kurikulum sekolah dasar dan bernada mendidik.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: "Anda adalah pembuat soal kuis profesional untuk Madrasah Ibtidaiyah. Desain soal bervariasi dari mudah sampai menantang (HOTS).",
          responseMimeType: "application/json",
          responseSchema: {
            type: "ARRAY" as any,
            items: {
              type: "OBJECT" as any,
              properties: {
                question: { type: "STRING" as any },
                options: {
                  type: "ARRAY" as any,
                  items: { type: "STRING" as any },
                  description: "4 pilihan jawaban untuk Pilihan Ganda (misal ['A. ...', 'B. ...']). Kosongkan atau abaikan jika jenis kuis adalah Isian, Uraian, atau Benar/Salah."
                },
                answer: { type: "STRING" as any, description: "Kunci jawaban yang tepat. Untuk Benar/Salah, isinya 'Benar' atau 'Salah'." },
                explanation: { type: "STRING" as any, description: "Penertiban ringkas mengapa jawaban tersebut benar." }
              },
              required: ["question", "answer"]
            }
          }
        }
      });

      const text = response.text || "[]";
      res.json(JSON.parse(text));
    } catch (error: any) {
      console.error("AI Quiz Generator Error:", error);
      res.status(500).json({ error: error.message || "Gagal membuat kuis otomatis" });
    }
  });

  // 3. AI Modul Generator
  app.post("/api/ai/generate-modul", async (req, res) => {
    try {
      const { topic, grade, subject } = req.body;
      const t = topic || "Energi Alternatif";
      const g = grade || "4";
      const s = subject || "IPAS";

      const prompt = `Buatkan draf Modul Ajar Kurikulum Merdeka untuk SD/MI Kelas ${g}, Mata Pelajaran: ${s}, Topik/Bab: "${t}".
Hasilkan dokumen terstruktur dengan skema JSON yang berisi komponen utama:
- Informasi Umum (Kompetensi Awal, Profil Pelajar Pancasila & Rahmatan Lil Alamin)
- Komponen Inti (Tujuan Pembelajaran, Pemahaman Bermakna, Pertanyaan Pemantik)
- Kegiatan Pembelajaran (Pendahuluan, Inti, Penutup)
- Asesmen (Formatif & Sumatif) serta Refleksi.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: "Anda adalah ahli pengembang kurikulum pendidikan dasar bercorak Islam (Kemenag & Kurikulum Merdeka).",
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT" as any,
            properties: {
              title: { type: "STRING" as any },
              kompetensiAwal: { type: "STRING" as any },
              profilPancasila: { type: "STRING" as any, description: "Profil Pelajar Pancasila dan Rahmatan Lil Alamin" },
              tujuanPembelajaran: { type: "STRING" as any },
              pemahamanBermakna: { type: "STRING" as any },
              pertanyaanPemantik: { type: "STRING" as any },
              kegiatanPendahuluan: { type: "STRING" as any },
              kegiatanInti: { type: "STRING" as any },
              kegiatanPenutup: { type: "STRING" as any },
              asesmenDetail: { type: "STRING" as any },
              refleksiGuruDanSiswa: { type: "STRING" as any }
            },
            required: ["title", "tujuanPembelajaran", "pemahamanBermakna", "kegiatanInti"]
          }
        }
      });

      const text = response.text || "{}";
      res.json(JSON.parse(text));
    } catch (error: any) {
      console.error("AI Modul Generator Error:", error);
      res.status(500).json({ error: error.message || "Gagal membuat modul ajar" });
    }
  });

  // 4. AI LKPD Generator (Lembar Kerja Peserta Didik)
  app.post("/api/ai/generate-lkpd", async (req, res) => {
    try {
      const { topic, grade, subject } = req.body;
      const t = topic || "Siklus Air";
      const g = grade || "5";
      const s = subject || "IPAS";

      const prompt = `Buatkan LKPD (Lembar Kerja Peserta Didik) yang interaktif dan menarik untuk siswa kelas ${g} mata pelajaran ${s} tentang "${t}".
Hasilkan skema JSON terstruktur sebagai berikut:
- Nama LKPD, Tujuan Belajar, Alat/Bahan, Langkah Kegiatan Eksperimen/Diskusi yang asyik, dan Pertanyaan Analisis Berpikir Kritis.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: "Anda adalah pengembang LKPD Tematik yang sangat kreatif untuk pendidikan dasar (SD/MI).",
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT" as any,
            properties: {
              title: { type: "STRING" as any },
              tujuan: { type: "STRING" as any },
              alatBahan: { type: "STRING" as any },
              langkahLangkah: { type: "ARRAY" as any, items: { type: "STRING" as any }, description: "Urutan aktivitas siswa" },
              pertanyaanReflektif: { type: "ARRAY" as any, items: { type: "STRING" as any }, description: "Pertanyaan analisis atau diskusi kelompok" },
              kriteriaKeberhasilan: { type: "STRING" as any }
            },
            required: ["title", "tujuan", "langkahLangkah", "pertanyaanReflektif"]
          }
        }
      });

      const text = response.text || "{}";
      res.json(JSON.parse(text));
    } catch (error: any) {
      console.error("AI LKPD Generator Error:", error);
      res.status(500).json({ error: error.message || "Gagal membuat LKPD" });
    }
  });

  // 5. AI Analisis CP-TP-ATP (Kurikulum Merdeka)
  app.post("/api/ai/analyze-atp", async (req, res) => {
    try {
      const { cpText, tpText } = req.body;
      if (!cpText) {
        return res.status(400).json({ error: "Capaian Pembelajaran (CP) wajib diisi" });
      }

      const prompt = `Lakukan analisis pemetaan kurikulum Capaian Pembelajaran (CP) dan rancangan Tujuan Pembelajaran (TP) berikut:
CP: "${cpText}"
TP: "${tpText || 'Otodidak - analisis dari CP secara mandiri'}"

Hasilkan ulasan analisis terstruktur dalam bentuk JSON:
1. Keselarasan (Apakah TP sudah meng-cover seluruh kompetensi/materi utama CP?)
2. Urutan Logis Alur Tujuan Pembelajaran (ATP) yang ideal.
3. Rekomendasi Media Pembelajaran dan Alokasi Waktu.
4. Contoh Instrumen Penilaian (Asesmen) yang sesuai.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: "Anda adalah fasilitator Kurikulum Merdeka Kemendikbud & Kemenag untuk Madrasah Ibtidaiyah.",
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT" as any,
            properties: {
              keselarasan: { type: "STRING" as any, description: "Review keselarasan TP terhadap CP" },
              saranATP: { type: "ARRAY" as any, items: { type: "STRING" as any }, description: "Langkah alur tujuan pembelajaran (ATP)" },
              rekomendasiMediaWaktu: { type: "STRING" as any },
              rekomendasiAsesmen: { type: "STRING" as any }
            },
            required: ["keselarasan", "saranATP", "rekomendasiAsesmen"]
          }
        }
      });

      const text = response.text || "{}";
      res.json(JSON.parse(text));
    } catch (error: any) {
      console.error("AI Analysis CP-TP-ATP Error:", error);
      res.status(500).json({ error: error.message || "Gagal menganalisis kurikulum" });
    }
  });

  // 6. Mock API for Waktu Sholat Banyuwangi
  app.get("/api/sholat", (req, res) => {
    res.json({
      location: "Banyuwangi, Jawa Timur",
      timezone: "WIB (UTC+7)",
      coordinates: "-8.2144, 114.3695",
      schedule: {
        Subuh: "04:15",
        Dzuhur: "11:32",
        Ashar: "14:51",
        Maghrib: "17:24",
        Isya: "18:38"
      },
      additional: {
        Imsak: "04:05",
        Terbit: "05:32",
        Dhuha: "06:00"
      },
      motivation: [
        "Sholat tepat waktu adalah amalan yang paling dicintai Allah SWT.",
        "Ayo bersegera mengambil wudhu jika adzan telah berkumandang!",
        "Sholat khusyuk membentuk pribadi siswa madrasah yang disiplin dan jujur.",
        "Jagalah shalatmu, maka Allah SWT akan menjaga setiap urusan hidupmu.",
        "Sholat berjamaah memiliki keutamaan 27 derajat lebih tinggi dibanding sholat sendirian."
      ]
    });
  });

  // --- Vite & Production static serving setup ---

  if (process.env.NODE_ENV !== "production") {
    // Mount Vite middleware in development
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
