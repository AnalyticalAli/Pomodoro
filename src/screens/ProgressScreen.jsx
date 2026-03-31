import { useAppContext } from '../context/AppContext';
import './ProgressScreen.css';

export default function ProgressScreen() {
  const { stats } = useAppContext();

  const today = new Date().toISOString().split('T')[0];
  const todayMinutes = (() => {
    const sessions = stats.activity[today] || 0;
    return sessions * 25; // approximate
  })();
  const todaySessions = stats.activity[today] || 0;

  // Build last 7 days
  const last7Days = [];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    last7Days.push({
      label: dayNames[d.getDay()],
      count: stats.activity[key] || 0,
      isToday: i === 0
    });
  }

  const maxCount = Math.max(...last7Days.map(d => d.count), 1);

  const hours = Math.floor(todayMinutes / 60);
  const mins = todayMinutes % 60;

  // Milestones
  const milestones = [10, 25, 50, 100, 250, 500];
  const nextMilestone = milestones.find(m => m > stats.pomodorosCompleted) || '∞';

  return (
    <div className="progress-screen">
      <h1 className="pixel-font progress-title">PROGRESS</h1>

      <hr className="dot-divider" />

      {/* Stats Cards */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-value dot-font">{hours}h {mins}m</div>
          <div className="stat-label text-secondary">TODAY</div>
        </div>
        <div className="stat-card">
          <div className="stat-value dot-font">{todaySessions}</div>
          <div className="stat-label text-secondary">SESSIONS</div>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card wide">
          <div className="stat-value dot-font text-accent">{stats.pomodorosCompleted}</div>
          <div className="stat-label text-secondary">TOTAL POMODOROS</div>
        </div>
      </div>

      {/* Weekly Chart */}
      <div className="weekly-chart">
        <div className="chart-title text-secondary">WEEKLY ACTIVITY</div>
        <div className="chart-bars">
          {last7Days.map((day, i) => (
            <div key={i} className={`chart-col ${day.isToday ? 'today' : ''}`}>
              <div className="chart-bar-wrapper">
                <div
                  className="chart-bar"
                  style={{ height: `${(day.count / maxCount) * 100}%` }}
                />
              </div>
              <div className="chart-dots">
                {Array.from({ length: day.count }).map((_, j) => (
                  <span key={j} className="chart-dot">●</span>
                ))}
                {day.count === 0 && <span className="chart-dot empty">○</span>}
              </div>
              <div className="chart-label">{day.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Milestone */}
      <div className="milestone-card">
        <div className="milestone-label text-secondary">NEXT MILESTONE</div>
        <div className="milestone-value dot-font">
          <span className="text-accent">{stats.pomodorosCompleted}</span>
          <span className="text-secondary"> / {nextMilestone}</span>
        </div>
        <div className="milestone-bar">
          <div
            className="milestone-fill"
            style={{ width: `${Math.min((stats.pomodorosCompleted / nextMilestone) * 100, 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
