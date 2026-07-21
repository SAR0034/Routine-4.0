import { useEffect, useState } from 'react';
import type { AppConfig, CustomTask, DailyState } from './types';
import { addDays, dateKey, fmtShort, fromKey, isoWeekKey, startOfWeek, weekDates } from './utils/dateUtils';
import { getDailyProgress, heatColor, taskProgress } from './utils/progress';

const empty = (): DailyState => ({ completed_tasks: [], avoided_habits: [], gym_checked: false, rest_reason: null, celebrated: false, task_values: {} });
const loadDay = (key: string) => { try { return JSON.parse(localStorage.getItem(`soafa-routine-v2_state_${key}`) || '') as DailyState; } catch { return empty(); } };
const Bar = ({ value }: { value: number }) => <div className="mini-progress"><i className={value >= 100 ? 'peak' : value >= 80 ? 'strong' : value >= 50 ? 'mid' : value ? 'low' : 'bad'} style={{ width: `${value}%` }} /></div>;
const HeaderButton = ({ children, onClick, disabled, label }: { children: React.ReactNode; onClick: () => void; disabled?: boolean; label: string }) => <button className="header-button" aria-label={label} disabled={disabled} onClick={onClick}>{children}</button>;

export default function ReviewTab({ config, setConfig, customs, today, onJumpDay }: { config: AppConfig; setConfig: (fn: (c: AppConfig) => AppConfig) => void; customs: CustomTask[]; today: string; onJumpDay: (day: string) => void }) {
  const [weekStart, setWeekStart] = useState(startOfWeek(today));
  const [editExam, setEditExam] = useState(false);
  const dates = weekDates(weekStart);
  const currentStart = startOfWeek(today);
  const data = dates.map(key => { const state = loadDay(key); return { key, state, progress: getDailyProgress(config.tasks, customs.filter(x => x.createdDate === key), state) }; });
  const average = Math.round(data.reduce((sum, x) => sum + x.progress, 0) / 7);
  const targetDays = data.filter(x => x.progress >= 80).length;
  const best = data.reduce((a, b) => a.progress >= b.progress ? a : b);
  const worst = data.reduce((a, b) => a.progress <= b.progress ? a : b);
  const exam = fromKey(config.exam_date);
  const daysToExam = Math.max(0, Math.ceil((exam.getTime() - fromKey(today).getTime()) / 86400000));
  const prepStart = new Date(2026, 6, 19);
  const elapsed = Math.max(0, Math.min(100, ((fromKey(today).getTime() - prepStart.getTime()) / Math.max(1, exam.getTime() - prepStart.getTime())) * 100));
  const misses = config.tasks.map(task => ({ task, missed: data.filter(x => taskProgress(task, x.state) < 80).length })).filter(x => x.missed >= 4).sort((a, b) => b.missed - a.missed).slice(0, 3);
  const noteKey = `soafa_weekly_note_${isoWeekKey(weekStart)}`;
  const [note, setNote] = useState(() => localStorage.getItem(noteKey) || '');
  useEffect(() => setNote(localStorage.getItem(`soafa_weekly_note_${isoWeekKey(weekStart)}`) || ''), [weekStart]);
  const insight = average > 90 ? '// ELITE WEEK. MAINTAIN THIS.' : average > 80 ? '// SOLID WEEK. PUSH CONSISTENCY.' : average > 60 ? '// BELOW TARGET. IDENTIFY THE GAPS.' : average > 40 ? '// STRUGGLING. RESET AND REFOCUS.' : '// CRITICAL. SOMETHING MUST CHANGE.';
  return <section className="tab review-tab">
    <article className="spotlight card exam-card"><small>// MISSION COUNTDOWN</small><strong className="brand-gradient">{daysToExam}</strong><b>DAYS TO SSC EXAMINATION</b><div className="exam-target">TARGET: {exam.toLocaleDateString('en', { month: 'long', year: 'numeric' }).toUpperCase()} <button onClick={() => setEditExam(v => !v)}>✎</button></div>{editExam && <input type="date" value={config.exam_date} onChange={e => setConfig(c => ({ ...c, exam_date: e.target.value }))} />}<Bar value={elapsed} /></article>
    <div className="week-nav"><HeaderButton label="Previous week" onClick={() => setWeekStart(addDays(weekStart, -7))}>←</HeaderButton><b>WEEK {isoWeekKey(weekStart).slice(-2)} · {fmtShort(weekStart).toUpperCase()}–{fmtShort(addDays(weekStart, 6)).toUpperCase()}</b><HeaderButton label="Next week" disabled={weekStart >= currentStart} onClick={() => setWeekStart(addDays(weekStart, 7))}>→</HeaderButton></div>
    <article className="card summary"><h2>WEEK AT A GLANCE</h2><div><Stat label="AVG DAILY %" value={`${average}%`} /><Stat label="DAYS ≥ 80%" value={String(targetDays)} /><Stat label="BEST DAY" value={fmtShort(best.key).split(',')[0]} /><Stat label="WORST DAY" value={fmtShort(worst.key).split(',')[0]} muted /></div></article>
    <div className="breakdown">{data.map(item => <button className="card" key={item.key} onClick={() => onJumpDay(item.key)}><span><b>{fromKey(item.key).toLocaleDateString('en', { weekday: 'short' }).toUpperCase()}</b><small>{fromKey(item.key).toLocaleDateString('en', { day: '2-digit', month: 'short' })}</small></span><div><Bar value={item.progress} /></div><strong style={{ color: heatColor(item.progress) }}>{item.progress}%<small>{item.state.completed_tasks.length}/{config.tasks.length + customs.filter(x => x.createdDate === item.key).length}</small></strong></button>)}</div>
    <article className="card weak"><h2>// WEAK POINTS THIS WEEK</h2>{misses.length ? misses.map(({ task, missed }) => <div key={task.id}><span>{task.emoji} {task.title}</span><b>MISSED {missed}/7</b><Bar value={(missed / 7) * 100} /></div>) : <em>// ALL PROTOCOLS MAINTAINED</em>}</article>
    <article className="card weekly-note"><h2>// WEEKLY LOG</h2><textarea value={note} onChange={e => setNote(e.target.value)} onBlur={() => localStorage.setItem(noteKey, note)} placeholder="How did this week go? What needs to change?"/><p className={average <= 40 ? 'red-insight' : ''}>{insight}</p></article>
  </section>;
}
function Stat({ label, value, muted }: { label: string; value: string; muted?: boolean }) { return <span className={muted ? 'muted' : ''}><b>{value}</b><small>{label}</small></span>; }
