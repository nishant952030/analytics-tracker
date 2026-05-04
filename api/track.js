import { saveAnalyticsDoc } from '../lib/firebase-server'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { websiteId, url, referrer, screenWidth, screenHeight, language, timeZone } = req.body

    if (!websiteId) {
      return res.status(400).json({ error: 'Missing website ID' })
    }

    const timestamp = Date.now()
    const date = new Date().toISOString().split('T')[0]
    const hour = new Date().getHours()

    const sessionId = req.headers['x-session-id'] || generateId()
    const visitorId = req.headers['x-visitor-id'] || generateId()

    const visitData = {
      websiteId,
      url,
      referrer: referrer || 'direct',
      screenWidth: screenWidth || 0,
      screenHeight: screenHeight || 0,
      language: language || '',
      timeZone: timeZone || '',
      sessionId,
      visitorId,
      timestamp,
      date,
      hour,
    }

    await saveAnalyticsDoc(visitData)

    res.setHeader('X-Session-Id', sessionId)
    res.setHeader('X-Visitor-Id', visitorId)

    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Tracking error:', error)
    return res.status(500).json({ error: 'Tracking failed' })
  }
}

function generateId() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}
