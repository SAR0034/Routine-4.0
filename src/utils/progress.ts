import type { CustomTask, DailyState, Task } from '../types';

export function getWakeUpProgress(wakeTime?: string | number) {
  if (!wakeTime || typeof wakeTime !== 'string' || wakeTime === '--:--') return 0;
  const [h, m] = wakeTime.split(':').map(Number); const actual = h * 60 + m;
  if (actual < 240) return 50; if (actual < 270) return Math.round(50 + ((actual - 240) / 30) * 50); if (actual <= 330) return 100; if (actual < 450) return Math.round(100 - ((actual - 330) / 120) * 99); return 1;
}
export function measurableProgress(task: Task, value?: string | number) {
  const n = Number(value) || 0; const c = task.config; if (!c?.target) return 0;
  return Math.round((c.inverse ? Math.max((c.target - n) / c.target, 0) : Math.min(n / c.target, 1)) * 100);
}
export function taskProgress(task: Task, state: DailyState) {
  if (task.type === 'binary') return state.completed_tasks.includes(task.id) ? 100 : 0;
  if (task.type === 'time-target') return getWakeUpProgress(state.task_values[task.id]);
  return measurableProgress(task, state.task_values[task.id]);
}
export function getDailyProgress(tasks: Task[], customs: CustomTask[], state: DailyState) {
  const total = [...tasks.map(t => taskProgress(t, state)), ...customs.map(c => state.completed_tasks.includes(c.id) ? 100 : 0)];
  return total.length ? Math.round(total.reduce((a, v) => a + v, 0) / total.length) : 0;
}
export const heatColor = (pct: number) => pct === 0 ? '#0d0f12' : pct <= 20 ? '#1a1d21' : pct <= 40 ? '#2e3540' : pct <= 60 ? '#3d4a5c' : pct < 80 ? '#6b7a8d' : pct < 100 ? '#8a95a3' : '#c0c8d4';
