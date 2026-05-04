import { firestore } from '../lib/firebase'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { websiteId, period = '30d' } = req.query

    if (!websiteId) {
      return res.status(400).json({ error: 'Missing website ID' })
    }

    const now = Date.now()
    const periods = {
      '24h': 24 * 60 * 60 * 1000,
      '7d': 7 * 24 * 60 * 60 * 1000,
      '30d': 30 * 24 * 60 * 60 * 1000,
      '90d': 90 * 24 * 60 * 60 * 1000,
    }
    const startTime = now - (periods[period] || periods['30d'])

    const snapshot = await firestore
      .collection('analytics')
      .where('websiteId', '==', websiteId)
      .where('timestamp', '>=', startTime)
      .get()

    const visits = []
    snapshot.forEach((doc) => visits.push(doc.data()))

    const stats = calculateStats(visits)

    return res.status(200).json(stats)
  } catch (error) {
    console.error('Stats error:', error)
    return res.status(500).json({ error: 'Failed to fetch stats' })
  }
}

function calculateStats(visits) {
  const totalViews = visits.length
  const uniqueVisitors = new Set(visits.map((v) => v.visitorId)).size
  const uniqueSessions = new Set(visits.map((v) => v.sessionId)).size

  const pageViews = {}
  visits.forEach((v) => {
    pageViews[v.url] = (pageViews[v.url] || 0) + 1
  })
  const topPages = Object.entries(pageViews)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([url, count]) => ({ url, count }))

  const referrers = {}
  visits.forEach((v) => {
    const ref = new URL(v.referrer).hostname || 'direct'
    referrers[ref] = (referrers[ref] || 0) + 1
  })
  const topReferrers = Object.entries(referrers)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([source, count]) => ({ source, count }))

  const hourlyData = Array(24).fill(0)
  visits.forEach((v) => {
    hourlyData[v.hour]++
  })

  const dailyData = {}
  visits.forEach((v) => {
    dailyData[v.date] = (dailyData[v.date] || 0) + 1
  })
  const pageviewsOverTime = Object.entries(dailyData)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, views]) => ({ date, views }))

  const countries = {}
  visits.forEach((v) => {
    const country = v.country || 'Unknown'
    countries[country] = (countries[country] || 0) + 1
  })
  const topCountries = Object.entries(countries)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([country, count]) => ({ country, count }))

  const devices = {}
  visits.forEach((v) => {
    const device = getDeviceType(v.screenWidth)
    devices[device] = (devices[device] || 0) + 1
  })

  const browsers = {}
  visits.forEach((v) => {
    const browser = v.browser || 'Unknown'
    browsers[browser] = (browsers[browser] || 0) + 1
  })

  return {
    summary: {
      totalViews,
      uniqueVisitors,
      uniqueSessions,
      avgViewsPerVisitor: uniqueVisitors > 0 ? (totalViews / uniqueVisitors).toFixed(2) : 0,
    },
    topPages,
    topReferrers,
    hourlyData,
    pageviewsOverTime,
    topCountries,
    devices,
    browsers,
  }
}

function getDeviceType(width) {
  if (width < 768) return 'Mobile'
  if (width < 1024) return 'Tablet'
  return 'Desktop'
}
