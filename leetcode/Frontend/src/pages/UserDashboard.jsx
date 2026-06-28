import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { useSelector } from 'react-redux';
import { ArrowLeft } from 'lucide-react';
import axiosClient from '../utils/axiosClient';
import './UserDashboard.css';

function UserDashboard() {
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [heatmapData, setHeatmapData] = useState([]);
  const [solvedProblems, setSolvedProblems] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, heatmapRes, solvedRes] = await Promise.all([
        axiosClient.get('/dashboard/stats'),
        axiosClient.get('/dashboard/heatmap'),
        axiosClient.get('/dashboard/solved-problems')
      ]);

      setStats(statsRes.data.data);
      setHeatmapData(heatmapRes.data.data);
      setSolvedProblems(solvedRes.data.data);
    } catch (err) {
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Animated counter
  const AnimatedCounter = ({ value, duration = 1000 }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let startTime;
      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount(Math.floor(progress * value));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }, [value, duration]);

    return <span>{count.toLocaleString()}</span>;
  };

  // Contribution Heatmap Component
  const ContributionHeatmap = ({ data }) => {
    const today = new Date();
    const oneYearAgo = new Date(today);
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    // Create a map of date -> count
    const dateMap = {};
    data.forEach(d => {
      dateMap[d.date] = d.count;
    });

    // Generate all weeks for the year
    const weeks = [];
    let currentDate = new Date(oneYearAgo);
    currentDate.setDate(currentDate.getDate() - currentDate.getDay()); // Start from Sunday

    while (currentDate <= today) {
      const week = [];
      for (let i = 0; i < 7; i++) {
        const dateStr = currentDate.toISOString().split('T')[0];
        week.push({
          date: dateStr,
          count: dateMap[dateStr] || 0,
          isInRange: currentDate >= oneYearAgo && currentDate <= today
        });
        currentDate.setDate(currentDate.getDate() + 1);
      }
      weeks.push(week);
    }

    const getColor = (count) => {
      if (count === 0) return 'var(--heatmap-0)';
      if (count <= 2) return 'var(--heatmap-1)';
      if (count <= 4) return 'var(--heatmap-2)';
      if (count <= 6) return 'var(--heatmap-3)';
      return 'var(--heatmap-4)';
    };

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Group weeks by month for month-wise display with gaps
    const monthGroups = [];
    let currentGroup = { month: -1, year: -1, weeks: [] };
    
    weeks.forEach((week) => {
      // Use the middle of the week (Wednesday) to determine the month
      const midWeekDate = new Date(week[3]?.date || week[0].date);
      const monthNum = midWeekDate.getMonth();
      const yearNum = midWeekDate.getFullYear();
      
      if (monthNum !== currentGroup.month || yearNum !== currentGroup.year) {
        if (currentGroup.weeks.length > 0) {
          monthGroups.push({ ...currentGroup });
        }
        currentGroup = { month: monthNum, year: yearNum, weeks: [week] };
      } else {
        currentGroup.weeks.push(week);
      }
    });
    if (currentGroup.weeks.length > 0) {
      monthGroups.push({ ...currentGroup });
    }

    const totalContributions = data.reduce((sum, d) => sum + d.count, 0);

    return (
      <div className="heatmap-container">
        <div className="heatmap-header">
          <h3>📊 Contribution Activity</h3>
          <span className="total-contributions">{totalContributions} submissions in the last year</span>
        </div>
        
        <div className="heatmap-wrapper">
          <div className="heatmap-scroll">
            {/* Day labels column */}
            <div className="heatmap-day-labels">
              <div className="heatmap-month-label-spacer"></div>
              {[1, 3, 5].map(i => (
                <span key={i} className="heatmap-day-label" style={{ gridRow: i + 1 }}>{days[i]}</span>
              ))}
            </div>
            
            {/* Month groups with gaps */}
            <div className="heatmap-months-grid">
              {monthGroups.map((group, groupIndex) => (
                <div key={groupIndex} className="heatmap-month-group">
                  <div className="heatmap-month-name">{months[group.month]}</div>
                  <div className="heatmap-month-weeks">
                    {group.weeks.map((week, weekIndex) => (
                      <div key={weekIndex} className="heatmap-week">
                        {week.map((day, dayIndex) => (
                          <div
                            key={dayIndex}
                            className={`heatmap-cell ${!day.isInRange ? 'out-of-range' : ''}`}
                            style={{ backgroundColor: day.isInRange ? getColor(day.count) : 'transparent' }}
                            title={day.isInRange ? `${day.date}: ${day.count} submissions` : ''}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="heatmap-legend">
            <span>Less</span>
            <div className="legend-cells">
              <div style={{ backgroundColor: 'var(--heatmap-0)' }} />
              <div style={{ backgroundColor: 'var(--heatmap-1)' }} />
              <div style={{ backgroundColor: 'var(--heatmap-2)' }} />
              <div style={{ backgroundColor: 'var(--heatmap-3)' }} />
              <div style={{ backgroundColor: 'var(--heatmap-4)' }} />
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
    );
  };

  // Donut Chart Component
  const DonutChart = ({ data, colors, size = 120 }) => {
    const entries = Object.entries(data).filter(([_, value]) => value > 0);
    const total = entries.reduce((a, [_, b]) => a + b, 0);
    
    if (total === 0) return <div className="empty-chart">No data</div>;

    const radius = size / 2 - 10;
    const cx = size / 2;
    const cy = size / 2;

    let startAngle = -90;
    const segments = entries.map(([key, value], index) => {
      const percent = (value / total) * 100;
      const angle = (percent / 100) * 360;
      const endAngle = startAngle + angle;

      const startRad = (startAngle * Math.PI) / 180;
      const endRad = (endAngle * Math.PI) / 180;

      const x1 = cx + radius * Math.cos(startRad);
      const y1 = cy + radius * Math.sin(startRad);
      const x2 = cx + radius * Math.cos(endRad);
      const y2 = cy + radius * Math.sin(endRad);

      const largeArc = percent > 50 ? 1 : 0;
      startAngle = endAngle;

      return (
        <path
          key={key}
          d={`M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`}
          fill={colors[index % colors.length]}
          className="donut-segment"
        />
      );
    });

    return (
      <svg width={size} height={size} className="donut-chart">
        {segments}
        <circle cx={cx} cy={cy} r={size / 4} fill="var(--bg-secondary)" />
        <text x={cx} y={cy} textAnchor="middle" dy=".3em" className="donut-total">
          {total}
        </text>
      </svg>
    );
  };

  // Time ago helper
  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return new Date(date).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="user-dashboard-page">
        <div className="dashboard-loading">
          <div className="loading-spinner" />
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const difficultyColors = ['#22c55e', '#f59e0b', '#ef4444'];
  const languageColors = ['#3b82f6', '#f59e0b', '#22c55e', '#8b5cf6', '#ec4899'];

  return (
    <div className="user-dashboard-page">
      <header className="dashboard-header">
        <div className="header-content">
          <Link to="/" className="back-btn">
            <ArrowLeft size={18} /> Back Home
          </Link>
          <div className="header-center">
            <span className="header-icon">📊</span>
            <h1>My Dashboard</h1>
          </div>
        </div>
      </header>

      <div className="dashboard-container">

        {/* Profile Card */}
        <div className="profile-card">
          <div className="profile-avatar">
            <span>{user?.firstName?.[0]?.toUpperCase() || 'U'}</span>
          </div>
          <div className="profile-info">
            <h2>{user?.firstName} {user?.lastName}</h2>
            <p className="profile-email">{user?.email}</p>
            <div className="profile-badges">
              {stats?.currentStreak > 0 && (
                <span className="streak-badge">🔥 {stats.currentStreak} Day Streak</span>
              )}
              <span className="level-badge">⭐ {stats?.totalSolved >= 50 ? 'Expert' : stats?.totalSolved >= 20 ? 'Intermediate' : 'Beginner'}</span>
            </div>
          </div>
          <div className="profile-quick-stats">
            <div className="quick-stat">
              <span className="quick-value"><AnimatedCounter value={stats?.totalSolved || 0} /></span>
              <span className="quick-label">Solved</span>
            </div>
            <div className="quick-stat">
              <span className="quick-value">{stats?.acceptanceRate || 0}%</span>
              <span className="quick-label">Acceptance</span>
            </div>
            <div className="quick-stat">
              <span className="quick-value"><AnimatedCounter value={stats?.longestStreak || 0} /></span>
              <span className="quick-label">Best Streak</span>
            </div>
          </div>
        </div>

        {/* Contribution Heatmap */}
        <ContributionHeatmap data={heatmapData} />

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card solved">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <div className="stat-value"><AnimatedCounter value={stats?.totalSolved || 0} /></div>
              <div className="stat-label">Problems Solved</div>
              <div className="stat-sub">out of {stats?.totalProblems || 0}</div>
            </div>
          </div>

          <div className="stat-card streak">
            <div className="stat-icon">🔥</div>
            <div className="stat-content">
              <div className="stat-value"><AnimatedCounter value={stats?.currentStreak || 0} /></div>
              <div className="stat-label">Current Streak</div>
              <div className="stat-sub">days coding</div>
            </div>
          </div>

          <div className="stat-card spaced-rep">
            <div className="stat-icon">🧠</div>
            <div className="stat-content">
              <div className="stat-value">Review</div>
              <div className="stat-label">Spaced Repetition</div>
              <div className="stat-sub">
                <Link to="/review" style={{ color: '#f59e0b', textDecoration: 'none', fontWeight: 600 }}>Go to Queue →</Link>
              </div>
            </div>
          </div>

          <div className="stat-card submissions">
            <div className="stat-icon">📝</div>
            <div className="stat-content">
              <div className="stat-value"><AnimatedCounter value={stats?.totalSubmissions || 0} /></div>
              <div className="stat-label">Total Submissions</div>
              <div className="stat-sub">keep going!</div>
            </div>
          </div>

          <div className="stat-card acceptance">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-value">{stats?.acceptanceRate || 0}%</div>
              <div className="stat-label">Acceptance Rate</div>
              <div className="stat-sub">success rate</div>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="charts-row">
          {/* Problem Distribution */}
          <div className="chart-card">
            <h3 className="chart-title">Problem Distribution</h3>
            <p className="chart-subtitle">By difficulty level</p>
            <div className="chart-content">
              <DonutChart 
                data={stats?.difficultyCount || {easy: 0, medium: 0, hard: 0}} 
                colors={difficultyColors} 
              />
              <div className="chart-legend">
                <div className="legend-item">
                  <span className="legend-dot easy"></span>
                  <span>Easy: {stats?.difficultyCount?.easy || 0}</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot medium"></span>
                  <span>Medium: {stats?.difficultyCount?.medium || 0}</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot hard"></span>
                  <span>Hard: {stats?.difficultyCount?.hard || 0}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Languages Used */}
          <div className="chart-card">
            <h3 className="chart-title">Languages Used</h3>
            <p className="chart-subtitle">Submission languages</p>
            <div className="chart-content">
              <DonutChart 
                data={stats?.languageCount || {}} 
                colors={languageColors} 
              />
              <div className="chart-legend">
                {Object.entries(stats?.languageCount || {}).slice(0, 3).map(([lang, count], i) => (
                  <div key={lang} className="legend-item">
                    <span className="legend-dot" style={{ backgroundColor: languageColors[i] }}></span>
                    <span>{lang}: {count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tags Mastery */}
          <div className="chart-card wide">
            <h3 className="chart-title">Skills Mastery</h3>
            <p className="chart-subtitle">Problems solved by tag</p>
            <div className="skills-bars">
              {Object.entries(stats?.tagCount || {}).slice(0, 6).map(([tag, count]) => (
                <div key={tag} className="skill-bar">
                  <div className="skill-info">
                    <span className="skill-name">{tag}</span>
                    <span className="skill-count">{count}</span>
                  </div>
                  <div className="skill-progress">
                    <div 
                      className="skill-fill" 
                      style={{ width: `${Math.min((count / (stats?.totalSolved || 1)) * 100 * 2, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Solved Problems */}
        <div className="submissions-card">
          <h3 className="card-title">🎯 Problems Solved</h3>
          <div className="submissions-list">
            {solvedProblems.length === 0 ? (
              <div className="empty-state">No problems solved yet. Start solving!</div>
            ) : (
              solvedProblems.map((problem) => (
                <div key={problem.id} className="submission-item solved">
                  <div className="submission-status">
                    ✅
                  </div>
                  <div className="submission-info">
                    <span className="submission-problem">{problem.title}</span>
                    <div className="submission-meta">
                      <span className={`difficulty-badge ${problem.difficulty?.toLowerCase()}`}>
                        {problem.difficulty}
                      </span>
                      <span className="language-tag">{problem.tags}</span>
                    </div>
                  </div>
                  <div className="submission-time">{timeAgo(problem.solvedAt)}</div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Achievements */}
        <div className="achievements-card">
          <h3 className="card-title">🏆 Achievements</h3>
          <div className="badges-grid">
            {stats?.badges?.length > 0 ? (
              stats.badges.map((badge) => (
                <div key={badge.id} className="badge-item unlocked">
                  <span className="badge-icon">{badge.icon}</span>
                  <span className="badge-name">{badge.name}</span>
                  <span className="badge-desc">{badge.description}</span>
                </div>
              ))
            ) : (
              <div className="empty-state">Start solving problems to unlock badges!</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
