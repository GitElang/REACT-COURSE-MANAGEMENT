// src/components/ui/DonutChart.jsx
export const DonutChart = ({ percentage, color = "#3b82f6" }) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  // Menghitung offset untuk mengisi lingkaran sesuai persentase
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative w-24 h-24 flex items-center justify-center">
      <svg className="w-full h-full -rotate-90">
        {/* Lingkaran Background (Abu-abu) */}
        <circle 
          cx="48" cy="48" r={radius} 
          fill="none" stroke="#1e293b" 
          strokeWidth="8" 
        />
        {/* Lingkaran Progress (Warna Dinamis) */}
        <circle 
          cx="48" cy="48" r={radius} 
          fill="none" stroke={color} 
          strokeWidth="8"
          strokeDasharray={circumference} 
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round" 
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      {/* Teks Persentase di Tengah */}
      <div className="absolute font-bold text-lg text-white">
        {percentage}%
      </div>
    </div>
  );
};