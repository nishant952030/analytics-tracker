import { useState, useEffect } from 'react'

const STYLES = {
  container: {
    minHeight: '100vh',
    padding: '2rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  logoIcon: {
    width: '40px',
    height: '40px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.25rem',
  },
  logoText: {
    fontSize: '1.5rem',
    fontWeight: 700,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  websiteSelect: {
    padding: '0.625rem 1rem',
    background: '#18181b',
    border: '1px solid #27272a',
    borderRadius: '8px',
    color: '#e4e4e7',
    fontSize: '0.875rem',
    cursor: 'pointer',
    minWidth: '200px',
  },
  periodSelect: {
    padding: '0.5rem 1rem',
    background: '#18181b',
    border: '1px solid #27272a',
    borderRadius: '8px',
    color: '#e4e4e7',
    fontSize: '0.875rem',
    cursor: 'pointer',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem',
  },
  statCard: {
    background: '#18181b',
    borderRadius: '12px',
    padding: '1.25rem',
    border: '1px solid #27272a',
  },
  statLabel: {
    fontSize: '0.75rem',
    color: '#71717a',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '0.5rem',
  },
  statValue: {
    fontSize: '2rem',
    fontWeight: 700,
    color: '#fafafa',
  },
  statChange: {
    fontSize: '0.75rem',
    marginTop: '0.25rem',
    color: '#22c55e',
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  card: {
    background: '#18181b',
    borderRadius: '12px',
    padding: '1.5rem',
    border: '1px solid #27272a',
  },
  cardTitle: {
    fontSize: '1rem',
    fontWeight: 600,
    color: '#fafafa',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  chart: {
    height: '200px',
    display: 'flex',
    alignItems: 'flex-end',
    gap: '4px',
  },
  bar: {
    flex: 1,
    background: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '4px 4px 0 0',
    minHeight: '4px',
    transition: 'height 0.3s ease',
  },
  list: {
    listStyle: 'none',
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem 0',
    borderBottom: '1px solid #27272a',
  },
  listItemLast: {
    borderBottom: 'none',
  },
  listLabel: {
    color: '#a1a1aa',
    fontSize: '0.875rem',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    maxWidth: '70%',
  },
  listValue: {
    color: '#fafafa',
    fontSize: '0.875rem',
    fontWeight: 500,
  },
  deviceGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1rem',
    marginTop: '1rem',
  },
  deviceItem: {
    textAlign: 'center',
    padding: '1rem',
    background: '#27272a',
    borderRadius: '8px',
  },
  deviceIcon: {
    fontSize: '1.5rem',
    marginBottom: '0.5rem',
  },
  deviceLabel: {
    fontSize: '0.75rem',
    color: '#71717a',
  },
  deviceValue: {
    fontSize: '1.25rem',
    fontWeight: 600,
    color: '#fafafa',
    marginTop: '0.25rem',
  },
  refreshBtn: {
    padding: '0.5rem 1rem',
    background: '#27272a',
    border: 'none',
    borderRadius: '8px',
    color: '#e4e4e7',
    fontSize: '0.875rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '400px',
    color: '#71717a',
  },
  setupCard: {
    background: '#18181b',
    borderRadius: '12px',
    padding: '3rem',
    border: '1px solid #27272a',
    textAlign: 'center',
    maxWidth: '600px',
    margin: '4rem auto',
  },
  setupTitle: {
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#fafafa',
    marginBottom: '1rem',
  },
  setupText: {
    color: '#a1a1aa',
    marginBottom: '1.5rem',
    lineHeight: 1.6,
  },
  setupCode: {
    background: '#27272a',
    padding: '1rem',
    borderRadius: '8px',
    fontFamily: 'monospace',
    fontSize: '0.875rem',
    color: '#a78bfa',
    overflow: 'auto',
  },
}

const DEMO_WEBSITES = [
  { id: 'demo', name: 'Petals and Words (Demo)' },
  { id: 'site1', name: 'My Blog' },
  { id: 'site2', name: 'Portfolio' },
]

const DEMO_STATS = {
  summary: { totalViews: 12847, uniqueVisitors: 4821, uniqueSessions: 5634, avgViewsPerVisitor: '2.67' },
  topPages: [
    { url: '/', count: 4821 },
    { url: '/create', count: 2341 },
    { url: '/blog', count: 1872 },
    { url: '/blog/how-to-write', count: 892 },
    { url: '/virtual-bouquet-maker', count: 634 },
    { url: '/digital-bouquet-maker', count: 521 },
    { url: '/about', count: 298 },
    { url: '/contact', count: 156 },
    { url: '/pricing', count: 98 },
    { url: '/faq', count: 87 },
  ],
  topReferrers: [
    { source: 'google.com', count: 4821 },
    { source: 'direct', count: 2341 },
    { source: 'twitter.com', count: 892 },
    { source: 'facebook.com', count: 521 },
    { source: 'instagram.com', count: 298 },
  ],
  hourlyData: [12, 8, 5, 3, 2, 4, 15, 45, 78, 92, 85, 78, 95, 102, 88, 76, 82, 95, 78, 65, 52, 38, 28, 18],
  pageviewsOverTime: [
    { date: '2026-03-01', views: 234 },
    { date: '2026-03-02', views: 312 },
    { date: '2026-03-03', views: 287 },
    { date: '2026-03-04', views: 398 },
    { date: '2026-03-05', views: 421 },
    { date: '2026-03-06', views: 356 },
    { date: '2026-03-07', views: 289 },
    { date: '2026-03-08', views: 412 },
    { date: '2026-03-09', views: 478 },
    { date: '2026-03-10', views: 523 },
    { date: '2026-03-11', views: 489 },
    { date: '2026-03-12', views: 445 },
    { date: '2026-03-13', views: 367 },
    { date: '2026-03-14', views: 412 },
    { date: '2026-03-15', views: 534 },
  ],
  topCountries: [
    { country: 'United States', count: 2341 },
    { country: 'United Kingdom', count: 892 },
    { country: 'India', count: 634 },
    { country: 'Canada', count: 412 },
    { country: 'Australia', count: 298 },
  ],
  devices: { Mobile: 42, Desktop: 51, Tablet: 7 },
}

export default function Dashboard() {
  const [websiteId, setWebsiteId] = useState('demo')
  const [period, setPeriod] = useState('30d')
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [useDemo, setUseDemo] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [websiteId, period])

  const fetchStats = async () => {
    setLoading(true)
    
    if (useDemo || !import.meta.env.VITE_ANALYTICS_API_URL) {
      setTimeout(() => {
        setStats(DEMO_STATS)
        setLastUpdated(new Date())
        setLoading(false)
      }, 500)
      return
    }

    try {
      const response = await fetch(
        `${import.meta.env.VITE_ANALYTICS_API_URL}/api/stats?websiteId=${websiteId}&period=${period}`
      )
      const data = await response.json()
      setStats(data)
      setLastUpdated(new Date())
    } catch (error) {
      console.error('Failed to fetch stats:', error)
      setStats(DEMO_STATS)
      setUseDemo(true)
    }
    setLoading(false)
  }

  const maxHourly = Math.max(...(stats?.hourlyData || [1]))
  const maxTimeViews = Math.max(...(stats?.pageviewsOverTime?.map(d => d.views) || [1]))

  if (!import.meta.env.VITE_ANALYTICS_API_URL && !useDemo) {
    return (
      <div style={STYLES.container}>
        <div style={STYLES.setupCard}>
          <div style={STYLES.logoIcon, { margin: '0 auto 1rem', width: '60px', height: '60px' }}>📊</div>
          <h1 style={STYLES.setupTitle}>Setup Your Analytics Dashboard</h1>
          <p style={STYLES.setupText}>
            To connect your analytics data, deploy this project to Vercel and add your Firebase credentials.
          </p>
          <div style={STYLES.setupCode}>
            {`1. Deploy to Vercel
2. Add Firebase env vars:
   - VITE_FIREBASE_API_KEY
   - VITE_FIREBASE_PROJECT_ID
   - etc.

3. Set tracking URL:
   VITE_ANALYTICS_API_URL=https://your-domain.vercel.app`}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={STYLES.container}>
      <div style={STYLES.header}>
        <div style={STYLES.logo}>
          <div style={STYLES.logoIcon}>📊</div>
          <span style={STYLES.logoText}>Analytics</span>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <select
            style={STYLES.websiteSelect}
            value={websiteId}
            onChange={(e) => setWebsiteId(e.target.value)}
          >
            {DEMO_WEBSITES.map((site) => (
              <option key={site.id} value={site.id}>
                {site.name}
              </option>
            ))}
          </select>

          <select
            style={STYLES.periodSelect}
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>

          <button style={STYLES.refreshBtn} onClick={fetchStats}>
            <span>↻</span> Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div style={STYLES.loading}>Loading analytics...</div>
      ) : stats ? (
        <>
          <div style={STYLES.statsGrid}>
            <div style={STYLES.statCard}>
              <div style={STYLES.statLabel}>Total Pageviews</div>
              <div style={STYLES.statValue}>{stats.summary.totalViews.toLocaleString()}</div>
            </div>
            <div style={STYLES.statCard}>
              <div style={STYLES.statLabel}>Unique Visitors</div>
              <div style={STYLES.statValue}>{stats.summary.uniqueVisitors.toLocaleString()}</div>
            </div>
            <div style={STYLES.statCard}>
              <div style={STYLES.statLabel}>Sessions</div>
              <div style={STYLES.statValue}>{stats.summary.uniqueSessions.toLocaleString()}</div>
            </div>
            <div style={STYLES.statCard}>
              <div style={STYLES.statLabel}>Views per Visitor</div>
              <div style={STYLES.statValue}>{stats.summary.avgViewsPerVisitor}</div>
            </div>
          </div>

          <div style={STYLES.mainGrid}>
            <div style={STYLES.card}>
              <h3 style={STYLES.cardTitle}>
                <span>📈</span> Pageviews Over Time
              </h3>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '150px' }}>
                {stats.pageviewsOverTime.map((d, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: `${(d.views / maxTimeViews) * 100}%`,
                      background: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
                      borderRadius: '4px 4px 0 0',
                      minHeight: '4px',
                    }}
                    title={`${d.date}: ${d.views} views`}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.7rem', color: '#52525b' }}>
                <span>{stats.pageviewsOverTime[0]?.date}</span>
                <span>{stats.pageviewsOverTime[stats.pageviewsOverTime.length - 1]?.date}</span>
              </div>
            </div>

            <div style={STYLES.card}>
              <h3 style={STYLES.cardTitle}>
                <span>🕐</span> Traffic by Hour
              </h3>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '150px' }}>
                {stats.hourlyData.map((val, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: `${(val / maxHourly) * 100}%`,
                      background: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
                      borderRadius: '3px 3px 0 0',
                      minHeight: '3px',
                    }}
                    title={`${i}:00 - ${i}:59: ${val} views`}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.7rem', color: '#52525b' }}>
                <span>0:00</span>
                <span>12:00</span>
                <span>23:59</span>
              </div>
            </div>

            <div style={STYLES.card}>
              <h3 style={STYLES.cardTitle}>
                <span>📄</span> Top Pages
              </h3>
              <ul style={STYLES.list}>
                {stats.topPages.slice(0, 8).map((page, i) => (
                  <li key={i} style={{ ...STYLES.listItem, ...(i === 7 ? STYLES.listItemLast : {}) }}>
                    <span style={STYLES.listLabel}>{page.url}</span>
                    <span style={STYLES.listValue}>{page.count.toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={STYLES.card}>
              <h3 style={STYLES.cardTitle}>
                <span>🔗</span> Top Referrers
              </h3>
              <ul style={STYLES.list}>
                {stats.topReferrers.map((ref, i) => (
                  <li key={i} style={{ ...STYLES.listItem, ...(i === stats.topReferrers.length - 1 ? STYLES.listItemLast : {}) }}>
                    <span style={STYLES.listLabel}>{ref.source}</span>
                    <span style={STYLES.listValue}>{ref.count.toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={STYLES.card}>
              <h3 style={STYLES.cardTitle}>
                <span>🌍</span> Top Countries
              </h3>
              <ul style={STYLES.list}>
                {stats.topCountries.map((c, i) => (
                  <li key={i} style={{ ...STYLES.listItem, ...(i === stats.topCountries.length - 1 ? STYLES.listItemLast : {}) }}>
                    <span style={STYLES.listLabel}>{c.country}</span>
                    <span style={STYLES.listValue}>{c.count.toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={STYLES.card}>
              <h3 style={STYLES.cardTitle}>
                <span>📱</span> Devices
              </h3>
              <div style={STYLES.deviceGrid}>
                <div style={STYLES.deviceItem}>
                  <div style={STYLES.deviceIcon}>💻</div>
                  <div style={STYLES.deviceLabel}>Desktop</div>
                  <div style={STYLES.deviceValue}>{stats.devices.Desktop}%</div>
                </div>
                <div style={STYLES.deviceItem}>
                  <div style={STYLES.deviceIcon}>📱</div>
                  <div style={STYLES.deviceLabel}>Mobile</div>
                  <div style={STYLES.deviceValue}>{stats.devices.Mobile}%</div>
                </div>
                <div style={STYLES.deviceItem}>
                  <div style={STYLES.deviceIcon}>📟</div>
                  <div style={STYLES.deviceLabel}>Tablet</div>
                  <div style={STYLES.deviceValue}>{stats.devices.Tablet}%</div>
                </div>
              </div>
            </div>
          </div>

          {lastUpdated && (
            <div style={{ textAlign: 'center', color: '#52525b', fontSize: '0.75rem' }}>
              Last updated: {lastUpdated.toLocaleTimeString()}
              {useDemo && ' • Demo data shown'}
            </div>
          )}
        </>
      ) : null}
    </div>
  )
}
