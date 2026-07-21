export type Category = 'morning' | 'study' | 'food' | 'activity' | 'wind' | 'sleep';
export type TaskType = 'binary' | 'measurable' | 'time-target';

export interface Task {
  id: string;
  emoji: string;
  title: string;
  category: Category;
  type: TaskType;
  description: string;
  isGym?: boolean;
  hasTimer?: boolean;
  config?: { target?: number; unit?: string; inverse?: boolean; targetWindowStart?: string; targetWindowEnd?: string; hardCutoff?: string; floorPercent?: number };
}

export interface CustomTask { id: string; title: string; emoji: string; createdDate: string; deadline: string | null; deadlineDate: string; }
export interface DailyState { completed_tasks: string[]; avoided_habits: string[]; gym_checked: boolean; rest_reason: string | null; celebrated: boolean; task_values: Record<string, number | string>; }
export interface AppConfig { tasks: Task[]; bad_habits: string[]; exam_date: string; }
export type NotifConfig = Record<'wakeUp' | 'workout' | 'workoutNudge' | 'studyNudge' | 'screensOff' | 'planTomorrow' | 'lightsOut', boolean>;
export interface GistConfig { token: string; gistId: string; lastSync: string | null; }
