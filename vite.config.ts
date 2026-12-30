import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const ALLOWED_SERVICES = new Set([
  'All-in-One Growth',
  'Website Development',
  'Mobile App Development',
  'Search Engine Optimization (SEO)',
  'Google & Meta Ads',
  'Social Media Marketing',
  'Custom Web Applications',
  'E-commerce Store',
])

const ALLOWED_BUDGETS = new Set([
  "Flexible / Let's Discuss",
  '₹15,000 - ₹35,000',
  '₹35,000 - ₹75,000',
  '₹75,000 - ₹1,50,000+',
])

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5
const MAX_BODY_BYTES = 8 * 1024
const rateLimitMap = new Map<string, number[]>()

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, maxLen)
}

function validateInquiry(raw: Record<string, unknown>) {
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return { spam: true as const }
  }

  const name = sanitizeText(raw.name, 80)
  const phone = sanitizeText(raw.phone, 20)
  const email = sanitizeText(raw.email, 120)
  const service = sanitizeText(raw.service, 60)
  const budget = sanitizeText(raw.budget, 40)
  const message = sanitizeText(raw.message, 1000).replace(/\n{3,}/g, '\n\n')

  if (name.length < 2 || !/^[\p{L}\s.'&-]+$/u.test(name)) {
    return { error: 'Please enter a valid full name (2–80 characters).' }
  }

  const phoneDigits = phone.replace(/\D/g, '')
  if (!/^[\d\s+\-()]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    return { error: 'Please enter a valid phone / WhatsApp number.' }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { error: 'Please enter a valid email address.' }
  }

  const safeService = ALLOWED_SERVICES.has(service) ? service : 'All-in-One Growth'
  const safeBudget = ALLOWED_BUDGETS.has(budget) ? budget : "Flexible / Let's Discuss"

  return {
    spam: false as const,
    data: { name, phone, email, service: safeService, budget: safeBudget, message },
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (rateLimitMap.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(ip, recent)
    return true
  }
  recent.push(now)
  rateLimitMap.set(ip, recent)
  return false
}

function ntfyContactProxy(): Plugin {
  let ntfyTopic = 'socialtechs-leads-k9x4m2p7'

  const handler = async (
    req: import('http').IncomingMessage,
    res: import('http').ServerResponse,
    next: () => void,
  ) => {
    if (req.url !== '/api/contact' || req.method !== 'POST') {
      next()
      return
    }

    res.setHeader('Content-Type', 'application/json')

    const ip =
      (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
      req.socket.remoteAddress ||
      'unknown'

    if (isRateLimited(ip)) {
      res.statusCode = 429
      res.end(JSON.stringify({ error: 'Too many requests. Please wait a few minutes and try again.' }))
      return
    }

    try {
      const chunks: Buffer[] = []
      let totalBytes = 0
      for await (const chunk of req) {
        const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
        totalBytes += buf.length
        if (totalBytes > MAX_BODY_BYTES) {
          res.statusCode = 413
          res.end(JSON.stringify({ error: 'Request payload too large.' }))
          return
        }
        chunks.push(buf)
      }

      const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'))
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        res.statusCode = 400
        res.end(JSON.stringify({ error: 'Invalid request body.' }))
        return
      }

      const result = validateInquiry(parsed as Record<string, unknown>)
      if ('spam' in result && result.spam) {
        res.statusCode = 200
        res.end(JSON.stringify({ ok: true }))
        return
      }
      if ('error' in result) {
        res.statusCode = 400
        res.end(JSON.stringify({ error: result.error }))
        return
      }

      const { name, phone, email, service, budget, message } = result.data
      const body = [
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Service: ${service}`,
        `Budget: ${budget}`,
        `Message: ${message || 'N/A'}`,
      ].join('\n')

      const ntfyRes = await fetch('https://ntfy.sh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: ntfyTopic,
          title: `New Inquiry: ${name}`,
          priority: 4,
          tags: ['bell', 'incoming_envelope'],
          message: body,
        }),
      })

      if (!ntfyRes.ok) {
        res.statusCode = 502
        res.end(JSON.stringify({ error: 'Notification service failed. Please try again later.' }))
        return
      }

      res.statusCode = 200
      res.end(JSON.stringify({ ok: true }))
    } catch {
      res.statusCode = 400
      res.end(JSON.stringify({ error: 'Invalid request payload.' }))
    }
  }

  return {
    name: 'ntfy-contact-proxy',
    configResolved(config) {
      const env = loadEnv(config.mode, config.root, '')
      if (env.VITE_NTFY_TOPIC) {
        ntfyTopic = env.VITE_NTFY_TOPIC
      }
    },
    configureServer(server) {
      server.middlewares.use(handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    ntfyContactProxy(),
  ],
})
