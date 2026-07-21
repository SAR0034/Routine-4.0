import type { Task } from '../types';

export const DEFAULT_TASKS: Task[] = [
  { id: 'dt_01', emoji: '🌅', title: 'Wake up between 5:00–5:30 AM', category: 'morning', type: 'time-target', description: 'Consistency in wake time regulates your circadian rhythm.', config: { targetWindowStart: '05:00', targetWindowEnd: '05:30', hardCutoff: '07:30', floorPercent: 1 } },
  { id: 'dt_02', emoji: '💧', title: 'Drink 500ml of water', category: 'morning', type: 'binary', description: 'Hydration after sleep reactivates metabolism and focus.' },
  { id: 'dt_03', emoji: '🦷', title: 'Brush teeth', category: 'morning', type: 'binary', description: 'Non-negotiable. 2 minutes. No excuses.' },
  { id: 'dt_04', emoji: '🚿', title: 'Shower and get fresh', category: 'morning', type: 'binary', description: 'Cold or contrast shower improves alertness significantly.' },
  { id: 'dt_05', emoji: '🏋️', title: 'Hit the gym', category: 'activity', type: 'binary', description: 'Did you train today? Check if yes. Log rest reason if no.', isGym: true },
  { id: 'dt_06', emoji: '📚', title: 'Study for at least 4 hours (SSC)', category: 'study', type: 'measurable', description: '4 focused hours beats 8 distracted ones.', config: { target: 4, unit: 'hrs', inverse: false }, hasTimer: true },
  { id: 'dt_07', emoji: '👟', title: 'Get at least 10,000 steps', category: 'morning', type: 'measurable', description: 'Steps throughout the day. Football counts.', config: { target: 10000, unit: 'steps', inverse: false } },
  { id: 'dt_08', emoji: '🌙', title: 'Wind down by 9:30 PM', category: 'wind', type: 'binary', description: 'Wind down signals your nervous system for sleep.' },
  { id: 'dt_09', emoji: '💤', title: 'Get at least 8 hours of sleep', category: 'sleep', type: 'measurable', description: 'Sleep is where muscle grows and memory consolidates.', config: { target: 8, unit: 'hrs', inverse: false } },
  { id: 'dt_10', emoji: '📵', title: 'No screens after 9:00 PM', category: 'wind', type: 'binary', description: 'Blue light post 9PM destroys sleep quality.' },
  { id: 'dt_11', emoji: '📱', title: 'Keep screen time under 2 hours', category: 'wind', type: 'measurable', description: '2 hours max. Check phone settings to track.', config: { target: 2, unit: 'hrs', inverse: true } }
];

export const DEFAULT_HABITS = ['No Screen/Phone in Bed First 30 Min', 'No Fast-food Consumption Today', 'No Unscheduled Video Bingeing', 'No Skipping Water Protocols'];
