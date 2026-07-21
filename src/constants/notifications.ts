export const NOTIFICATIONS = [
  { id: 'wakeUp', label: 'Wake Up Alert', time: '05:00', body: '🌅 Wake up window open. Start strong.', tag: 'soafa-wake' },
  { id: 'workout', label: 'Workout Reminder', time: '05:40', body: '🏋️ Time to hit the gym.', tag: 'soafa-workout' },
  { id: 'workoutNudge', label: 'Missed Gym Nudge', time: '08:00', body: '🏋️ Gym not logged yet. Don’t skip.', tag: 'soafa-workout-nudge', condition: 'gym_not_checked' },
  { id: 'studyNudge', label: 'Study Hours Nudge', time: '18:00', body: '📚 Study hours low. Get the hours in.', tag: 'soafa-study-nudge', condition: 'study_under_2hrs' },
  { id: 'screensOff', label: 'Screens Off', time: '21:00', body: '📵 Screens off. Wind down.', tag: 'soafa-screens' },
  { id: 'planTomorrow', label: 'Plan Tomorrow', time: '21:15', body: '📋 Plan tomorrow. 5 minutes.', tag: 'soafa-plan' },
  { id: 'lightsOut', label: 'Lights Out', time: '22:00', body: '💤 Lights out. Sleep is non-negotiable.', tag: 'soafa-sleep' }
] as const;

export const DEFAULT_NOTIFS = { wakeUp: true, workout: true, workoutNudge: true, studyNudge: true, screensOff: true, planTomorrow: true, lightsOut: true };
