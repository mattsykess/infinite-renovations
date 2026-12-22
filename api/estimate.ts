import type { IncomingMessage, ServerResponse } from 'node:http'
import { business } from '../src/data/business.ts'
import { services } from '../src/data/home.ts'

const attempts = new Map<string, number[]>()
export default async function estimate(
  req: IncomingMessage,
  res: ServerResponse,
) {
  function finish(status: number) {
    res.writeHead(status, {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    })
    res.end(JSON.stringify({ sent: status === 200 }))
  }
  if (req.method !== 'POST') return finish(405)
  const type = req.headers['content-type']
  if (!type?.startsWith('multipart/form-data;')) return finish(415)
  if (req.headers['sec-fetch-site'] === 'cross-site') return finish(403)
  const ip = req.socket.remoteAddress ?? 'local'
  const now = Date.now()
  for (const [key, times] of attempts)
    if (times.every((t) => now - t > 60000)) attempts.delete(key)
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < 60000)
  if (recent.length >= 6) return finish(429)
  attempts.set(ip, [...recent, now])
  let sending = false
  try {
    const chunks: Buffer[] = []
    let size = 0
    for await (const part of req) {
      size += part.length
      if (size > 3100000) return finish(413)
      chunks.push(part)
    }
    const form = await new Response(Buffer.concat(chunks), {
      headers: { 'Content-Type': type },
    }).formData()
    const read = (key: string) => String(form.get(key) ?? '').trim()
    const [name, phone, email, service, city, details] = [
      read('name'),
      read('phone'),
      read('email'),
      read('service'),
      read('city'),
      read('details'),
    ] as const
    if (
      !name ||
      name.length > 120 ||
      !/^1?\d{10}$/.test(phone.replace(/\D/g, '')) ||
      !/^[0-9()+ .-]{10,30}$/.test(phone) ||
      email.length > 254 ||
      (email && !/^[^@\s]+@[^@\s]+$/.test(email)) ||
      city.length > 100 ||
      details.length > 4000 ||
      (service && !services.some((s) => s.title === service))
    )
      return finish(400)
    const photo = form.get('photo')
    const attachments = []
    if (photo instanceof File && photo.size) {
      if (photo.size > 3000000) return finish(413)
      const file = Buffer.from(await photo.arrayBuffer())
      const ext =
        file.subarray(0, 3).toString('hex') === 'ffd8ff'
          ? 'jpeg'
          : file.subarray(0, 8).toString('hex') === '89504e470d0a1a0a'
            ? 'png'
            : file.toString('ascii', 0, 4) === 'RIFF' &&
                file.toString('ascii', 8, 12) === 'WEBP'
              ? 'webp'
              : null
      if (!ext || photo.type !== 'image/' + ext) return finish(400)
      attachments.push({
        filename: 'project.' + ext,
        content: file.toString('base64'),
      })
    }
    const { RESEND_API_KEY, ESTIMATE_FROM, ESTIMATE_TO } = process.env
    if (!RESEND_API_KEY || !ESTIMATE_FROM || !ESTIMATE_TO) return finish(503)
    sending = true
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(15000),
      headers: {
        Authorization: 'Bearer ' + RESEND_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: ESTIMATE_FROM,
        to: [ESTIMATE_TO],
        subject: business.name + ' | Free estimate request',
        text: [
          'Name: ' + name,
          'Phone: ' + phone,
          'Email: ' + email,
          'Service: ' + service,
          'City: ' + city,
          details,
        ].join('\n'),
        attachments,
      }),
    })
    const id = result.ok && (await result.json()).id
    finish(typeof id === 'string' && id.length > 0 ? 200 : 502)
  } catch {
    finish(sending ? 502 : 400)
  }
}
