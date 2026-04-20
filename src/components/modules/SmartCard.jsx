// src/components/modules/SmartCard.jsx
import { useNavigate } from 'react-router-dom';
import rocketImage from '../../assets/rocket_3d.webp'; 

export const SmartCard = ({ modules }) => {
  const navigate = useNavigate();
  
  const nextModule = modules.find(m => m.status === 'in-progress') || 
                     modules.find(m => m.status === 'locked');

  if (!nextModule) return null;

  return (
    <div className="relative group p-[1px] rounded-3xl mb-8 transition-all duration-500 hover:scale-[1.01] hover:shadow-2xl hover:shadow-blue-500/20">
      {/* Border Gradient Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-500 to-blue-400 opacity-50 group-hover:opacity-100 transition-opacity rounded-3xl animate-gradient-xy"></div>
      
      {/* Main Container */}
      <div className="relative bg-[#020515]/95 backdrop-blur-2xl p-9 rounded-3xl flex justify-between items-center border border-white/10 overflow-hidden">
        
        {/* Content */}
        <div className="relative z-10 flex-1 pr-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
            <p className="text-blue-300 text-[10px] font-black tracking-[0.2em] uppercase">Next Priority Mission</p>
          </div>
          
          <h2 className="text-4xl font-extrabold mb-3 text-white tracking-tight bg-clip-text">
            {nextModule.title}
          </h2>
          
          <p className="text-neutral-400 mb-8 max-w-lg leading-relaxed font-light">
            {nextModule.desc}
          </p>
          
          <button 
            onClick={() => navigate(`/module/${nextModule.id}`)}
            className="group/btn relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-300 border border-blue-500/50 rounded-xl bg-blue-600/20 hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-600/50"
          >
            <span className="mr-2">Resume Learning</span>
            <svg className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </button>
        </div>
        
        {/* Rocket Visual (Pop-out effect dengan Gambar) */}
        <div className="relative z-0 hidden md:flex w-1/3 h-full items-center justify-center">
          <div className="absolute w-40 h-40 bg-blue-500/20 rounded-full blur-[60px]"></div>
          <img 
            src={rocketImage} 
            alt="Rocket Mission" 
            className="w-full max-w-[280px] transform rotate-[-5deg] animate-float mr-[-40px] drop-shadow-2xl" 
          />
        </div>
      </div>
    </div>
  );
};