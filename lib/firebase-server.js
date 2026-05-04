export async function saveAnalyticsDoc(data) {
  const projectId = process.env.FIREBASE_PROJECT_ID
  const apiKey = process.env.FIREBASE_API_KEY

  if (!projectId || !apiKey) {
    console.error('Missing Firebase config: FIREBASE_PROJECT_ID, FIREBASE_API_KEY')
    return false
  }

  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/analytics?key=${apiKey}`

  const doc = {}
  for (const [key, value] of Object.entries(data)) {
    if (typeof value === 'number') {
      doc[key] = { integerValue: String(value) }
    } else if (typeof value === 'string') {
      doc[key] = { stringValue: value }
    } else if (typeof value === 'boolean') {
      doc[key] = { booleanValue: value }
    }
  }

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: doc }),
    })

    if (!res.ok) {
      console.error('Firestore save failed:', await res.text())
      return false
    }
    return true
  } catch (err) {
    console.error('Firestore error:', err.message)
    return false
  }
}
