// src/components/modules/AIChat.jsx
import { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";
console.log("API Key:", import.meta.env.VITE_GEMINI_API_KEY);
// Konfigurasi AI - Mengambil API Key dari .env
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

const starterPrompts = [
  { title: "🚀 Jelaskan Konsep", desc: "Jelaskan React State & Props seperti saya umur 5 tahun.", icon: "💡" },
  { title: "🔍 Debug Kode", desc: "Cek kode ini dan bantu saya temukan error-nya.", icon: "🐛" },
  { title: "📝 Buat Quiz", desc: "Buatkan 3 soal pilihan ganda tentang React Hooks.", icon: "🧠" },
  { title: "🛠️ Best Practices", desc: "Bagaimana cara membuat struktur folder React yang clean?", icon: "🏗️" },
];


export const AIChat = () => {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Halo dev! Saya SkillAI. Siap membantu mempercepat *learning journey*-mu hari ini. Mau mulai dari mana?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Auto-scroll ke pesan terbaru
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Fungsi untuk reset chat
  const clearChat = () => {
    setMessages([{ role: 'bot', text: 'Sesi baru dimulai! Ada yang bisa saya bantu, Dev?' }]);
  };

  // Fungsi pengiriman pesan ke Gemini
  const handleSend = async (text) => {
    const messageToSend = text || inputValue;
    if (!messageToSend.trim()) return;

    // 1. Tambahkan pesan user
    setMessages(prev => [...prev, { role: 'user', text: messageToSend }]);
    setInputValue('');
    setIsBotTyping(true);

    try {
      // 2. Inisialisasi Model dengan "Kepribadian" Mentor
      const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        systemInstruction: "Kamu adalah SkillAI, mentor ahli dalam UI/UX Design dan Frontend Development (khususnya React). Gaya bicaramu suportif, profesional, ringkas, dan fokus pada solusi. Jika pengguna bertanya soal koding, berikan penjelasan logis dan contoh kode yang efisien."
      });

      // 3. Panggil API Gemini
      const result = await model.generateContent(messageToSend);
      const response = await result.response;
      const aiText = response.text();

      // 4. Tambahkan jawaban AI
      setMessages(prev => [...prev, { role: 'bot', text: aiText }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "Waduh, sepertinya ada kendala koneksi ke server AI. Coba cek API Key kamu di file .env ya!" }]);
    } finally {
      setIsBotTyping(false);
    }
  };

  const handleStarterClick = (desc) => {
    handleSend(desc);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] animate-in fade-in duration-500">
      
      {/* --- Header --- */}
      <div className="mb-6 flex items-center justify-between p-4 bg-[#0f1535]/50 border border-white/5 rounded-2xl backdrop-blur-sm">
        <div>
          <p className="text-xs text-neutral-500 uppercase tracking-widest font-bold">Asisten Belajar</p>
          <h1 className="text-2xl font-extrabold text-white">SkillAI Mentor</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20 font-bold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Gemini Flash Ready
          </div>

          <button 
            onClick={clearChat}
            title="Hapus Chat"
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-neutral-400 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/30 transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* --- UI Roomchat --- */}
      <div className="flex-1 flex flex-col bg-[#0f1535]/80 border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl backdrop-blur-xl relative">
        
        <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {messages.length === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-10 pb-10">
              {starterPrompts.map((prompt, index) => (
                <button 
                  key={index}
                  onClick={() => handleStarterClick(prompt.desc)}
                  className="group p-6 bg-white/5 border border-white/5 rounded-3xl text-left transition-all duration-300 hover:bg-white/10 hover:border-blue-500/30 hover:-translate-y-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <div className="text-3xl mb-4">{prompt.icon}</div>
                  <h4 className="font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">{prompt.title}</h4>
                  <p className="text-sm text-neutral-400">{prompt.desc}</p>
                </button>
              ))}
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'bot' ? 'justify-start' : 'justify-end'}`}>
              <div className={`p-5 rounded-3xl max-w-[75%] shadow-md transition-all ${
                m.role === 'bot' 
                  ? 'bg-white/5 border border-white/5 text-neutral-100 rounded-bl-lg' 
                  : 'bg-blue-600 text-white rounded-br-lg shadow-blue-500/20'
              }`}>
                <p className="text-sm leading-relaxed">{m.text}</p>
              </div>
            </div>
          ))}

          {isBotTyping && (
            <div className="flex justify-start">
              <div className="p-5 rounded-3xl bg-white/5 border border-white/5 rounded-bl-lg flex gap-1.5 items-center">
                <div className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce delay-150"></div>
                <div className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce delay-300"></div>
              </div>
            </div>
          )}
          
          <div ref={chatEndRef} />
        </div>
        
        {/* Input Area */}
        <div className="p-6 border-t border-white/5 bg-[#0a0f29]/80 backdrop-blur-md">
          <div className="relative flex items-center">
            <input 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              className="w-full bg-white/5 p-5 pr-20 rounded-2xl border border-white/10 focus:outline-none focus:border-blue-500 text-white placeholder:text-neutral-600 transition-all shadow-inner"
              placeholder="Tanya konsep, best practices, atau minta review kode..."
            />
            <button 
              onClick={() => handleSend()}
              disabled={!inputValue.trim()}
              className="absolute right-3 p-3 rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-blue-600"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
