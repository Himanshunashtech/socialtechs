const ALLOWED_SERVICES = new Set([
  'All-in-One Growth',
  'Website Development',
  'Mobile App Development',
  'Search Engine Optimization (SEO)',
  'Google & Meta Ads',
  'Social Media Marketing',
  'Custom Web Applications',
  'E-commerce Store',
]);

const ALLOWED_BUDGETS = new Set([
  "Flexible / Let's Discuss",
  '₹15,000 - ₹35,000',
  '₹35,000 - ₹75,000',
  '₹75,000 - ₹1,50,000+',
]);

const MAX_BODY_BYTES = 8 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map();

function sanitizeText(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, maxLen);
}

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (rateLimitMap.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(ip, recent);
  return false;
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  const ip =
    request.headers.get('cf-connecting-ip') ||
    (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() ||
    'unknown';

  if (isRateLimited(ip)) {
    return json({ error: 'Too many requests. Please wait a few minutes and try again.' }, 429);
  }

  let rawText;
  try {
    rawText = await request.text();
  } catch {
    return json({ error: 'Invalid request body.' }, 400);
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return json({ error: 'Request payload too large.' }, 413);
  }

  let data;
  try {
    data = JSON.parse(rawText);
  } catch {
    return json({ error: 'Invalid JSON payload.' }, 400);
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return json({ error: 'Invalid request body.' }, 400);
  }

  if (typeof data.website === 'string' && data.website.trim().length > 0) {
    return json({ ok: true }, 200);
  }

  const name = sanitizeText(data.name, 80);
  const phone = sanitizeText(data.phone, 20);
  const email = sanitizeText(data.email, 120);
  const service = sanitizeText(data.service, 60);
  const budget = sanitizeText(data.budget, 40);
  const message = sanitizeText(data.message, 1000).replace(/\n{3,}/g, '\n\n');

  if (name.length < 2 || !/^[\p{L}\s.'&-]+$/u.test(name)) {
    return json({ error: 'Please enter a valid full name (2–80 characters).' }, 400);
  }

  const phoneDigits = phone.replace(/\D/g, '');
  if (!/^[\d\s+\-()]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    return json({ error: 'Please enter a valid phone / WhatsApp number.' }, 400);
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }

  const safeService = ALLOWED_SERVICES.has(service) ? service : 'All-in-One Growth';
  const safeBudget = ALLOWED_BUDGETS.has(budget) ? budget : "Flexible / Let's Discuss";

  const topic = env?.VITE_NTFY_TOPIC || env?.NTFY_TOPIC || 'socialtechs-leads-k9x4m2p7';
  const body = [
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Service: ${safeService}`,
    `Budget: ${safeBudget}`,
    `Message: ${message || 'N/A'}`,
  ].join('\n');

  try {
    const ntfyRes = await fetch('https://ntfy.sh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topic,
        title: `New Inquiry: ${name}`,
        priority: 4,
        tags: ['bell', 'incoming_envelope'],
        message: body,
      }),
    });

    if (!ntfyRes.ok) {
      return json({ error: 'Notification service failed. Please try again later.' }, 502);
    }

    return json({ ok: true }, 200);
  } catch {
    return json({ error: 'Server error. Please try again later.' }, 500);
  }
}
