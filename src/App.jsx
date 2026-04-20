// src/App.jsx
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { MasteryRadar } from './components/ui/RadarChart';
import { ModuleDetail } from './components/modules/ModuleDetail';
import { MyPaths } from './components/modules/MyPaths';
import { SmartCard } from './components/modules/SmartCard';
import { ResourcePage } from './components/modules/ResourcePage'; 
import { reactPath } from './data/learningPaths';
import { updateStreak } from './utils/streakManager';
import { Heatmap } from './components/ui/Heatmap';
import { AIChat } from './components/modules/AIChat'; 

// --- Komponen AuthPage (VERSI PREMIUM) ---
const AuthPage = ({ onAuth }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAuth(formData); 
  };

  return (
    <div className="flex justify-center items-center h-screen bg-[#020515] text-white p-6 relative overflow-hidden">
      {/* Efek Glow Background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500 rounded-full blur-[160px] opacity-20"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500 rounded-full blur-[160px] opacity-20"></div>

      {/* Card Login Glassmorphism */}
      <form 
        onSubmit={handleSubmit} 
        className="w-full max-w-sm p-10 bg-[#0f1535]/60 backdrop-blur-xl rounded-[2rem] border border-white/5 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] relative z-10"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold mb-2 tracking-tight">React Course HUB</h2>
          <p className="text-neutral-400 text-sm">Sign in to access your dashboard.</p>
        </div>

        <div className="space-y-4 mb-8">
          <input 
            type="text" placeholder="Username" 
            className="w-full bg-white/5 p-4 rounded-xl border border-white/5 focus:border-blue-500 focus:bg-white/10 outline-none transition-all placeholder:text-neutral-600 text-sm"
            onChange={(e) => setFormData({...formData, username: e.target.value})}
          />
          <input 
            type="password" placeholder="Password" 
            className="w-full bg-white/5 p-4 rounded-xl border border-white/5 focus:border-blue-500 focus:bg-white/10 outline-none transition-all placeholder:text-neutral-600 text-sm"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
        </div>

        <button className="w-full bg-gradient-to-br from-blue-500 to-blue-700 p-4 rounded-2xl font-bold mb-5 hover:shadow-lg hover:shadow-blue-500/30 transition-all active:scale-95">
          Unlock Dashboard
        </button>

        <p className="text-xs text-neutral-500 text-center">
           Hint: admin / 123
        </p>
      </form>
    </div>
  );
};

// --- Helper Data & Components ---
const STORAGE_KEY = 'skillMapperData';
const DATES_KEY = 'skillMapperCompletedDates';
const isValidData = (data) => Array.isArray(data) && data.length > 0 && data[0].hasOwnProperty('articles');

const StatsOverview = ({ modules }) => {
  const total = modules.length;
  const completed = modules.filter(m => m.status === 'completed' || m.status === 'quizCompleted').length;
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      <div className="p-6 bg-[#0f1535]/80 backdrop-blur-md border border-white/5 rounded-3xl">
        <p className="text-neutral-400 text-sm">Total Modul</p>
        <h3 className="text-3xl font-bold">{total}</h3>
      </div>
      <div className="p-6 bg-[#0f1535]/80 backdrop-blur-md border border-white/5 rounded-3xl">
        <p className="text-neutral-400 text-sm">Selesai</p>
        <h3 className="text-3xl font-bold text-green-400">{completed}</h3>
      </div>
      <div className="p-6 bg-[#0f1535]/80 backdrop-blur-md border border-white/5 rounded-3xl">
        <p className="text-neutral-400 text-sm">Progres Keseluruhan</p>
        <h3 className="text-3xl font-bold text-blue-400">{total > 0 ? Math.round((completed / total) * 100) : 0}%</h3>
      </div>
    </div>
  );
};

