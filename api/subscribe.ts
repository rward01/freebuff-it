// Vercel function for the email form. The Cloudflare Worker in src/worker
// handles the same route when the site runs on Cloudflare; Vercel cannot run
// that Worker, so this mirrors its validation and stays a demo.
type Body = { email?: unknown }

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Use POST.' })
    return
  }
  let body: Body | null = req.body ?? null
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body) as Body
    } catch {
      body = null
    }
  }
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: 'Enter a valid email address.' })
    return
  }
  res.status(200).json({ ok: true, demo: true })
}
