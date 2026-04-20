import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

export const MasteryRadar = ({ modules }) => {
  // Pastikan modules ada, jika tidak, gunakan array kosong
  const dataModules = modules || [];
  
  const categories = ['Basic', 'Logic', 'Optimization', 'Architecture', 'Quality'];

  const data = categories.map(cat => {
    const catModules = dataModules.filter(m => m.category === cat);
    const completed = catModules.filter(m => m.status === 'completed' || m.status === 'quizCompleted').length;
    const percentage = catModules.length > 0 ? Math.round((completed / catModules.length) * 100) : 0;
    
    return { subject: cat, A: percentage, fullMark: 100 };
  });

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
        <PolarGrid stroke="#334155" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
        <Radar
          name="Mastery"
          dataKey="A"
          stroke="#3b82f6"
          fill="#3b82f6"
          fillOpacity={0.6}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
};