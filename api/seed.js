import { saveAnalyticsDoc } from '../lib/firebase-server.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const pages = ['/', '/create', '/cake', '/create-cake', '/blog', '/blog/flower-colors-and-their-meanings', '/blog/digital-bouquet-vs-physical-bouquet', '/virtual-bouquet-maker', '/digital-bouquet-maker', '/online-bouquet-maker']
  const referrers = ['https://www.google.com/', 'https://t.co/', 'https://l.facebook.com/l.php', 'https://www.instagram.com/', 'direct', 'https://www.reddit.com/r/giftideas/', 'https://www.pinterest.com/', 'https://wa.me/']
  const countries = [
    { code: 'US', lang: 'en-US', tz: 'America/New_York', minW: 390, maxW: 1920 },
    { code: 'PH', lang: 'en-PH', tz: 'Asia/Manila', minW: 360, maxW: 1440 },
    { code: 'IN', lang: 'en-IN', tz: 'Asia/Kolkata', minW: 360, maxW: 1920 },
    { code: 'GB', lang: 'en-GB', tz: 'Europe/London', minW: 375, maxW: 1920 },
    { code: 'CA', lang: 'en-CA', tz: 'America/Toronto', minW: 390, maxW: 1920 },
    { code: 'AU', lang: 'en-AU', tz: 'Australia/Sydney', minW: 375, maxW: 1920 },
  ]

  const now = Date.now()
  let count = 0

  // Generate data for the past 30 days
  for (let dayOffset = 30; dayOffset >= 0; dayOffset--) {
    const date = new Date(now - dayOffset * 24 * 60 * 60 * 1000)
    const dateStr = date.toISOString().split('T')[0]
    
    // More traffic on recent days
    const baseVisits = 20 + Math.floor(Math.random() * 30) + (30 - dayOffset) * 2
    
    for (let i = 0; i < baseVisits; i++) {
      const hour = Math.floor(Math.random() * 24)
      const minute = Math.floor(Math.random() * 60)
      const timestamp = date.setHours(hour, minute, 0, 0)
      
      const page = pages[Math.floor(Math.random() * pages.length)]
      const referrer = referrers[Math.floor(Math.random() * referrers.length)]
      const country = countries[Math.floor(Math.random() * countries.length)]
      
      const screenWidth = country.minW + Math.floor(Math.random() * (country.maxW - country.minW))
      const screenHeight = Math.floor(screenWidth * (Math.random() * 0.3 + 0.6))
      
      const visitData = {
        websiteId: 'petalsandwords',
        url: page,
        referrer,
        screenWidth,
        screenHeight,
        language: country.lang,
        timeZone: country.tz,
        sessionId: generateId(),
        visitorId: generateId(),
        timestamp,
        date: dateStr,
        hour,
      }
      
      await saveAnalyticsDoc(visitData)
      count++
    }
  }

  return res.status(200).json({ success: true, seeded: count })
}

function generateId() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}
