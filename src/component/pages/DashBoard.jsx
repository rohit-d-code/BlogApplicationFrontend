import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { UserInfoContext } from '../context/UserInfoContext'
import './DashBoard.css'

const stats = [
  { label: 'Total Posts', value: '24', icon: '📝', className: 'posts' },
  { label: 'Total Views', value: '13.2k', icon: '👁️', className: 'views' },
  { label: 'Comments', value: '186', icon: '💬', className: 'comments' },
  { label: 'Likes', value: '912', icon: '❤️', className: 'likes' },
]

const recentPosts = [
  { title: 'Getting Started with React', date: 'Jun 8, 2026', status: 'published', emoji: '⚛️' },
  { title: 'Why Blog in 2026?', date: 'Jun 5, 2026', status: 'published', emoji: '✍️' },
  { title: 'Draft: Advanced Hooks', date: 'Jun 3, 2026', status: 'draft', emoji: '🪝' },
  { title: 'CSS Grid Mastery', date: 'May 30, 2026', status: 'published', emoji: '🎨' },
  { title: 'Draft: State Management', date: 'May 28, 2026', status: 'draft', emoji: '🗃️' },
]

const activities = [
  { type: 'create', text: 'Published <strong>Getting Started with React</strong>', time: '2h ago' },
  { type: 'comment', text: '<strong>@jane</strong> commented on <strong>Why Blog in 2026?</strong>', time: '4h ago' },
  { type: 'like', text: '<strong>@bob</strong> liked your post <strong>CSS Grid Mastery</strong>', time: '6h ago' },
  { type: 'edit', text: 'You edited <strong>Advanced Hooks</strong>', time: '1d ago' },
  { type: 'create', text: '<strong>@alice</strong> followed you', time: '2d ago' },
]

const DashBoard = () => {
  const userInfo = useContext(UserInfoContext)

  const greeting = (() => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 18) return 'Good afternoon'
    return 'Good evening'
  })()

  if (userInfo == null) {
    return <h1>Login to access dashboard</h1>
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>{greeting}!</h1>
        <p>Here&apos;s what&apos;s happening with your blog today.</p>
      </div>

      <div className="stats-grid">
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <div className={`stat-icon ${s.className}`}>{s.icon}</div>
            <div className="stat-info">
              <h3>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="content-split">
        <div className="section-card">
          <div className="section-header">
            <h2>Recent Posts</h2>
            <Link to="/home" className="section-link">View all</Link>
          </div>
          <div className="post-list">
            {recentPosts.map((post) => (
              <div className="post-item" key={post.title}>
                <div className="post-thumb">{post.emoji}</div>
                <div className="post-details">
                  <h4>{post.title}</h4>
                  <span className="post-meta">{post.date}</span>
                </div>
                <span className={`post-status ${post.status}`}>{post.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="section-card">
          <div className="section-header">
            <h2>Recent Activity</h2>
          </div>
          <div className="activity-list">
            {activities.map((a, i) => (
              <div className="activity-item" key={i}>
                <span className={`activity-dot ${a.type}`} />
                <span className="activity-text" dangerouslySetInnerHTML={{ __html: a.text }} />
                <span className="activity-time">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <button className="quick-action-btn">
          <span>✏️</span> New Post
        </button>
        <button className="quick-action-btn">
          <span>👤</span> Edit Profile
        </button>
        <button className="quick-action-btn">
          <span>📊</span> View Analytics
        </button>
        <button className="quick-action-btn">
          <span>⚙️</span> Settings
        </button>
      </div>
    </div>
  )
}

export default DashBoard
