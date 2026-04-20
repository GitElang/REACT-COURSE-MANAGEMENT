import { useState } from 'react';

export const QuizModal = ({ quiz, onClose, onComplete }) => {
  // 1. Debugging: Cek apakah quiz benar-benar diterima oleh komponen
  console.log("Quiz data diterima di modal:", quiz);

  // 2. Jika data kosong, beri feedback atau handle dengan aman
  if (!quiz || !Array.isArray(quiz) || quiz.length === 0) {
    console.error("Quiz tidak ditemukan atau kosong!");
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
        <div className="bg-[#0f1535] p-8 rounded-2xl text-white">
          <p>Data kuis tidak tersedia untuk modul ini.</p>
          <button onClick={onClose} className="mt-4 px-4 py-2 bg-red-500 rounded-lg">Tutup</button>
        </div>
      </div>
    );
  }

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (index) => {
    // Pastikan quiz[currentQuestion] ada sebelum mengecek jawaban
    if (quiz[currentQuestion] && index === quiz[currentQuestion].answer) {
      setScore(prev => prev + 1);
    }
    
    if (currentQuestion + 1 < quiz.length) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in">
      <div className="bg-[#0f1535] border border-white/10 p-8 rounded-[2rem] max-w-lg w-full shadow-2xl">
        {!showResult ? (
          <>
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-sm text-blue-400 font-bold uppercase tracking-widest">
                Soal {currentQuestion + 1} dari {quiz.length}
              </h4>
              <button onClick={onClose} className="text-neutral-500 hover:text-white">Tutup</button>
            </div>
            <h2 className="text-2xl font-bold mb-6 leading-tight">{quiz[currentQuestion].question}</h2>
            <div className="space-y-3">
              {quiz[currentQuestion].options.map((opt, i) => (
                <button 
                  key={i} 
                  onClick={() => handleAnswer(i)} 
                  className="w-full p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-blue-600 transition text-left hover:border-blue-400"
                >
                  {opt}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center animate-in zoom-in-95">
            <h2 className="text-3xl font-black mb-4">Quiz Selesai!</h2>
            <p className="text-xl mb-6 text-neutral-300">Skor akhir kamu: <span className="text-blue-400 font-bold">{score} / {quiz.length}</span></p>
            <button 
              onClick={onComplete} 
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl font-bold hover:brightness-110 transition"
            >
              Selesaikan Modul
            </button>
          </div>
        )}
      </div>
    </div>
  );
};