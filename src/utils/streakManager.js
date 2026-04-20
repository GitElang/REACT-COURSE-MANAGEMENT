// src/utils/streakManager.js
export const updateStreak = () => {
  const lastLogin = localStorage.getItem('lastLoginDate');
  const today = new Date().toISOString().split('T')[0];
  let streak = parseInt(localStorage.getItem('streak') || '0');

  if (lastLogin !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (lastLogin === yesterdayStr) {
      streak += 1;
    } else if (lastLogin !== today) {
      streak = 1; // Reset jika absen
    }
    localStorage.setItem('streak', streak.toString());
    localStorage.setItem('lastLoginDate', today);
  }
  return streak;
};