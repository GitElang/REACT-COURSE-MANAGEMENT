// src/components/auth/AuthPage.jsx (atau di dalam App.jsx jika kamu menyatukannya)
import { useState } from 'react';

const AuthPage = ({ onAuth }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAuth(formData); 
  };

  return (
    // 1. Full Page Container dengan Gradasi Halus & Background Pattern (Opsional)
    <div className="flex justify-center items-center h-screen bg-[#020515] text-white p-6 relative overflow-hidden">
      
      {/* 2. Efek Cahaya Halus di Background (Blur Effect) */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500 rounded-full blur-[160px] opacity-20"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500 rounded-full blur-[160px] opacity-20"></div>

      {/* 3. Card Login dengan Efek Glassmorphism (Kaca) */}
      <form 
        onSubmit={handleSubmit} 
        className="w-full max-w-sm p-10 bg-[#0f1535]/60 backdrop-blur-xl rounded-[2rem] border border-white/5 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] animate-in fade-in slide-in-from-bottom-5 duration-700 relative z-10"
      >
        <div className="text-center mb-8">
          {/* Teks Sambutan Lebih Ramah */}
          <h2 className="text-3xl font-extrabold mb-2 tracking-tight">
            {isRegister ? 'Begin Your Journey' : 'React Course Hub'}
          </h2>
          <p className="text-neutral-400 text-sm">
            {isRegister ? 'Set up your learning profile.' : 'Sign in to access your dashboard.'}
          </p>
        </div>

        <div className="space-y-4 mb-8">
          {/* 4. Input Field Lebih Elegan dengan Hover/Focus Transition */}
          <input 
            type="text" 
            placeholder="Username atau Email" 
            className="w-full bg-white/5 p-4 rounded-xl border border-white/5 focus:border-blue-500 focus:bg-white/10 outline-none transition-all placeholder:text-neutral-600 text-sm"
            onChange={(e) => setFormData({...formData, username: e.target.value})}
          />
          <input 
            type="password" 
            placeholder="Password Anda" 
            className="w-full bg-white/5 p-4 rounded-xl border border-white/5 focus:border-blue-500 focus:bg-white/10 outline-none transition-all placeholder:text-neutral-600 text-sm"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
        </div>

        {/* 5. Tombol dengan Efek Gradient & Glow (Hanya saat Hover) */}
        <button className="w-full bg-gradient-to-br from-blue-500 to-blue-700 p-4 rounded-2xl font-bold mb-5 hover:shadow-lg hover:shadow-blue-500/30 transition-all hover:-translate-y-0.5 active:scale-95">
          {isRegister ? 'Create Your Account' : 'Unlock Dashboard'}
        </button>

        {/* Link Registrasi Lebih Lembut */}
        <p 
          className="text-xs text-neutral-500 text-center cursor-pointer hover:text-white transition" 
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister ? 'Already registered? ' : 'First time here? '}
          <span className="text-blue-400 font-semibold">{isRegister ? 'Log in' : 'Create an account'}</span>
        </p>
      </form>
    </div>
  );
};

export default AuthPage;