const AppContent = ({ modules, setModules, completedDates, searchQuery, setSearchQuery, streak, onLogout }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getPageInfo = () => {
    switch (location.pathname) {
      case '/': return { parent: 'Pages / Dashboard', title: 'Command Center' };
      case '/my-paths': return { parent: 'Pages / Mastery', title: 'Learning Paths' };
      case '/resource-page': return { parent: 'Pages / Knowledge', title: 'Resource Library' };
      case '/ai-mentor': return { parent: 'Pages / AI Mentor', title: 'AI Chat Mentor' };
      default: return { parent: 'Pages / App', title: 'Main Dashboard' };
    }
  };
  const { parent, title } = getPageInfo();

  return (
    <div className="flex min-h-screen bg-[#020515] text-white font-sans">
      <aside className={`${isMobileMenuOpen ? 'block' : 'hidden'} lg:block fixed inset-0 z-50 lg:static w-64 border-r border-white/10 bg-[#020515] lg:bg-white/5 backdrop-blur-xl p-6 flex flex-col justify-between`}>
        <div>
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-xl font-bold tracking-widest text-blue-500">RC HUB</h2>
            <button className="lg:hidden text-2xl" onClick={() => setIsMobileMenuOpen(false)}>×</button>
          </div>
          <nav className="space-y-4" onClick={() => setIsMobileMenuOpen(false)}>
            <NavLink to="/" className={({ isActive }) => `p-3 rounded-xl block transition-all ${isActive ? 'bg-blue-600 shadow-lg shadow-blue-500/20' : 'text-neutral-400 hover:text-white'}`}>Dashboard</NavLink>
            <NavLink to="/my-paths" className={({ isActive }) => `p-3 rounded-xl block transition-all ${isActive ? 'bg-blue-600 shadow-lg shadow-blue-500/20' : 'text-neutral-400 hover:text-white'}`}>My Paths</NavLink>
            <NavLink to="/resource-page" className={({ isActive }) => `p-3 rounded-xl block transition-all ${isActive ? 'bg-blue-600 shadow-lg shadow-blue-500/20' : 'text-neutral-400 hover:text-white'}`}>Resources</NavLink>
            <NavLink to="/ai-mentor" className={({ isActive }) => `p-3 rounded-xl block transition-all ${isActive ? 'bg-blue-600 shadow-lg shadow-purple-500/20' : 'text-neutral-400 hover:text-white'}`}>AI Mentor</NavLink>
          </nav>
        </div>
        <button onClick={onLogout} className="text-neutral-500 hover:text-red-400 text-sm p-3 transition">Logout</button>
      </aside>

      <main className="flex-1 overflow-y-auto p-6 md:p-10 bg-[url('https://raw.githubusercontent.com/creativetimofficial/public-assets/master/vision-ui-dashboard-pro/bg-profile.png')] bg-cover">
        <header className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 bg-white/10 rounded-lg" onClick={() => setIsMobileMenuOpen(true)}>☰</button>
            <div>
              <p className="text-sm text-neutral-400">{parent}</p>
              <h1 className="text-2xl font-bold">{title}</h1>
            </div>
          </div>
          {location.pathname === '/my-paths' && (
            <input type="text" placeholder="Search modules..." className="bg-white/10 p-2 rounded-full border border-white/20 px-4 text-sm text-white focus:outline-none focus:border-blue-500 w-32 md:w-64" onChange={(e) => setSearchQuery(e.target.value)}/>
          )}
        </header>

        <Routes>
          <Route path="/" element={
            <div className="animate-in fade-in duration-500">
              <SmartCard modules={modules} />
              <StatsOverview modules={modules} />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#0f1535]/80 p-8 rounded-3xl border border-white/5 shadow-lg flex flex-col justify-center">
                  <h3 className="text-lg font-bold mb-1">Daily Momentum</h3>
                  <div className="bg-white/5 p-6 rounded-2xl text-center border border-white/5">
                    <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-orange-400 to-red-600 mb-1">{streak}</div>
                    <div className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Days Streak 🔥</div>
                  </div>
                </div>
                <Heatmap completedDates={completedDates} />
                <div className="md:col-span-1 bg-[#0f1535]/80 p-8 rounded-3xl border border-white/5 shadow-lg flex flex-col">
                  <div className="w-full flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold">Skill Mastery</h3>
                    <span className="text-xs text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">Real-time Data</span>
                  </div>
                  <div className="w-full h-[250px] flex items-center justify-center">
                    <MasteryRadar modules={modules} />
                  </div>
                </div>
              </div>
            </div>
          } />
          <Route path="/my-paths" element={<MyPaths modules={modules} />} />
          <Route path="/module/:id" element={<ModuleDetail modules={modules} setModules={setModules} />} />
          <Route path="/resource-page" element={<ResourcePage modules={modules} />} />
          <Route path="/ai-mentor" element={<AIChat />} />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('isLoggedIn') === 'true');
  const [modules, setModules] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : reactPath;
    } catch { return reactPath; }
  });
  const [completedDates, setCompletedDates] = useState(() => {
    try {
      const saved = localStorage.getItem(DATES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(modules));
    localStorage.setItem(DATES_KEY, JSON.stringify(completedDates));
    setStreak(updateStreak());
  }, [modules, completedDates]);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const isModuleCompletedToday = modules.some(m => (m.status === 'completed' || m.status === 'quizCompleted'));
    if (isModuleCompletedToday && !completedDates.includes(today)) {
        setCompletedDates(prev => [...prev, today]);
    }
  }, [modules]);

  const handleAuth = (credentials) => {
    if (credentials.username === 'admin' && credentials.password === '123') {
      localStorage.setItem('isLoggedIn', 'true');
      setIsLoggedIn(true);
    } else {
      alert("Coba: admin / 123");
    }
  };

  return (
    <BrowserRouter>
      {isLoggedIn ? (
        <AppContent 
          modules={modules} setModules={setModules} completedDates={completedDates}
          searchQuery={searchQuery} setSearchQuery={setSearchQuery} 
          streak={streak} onLogout={() => { localStorage.removeItem('isLoggedIn'); setIsLoggedIn(false); }}
        />
      ) : (
        <AuthPage onAuth={handleAuth} />
      )}
    </BrowserRouter>
  );
}

export default App;