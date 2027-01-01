import { activities, statistics } from "./mock.json";

// La réponse enregistrée dans Postman couvre la semaine du 1 au 7 janvier.
export const weekStart = "2025-01-01";

export function addDays(date, days) {
  const day = new Date(date);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}

export function formatDate(date, options) {
  return new Date(date).toLocaleDateString("fr-FR", { ...options, timeZone: "UTC" });
}

export function formatNumber(value) {
  return Number(value).toLocaleString("fr-FR", { maximumFractionDigits: 1 });
}

export const totalDistance = formatNumber(statistics.totalDistance);
export const weekEnd = addDays(weekStart, 6);
const sessions = activities.filter(({ date }) => date >= weekStart && date <= weekEnd);

export const week = {
  sessions: sessions.length,
  runningDays: new Set(sessions.map(session => session.date)).size,
  duration: sessions.reduce((sum, session) => sum + session.duration, 0),
  distance: sessions.reduce((sum, session) => sum + session.distance, 0),
  calories: sessions.reduce((sum, session) => sum + session.caloriesBurned, 0),
};
