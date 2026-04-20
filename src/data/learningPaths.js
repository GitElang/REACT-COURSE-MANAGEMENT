// src/data/learningPaths.js

// Definisi 5 Kategori Utama
const CATEGORIES = ["Basic", "Logic", "Optimization", "Architecture", "Quality"];

// Resource Library untuk mendukung Knowledge Hub
const RESOURCE_MAP = {
  Basic: [
    { title: "React Fundamentals Guide", url: "https://react.dev/learn" },
    { title: "React Cheat Sheet", url: "#" }
  ],
  Logic: [
    { title: "JavaScript Algorithms", url: "https://javascript.info/" },
    { title: "Logic Patterns PDF", url: "#" }
  ],
  Optimization: [
    { title: "Performance Patterns", url: "https://react.dev/reference/react/memo" },
    { title: "Optimization Guide", url: "https://react.dev/learn/render-and-commit" }
  ],
  Architecture: [
    { title: "React Architecture Patterns", url: "https://www.patterns.dev/" },
    { title: "Clean Code Guide", url: "https://github.com/ryanmcdermott/clean-code-javascript" }
  ],
  Quality: [
    { title: "Testing React Apps", url: "https://testing-library.com/" },
    { title: "Jest Documentation", url: "https://jestjs.io/" }
  ]
};

// Data Quiz yang akan digunakan
const MODULE_QUIZ = [
  {
    id: 1,
    question: "Apa fungsi utama dari React.memo?",
    options: [
      "Mempercepat proses rendering awal komponen.",
      "Menghindari re-render yang tidak perlu dengan membandingkan props.",
      "Mengelola state global agar bisa diakses semua komponen.",
      "Menghapus event listener secara otomatis saat komponen unmount."
    ],
    answer: 1
  },
  {
    id: 2,
    question: "Kapan waktu yang paling tepat untuk menggunakan Hook useEffect?",
    options: [
      "Hanya saat ingin mendeklarasikan variabel state baru.",
      "Untuk menangani efek samping seperti pengambilan data atau manipulasi DOM manual.",
      "Untuk membuat fungsi bantuan (helper functions) di luar komponen.",
      "Untuk mengganti seluruh struktur HTML secara langsung tanpa re-render."
    ],
    answer: 1
  },
  {
    id: 3,
    question: "Dalam arsitektur React, apa yang dimaksud dengan 'Lifting State Up'?",
    options: [
      "Memindahkan state ke komponen induk agar bisa dibagikan ke beberapa komponen anak.",
      "Menghapus state agar komponen menjadi stateless.",
      "Menyimpan semua data aplikasi di dalam file CSS.",
      "Mengunggah data state ke server database secara otomatis."
    ],
    answer: 0
  },
  {
    id: 4,
    question: "Manakah pernyataan yang benar mengenai penggunaan 'key' dalam render list di React?",
    options: [
      "Key membantu React mengidentifikasi elemen mana yang berubah, ditambah, atau dihapus.",
      "Key digunakan untuk memberikan gaya (styling) unik pada elemen list.",
      "Menggunakan index array sebagai key adalah praktik terbaik di semua situasi.",
      "Key hanya wajib digunakan jika list memiliki lebih dari 100 item."
    ],
    answer: 0
  },
  {
    id: 5,
    question: "Apa kegunaan utama dari Hook useCallback?",
    options: [
      "Untuk menyimpan nilai hasil perhitungan yang berat.",
      "Untuk mengembalikan versi memoisasi dari sebuah fungsi callback.",
      "Untuk melakukan navigasi antar halaman.",
      "Untuk mengubah properti props secara langsung."
    ],
    answer: 1
  }
];

// Fungsi generator untuk memastikan konsistensi data
const generateModules = () => {
  let idCounter = 1;
  const modules = [];

  CATEGORIES.forEach((cat) => {
    for (let i = 1; i <= 10; i++) {
      modules.push({
        id: idCounter,
        title: `${cat} Topic ${i}`,
        duration: "15 min",
        category: cat,
        difficulty: i <= 3 ? "Beginner" : i <= 7 ? "Intermediate" : "Expert",
        status: idCounter === 1 ? "in-progress" : "locked",
        desc: `Mendalami konsep ${cat} tingkat lanjut pada topik ke-${i} untuk memperkuat skill React Anda.`,
        tasks: [
          { id: idCounter * 100 + 1, text: "Teori & Dokumentasi", completed: false },
          { id: idCounter * 100 + 2, text: "Implementasi Kode", completed: false }
        ],
        quiz: MODULE_QUIZ, // Menggunakan array quiz yang sudah didefinisikan
        reflection: "",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", 
        articles: RESOURCE_MAP[cat] || [
          { title: "General Documentation", url: "https://react.dev" }
        ]
      });
      idCounter++;
    }
  });
  return modules;
};

export const reactPath = generateModules();