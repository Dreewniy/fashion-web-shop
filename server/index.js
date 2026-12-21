import express from 'express'
import cors from 'cors'
import db from './db.js'
import bcrypt from 'bcryptjs'
import cookieParser from 'cookie-parser'
import nodemailer from 'nodemailer'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { randomInt, randomBytes, createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { OAuth2Client } from 'google-auth-library'
import { createRemoteJWKSet, jwtVerify } from 'jose'


const app = express()

app.use(cors({ origin: /^http:\/\/localhost:\d+$/, credentials: true }))
app.use(express.json())
app.use(cookieParser())


const CODE_TTL = 5 * 60 * 1000
const RESEND_COOLDOWN = 60 * 1000

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
})
async function sendCodeEmail(email, code) {
    console.log('Code for', email, ':', code)

    const year = new Date().getFullYear()

    // Письмо верстается таблицами со стилями прямо в тегах: так оно одинаково выглядит в Gmail, Apple Mail и др.
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Your SAKO verification code</title>
</head>
<body style="margin:0;padding:0;background:#f3f2ef;">

  <!-- Короткий текст, который видно в списке писем рядом с темой -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#f3f2ef;">
    Your code is ${code}. It expires in 5 minutes.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f3f2ef" style="background:#f3f2ef;">
    <tr>
      <td align="center" style="padding:32px 12px;">

        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"
               style="width:100%;max-width:600px;background:#ffffff;border:1px solid #e6e4df;">

          <!-- Белая карточка: бренд и код -->
          <tr>
            <td bgcolor="#ffffff" style="background:#ffffff;padding:48px 40px;font-family:Helvetica,Arial,sans-serif;">

              <div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#8a8a8a;">
                The SAKO story
              </div>

              <div style="font-size:30px;font-weight:700;letter-spacing:8px;color:#111111;margin-top:12px;">
                SAKO
              </div>

              <div style="font-size:13px;line-height:1.7;color:#555555;margin-top:14px;">
                Fashion that moves with you.
              </div>

              <div style="font-size:14px;color:#111111;margin-top:34px;">
                Your verification code
              </div>

              <!-- Код -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px;">
                <tr>
                  <td align="center"
                      style="border:1px solid #111111;padding:14px 22px;
                             font-family:'Courier New',Courier,monospace;font-size:30px;font-weight:700;
                             letter-spacing:8px;color:#111111;">
                    ${code}
                  </td>
                </tr>
              </table>

              <div style="font-size:12px;color:#8a8a8a;margin-top:16px;">
                This code expires in 5 minutes.
              </div>

              <div style="font-size:11px;line-height:1.7;color:#9a9a9a;margin-top:24px;">
                Didn't request this? You can safely ignore this email.<br>
                Never share this code with anyone.
              </div>

            </td>
          </tr>

          <!-- Нижняя строка -->
          <tr>
            <td align="center" bgcolor="#f7f6f3"
                style="background:#f7f6f3;border-top:1px solid #e6e4df;padding:16px 24px;font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:1px;color:#8a8a8a;">
              &copy; ${year} SAKO. All rights reserved.
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>`

    await transporter.sendMail({
        from: `"SAKO" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: 'Your SAKO verification code',
        text: `SAKO - Fashion that moves with you.\n\nYour verification code: ${code}\nIt expires in 5 minutes.\n\nDidn't request this? You can safely ignore this email. Never share this code with anyone.`,
        html,
    })
}
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' })
})

app.post('/api/register', async (req, res) => {
    try {
        const { name, email, phone, password } = req.body

        if (![name, email, phone, password].every(v => typeof v === 'string' && v.trim())) {
            return res.status(400).json({ error: 'Fill in all fields' })
        }

        if (password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters' })
        }

        const cleanEmail = email.trim().toLowerCase()

        if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
            return res.status(400).json({ error: 'Enter a valid email' })
        }
        if (!/^\+\d{8,15}$/.test(phone.trim())) {
            return res.status(400).json({ error: 'Phone must look like +37455123456' })
        }

        const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(cleanEmail)

        if (existing) {
            return res.status(409).json({ error: 'This email is already registered' })
        }

        const passwordHash = await bcrypt.hash(password, 10)
        const code = String(randomInt(100000, 1000000))
         const expiresAt = Date.now() + CODE_TTL

        db.prepare(`
            INSERT OR REPLACE INTO pending_registrations
            (email, name, phone, password_hash, code, expires_at, attempts)
            VALUES (?, ?, ?, ?, ?, ?, 0)
        `).run(cleanEmail, name.trim(), phone.trim(), passwordHash, code, expiresAt)

await sendCodeEmail(cleanEmail, code)

return res.json({
    ok: true,
    expiresIn: CODE_TTL / 1000,
    resendIn: RESEND_COOLDOWN / 1000,
})

        
    } catch (err) {
        console.error(err)
        return res.status(500).json({ error: 'Server error' })
    }
})

app.post('/api/register/verify', (req, res) => {
    const { email, code } = req.body

    if (!email || !code) {
        return res.status(400).json({ error: 'Enter the code' })
    }

    const cleanEmail = email.trim().toLowerCase()

    const pending = db.prepare(
        'SELECT * FROM pending_registrations WHERE email = ?'
    ).get(cleanEmail)

    if (!pending) {
        return res.status(400).json({ error: 'Start registration again' })
    }

    if (Date.now() > pending.expires_at) {
        db.prepare('DELETE FROM pending_registrations WHERE email = ?').run(cleanEmail)
        return res.status(400).json({ error: 'Code expired' })
    }

    if (pending.attempts >= 3) {
        db.prepare('DELETE FROM pending_registrations WHERE email = ?').run(cleanEmail)
        return res.status(429).json({ error: 'Too many attempts. Start again' })
    }

    if (String(code).trim() !== pending.code) {
        db.prepare(
            'UPDATE pending_registrations SET attempts = attempts + 1 WHERE email = ?'
        ).run(cleanEmail)
        return res.status(400).json({ error: 'Wrong code' })
    }

    db.prepare(
        'INSERT INTO users (name, email, phone, password_hash) VALUES (?, ?, ?, ?)'
    ).run(pending.name, pending.email, pending.phone, pending.password_hash)

    db.prepare('DELETE FROM pending_registrations WHERE email = ?').run(cleanEmail)

    return res.status(201).json({ ok: true })
})
app.post('/api/register/resend', async (req, res) => {
    try {
        const { email } = req.body
        if (typeof email !== 'string' || !email.trim()) {
            return res.status(400).json({ error: 'Email required' })
        }
        const cleanEmail = email.trim().toLowerCase()

        const pending = db.prepare(
            'SELECT * FROM pending_registrations WHERE email = ?'
        ).get(cleanEmail)

        if (!pending) {
            return res.status(400).json({ error: 'Start registration again' })
        }

        const sentAt = pending.expires_at - CODE_TTL
        const wait = RESEND_COOLDOWN - (Date.now() - sentAt)
        if (wait > 0) {
            return res.status(429).json({
                error: 'Please wait before resending',
                resendIn: Math.ceil(wait / 1000),
            })
        }

        const code = String(randomInt(100000, 1000000))
        db.prepare(
            'UPDATE pending_registrations SET code = ?, expires_at = ?, attempts = 0 WHERE email = ?'
        ).run(code, Date.now() + CODE_TTL, cleanEmail)

        await sendCodeEmail(cleanEmail, code)

        return res.json({
            ok: true,
            expiresIn: CODE_TTL / 1000,
            resendIn: RESEND_COOLDOWN / 1000,
        })
    } catch (err) {
        console.error(err)
        return res.status(500).json({ error: 'Server error' })
    }
})

// ---------- ПОДПИСКА НА РАССЫЛКУ ----------
const subscribeHits = new Map()

// не больше 5 попыток в минуту с одного адреса (защита от спама)
function tooManySubscribes(ip) {
    const now = Date.now()
    const recent = (subscribeHits.get(ip) ?? []).filter(t => now - t < 60_000)
    recent.push(now)
    subscribeHits.set(ip, recent)
    return recent.length > 5
}

app.post('/api/subscribe', (req, res) => {
    if (tooManySubscribes(req.ip)) {
        return res.status(429).json({ error: 'Too many attempts. Try again in a minute' })
    }

    const email = String(req.body.email ?? '').trim().toLowerCase()

    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'Enter a valid email' })
    }

    // Если адрес уже есть, ошибку не показываем: ответ одинаковый
    db.prepare(
        'INSERT OR IGNORE INTO newsletter_subscribers (email, created_at) VALUES (?, ?)'
    ).run(email, Date.now())

    return res.json({ ok: true })
})
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body

        if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
            return res.status(400).json({ error: 'Fill in all fields' })
        }

        const cleanEmail = email.trim().toLowerCase()

        const user = db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail)

        const passwordOk = user ? await bcrypt.compare(password, user.password_hash) : false

        if (!passwordOk) {
            return res.status(401).json({ error: 'Wrong email or password' })
        }

        const token = randomBytes(32).toString('hex')
        const week = 7 * 24 * 60 * 60 * 1000

        db.prepare(
            'INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)'
        ).run(token, user.id, Date.now() + week)

        res.cookie('session', token, { httpOnly: true, sameSite: 'lax', maxAge: week })

        return res.json({
            ok: true,
            user: { id: user.id, name: user.name, email: user.email },
        })
    } catch (err) {
        console.error(err)
        return res.status(500).json({ error: 'Server error' })
    }
})
function getSessionUser(req) {
    const token = req.cookies.session
    if (!token) return null

    const session = db.prepare('SELECT * FROM sessions WHERE token = ?').get(token)
    if (!session) return null

    if (Date.now() > session.expires_at) {
        db.prepare('DELETE FROM sessions WHERE token = ?').run(token)
        return null
    }

    return db.prepare('SELECT id, name, email FROM users WHERE id = ?').get(session.user_id) ?? null
}

app.get('/api/me', (req, res) => {
    const user = getSessionUser(req)

    if (!user) {
        return res.status(401).json({ error: 'Not logged in' })
    }

    return res.json({ ok: true, user })
})


function requireUser(req, res) {
    const user = getSessionUser(req)
    if (!user) {
        res.status(401).json({ error: 'Not logged in' })
        return null
    }
    return user
}

function getCart(userId) {
    return db.prepare(
        'SELECT product_id AS productId, quantity FROM cart_items WHERE user_id = ? ORDER BY rowid'
    ).all(userId)
}

function parseQuantity(value) {
    const n = Number(value)
    return Number.isInteger(n) && n >= 1 && n <= 99 ? n : null
}


app.get('/api/cart', (req, res) => {
    const user = requireUser(req, res)
    if (!user) return
    return res.json({ ok: true, items: getCart(user.id) })
})


app.post('/api/cart', (req, res) => {
    const user = requireUser(req, res)
    if (!user) return

    const productId = String(req.body.productId ?? '').trim()
    const quantity = parseQuantity(req.body.quantity ?? 1)

    if (!productId || productId.length > 100 || !quantity) {
        return res.status(400).json({ error: 'Invalid product or quantity' })
    }

    db.prepare(`
        INSERT INTO cart_items (user_id, product_id, quantity)
        VALUES (?, ?, ?)
        ON CONFLICT(user_id, product_id)
        DO UPDATE SET quantity = MIN(quantity + excluded.quantity, 99)
    `).run(user.id, productId, quantity)

    return res.json({ ok: true, items: getCart(user.id) })
})


app.patch('/api/cart/:productId', (req, res) => {
    const user = requireUser(req, res)
    if (!user) return

    const productId = req.params.productId
    const n = Number(req.body.quantity)

    if (!Number.isInteger(n) || n > 99) {
        return res.status(400).json({ error: 'Invalid quantity' })
    }

    if (n <= 0) {
        db.prepare('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?')
            .run(user.id, productId)
    } else {
        db.prepare('UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?')
            .run(n, user.id, productId)
    }

    return res.json({ ok: true, items: getCart(user.id) })
})


app.delete('/api/cart/:productId', (req, res) => {
    const user = requireUser(req, res)
    if (!user) return

    db.prepare('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?')
        .run(user.id, req.params.productId)

    return res.json({ ok: true, items: getCart(user.id) })
})


app.delete('/api/cart', (req, res) => {
    const user = requireUser(req, res)
    if (!user) return

    db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(user.id)
    return res.json({ ok: true, items: [] })
})

// ---------- ВХОД ЧЕРЕЗ GOOGLE / APPLE / TELEGRAM ----------

// Создаёт сессию и ставит cookie (так же, как обычный вход)
function startSession(res, userId) {
    const token = randomBytes(32).toString('hex')
    const week = 7 * 24 * 60 * 60 * 1000

    db.prepare(
        'INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)'
    ).run(token, userId, Date.now() + week)

    res.cookie('session', token, { httpOnly: true, sameSite: 'lax', maxAge: week })
}

// Находит пользователя по соцсети или создаёт нового.
// Возвращает null, если такой email уже занят, а провайдер его не подтвердил.
function findOrCreateSocialUser({ provider, providerId, email, emailVerified, name }) {
    // 1. Эту соцсеть уже подключали
    const linked = db.prepare(
        'SELECT user_id FROM social_accounts WHERE provider = ? AND provider_user_id = ?'
    ).get(provider, providerId)

    if (linked) {
        return db.prepare('SELECT id, name, email FROM users WHERE id = ?').get(linked.user_id) ?? null
    }

    // 2. Есть аккаунт с таким email: подключаем, но ТОЛЬКО если провайдер подтвердил email
    //    (иначе можно было бы захватить чужой аккаунт)
    let user = null
    if (email) {
        const existing = db.prepare('SELECT id, name, email FROM users WHERE email = ?').get(email)
        if (existing) {
            if (!emailVerified) return null
            user = existing
        }
    }

    // 3. Новый пользователь (у Telegram email нет, поэтому ставим служебный адрес)
    if (!user) {
        const finalName = (name || '').trim().slice(0, 80) || 'Customer'
        const finalEmail = email || `${provider}_${providerId}@users.invalid`

        // пароля нет: хэш, которому не соответствует никакой пароль
        const result = db.prepare(
            'INSERT INTO users (name, email, phone, password_hash) VALUES (?, ?, ?, ?)'
        ).run(finalName, finalEmail, '', '!' + randomBytes(16).toString('hex'))

        user = { id: Number(result.lastInsertRowid), name: finalName, email: finalEmail }
    }

    db.prepare(
        'INSERT OR IGNORE INTO social_accounts (provider, provider_user_id, user_id) VALUES (?, ?, ?)'
    ).run(provider, providerId, user.id)

    return user
}

const EMAIL_TAKEN = 'This email is already registered. Sign in with your password'

// ----- Google -----
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)

app.post('/api/auth/google', async (req, res) => {
    try {
        if (!process.env.GOOGLE_CLIENT_ID) {
            return res.status(503).json({ error: 'Google sign-in is not set up yet' })
        }

        const ticket = await googleClient.verifyIdToken({
            idToken: String(req.body.credential ?? ''),
            audience: process.env.GOOGLE_CLIENT_ID,
        })
        const p = ticket.getPayload()

        const user = findOrCreateSocialUser({
            provider: 'google',
            providerId: p.sub,
            email: p.email ? p.email.toLowerCase() : null,
            emailVerified: p.email_verified === true,
            name: p.name || p.given_name,
        })

        if (!user) return res.status(409).json({ error: EMAIL_TAKEN })

        startSession(res, user.id)
        return res.json({ ok: true, user })
    } catch (err) {
        console.error('Google auth error:', err.message)
        return res.status(401).json({ error: 'Google sign-in failed' })
    }
})

// ----- Apple -----
const appleKeys = createRemoteJWKSet(new URL('https://appleid.apple.com/auth/keys'))

app.post('/api/auth/apple', async (req, res) => {
    try {
        const clientId = process.env.APPLE_CLIENT_ID
        if (!clientId) {
            return res.status(503).json({ error: 'Apple sign-in is not set up yet' })
        }

        const { payload } = await jwtVerify(String(req.body.idToken ?? ''), appleKeys, {
            issuer: 'https://appleid.apple.com',
            audience: clientId,
        })

        const user = findOrCreateSocialUser({
            provider: 'apple',
            providerId: String(payload.sub),
            email: payload.email ? String(payload.email).toLowerCase() : null,
            emailVerified: payload.email_verified === true || payload.email_verified === 'true',
            name: String(req.body.name ?? ''),   // Apple присылает имя только при первом входе
        })

        if (!user) return res.status(409).json({ error: EMAIL_TAKEN })

        startSession(res, user.id)
        return res.json({ ok: true, user })
    } catch (err) {
        console.error('Apple auth error:', err.message)
        return res.status(401).json({ error: 'Apple sign-in failed' })
    }
})

// ----- Telegram -----
app.post('/api/auth/telegram', (req, res) => {
    const botToken = process.env.TELEGRAM_BOT_TOKEN
    if (!botToken) {
        return res.status(503).json({ error: 'Telegram sign-in is not set up yet' })
    }

    const data = req.body && typeof req.body === 'object' ? { ...req.body } : {}
    const hash = String(data.hash ?? '')
    delete data.hash

    // Проверка подписи Telegram: HMAC-SHA256 от отсортированных полей, ключ = SHA256(токен бота)
    const checkString = Object.keys(data)
        .sort()
        .map(key => `${key}=${data[key]}`)
        .join('\n')

    const secret = createHash('sha256').update(botToken).digest()
    const expected = createHmac('sha256', secret).update(checkString).digest('hex')

    const a = Buffer.from(expected)
    const b = Buffer.from(hash)
    const signatureOk = a.length === b.length && timingSafeEqual(a, b)

    // данные не старше суток
    const fresh = Date.now() / 1000 - Number(data.auth_date) < 86400

    if (!signatureOk || !fresh || !data.id) {
        return res.status(401).json({ error: 'Telegram sign-in failed' })
    }

    const user = findOrCreateSocialUser({
        provider: 'telegram',
        providerId: String(data.id),
        email: null,
        emailVerified: false,
        name: [data.first_name, data.last_name].filter(Boolean).join(' ') || data.username,
    })

    startSession(res, user.id)
    return res.json({ ok: true, user })
})

app.delete('/api/account', async (req, res) => {
    try {
        const user = getSessionUser(req)

        if (!user) {
            return res.status(401).json({ error: 'Not logged in' })
        }

        const { password } = req.body

        if (typeof password !== 'string' || !password) {
            return res.status(400).json({ error: 'Enter your password' })
        }

        const full = db.prepare(
            'SELECT password_hash FROM users WHERE id = ?'
        ).get(user.id)

        if (!full) {
            return res.status(404).json({ error: 'Account not found' })
        }

        const passwordOk = await bcrypt.compare(
            password,
            full.password_hash
        )

        if (!passwordOk) {
            return res.status(403).json({ error: 'Wrong password' })
        }

        // Удаляем связанные данные
        db.prepare('DELETE FROM social_accounts WHERE user_id = ?').run(user.id)
        db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(user.id)
        db.prepare('DELETE FROM sessions WHERE user_id = ?').run(user.id)
        db.prepare('DELETE FROM users WHERE id = ?').run(user.id)

        res.clearCookie('session')

        return res.json({ ok: true })

    } catch (err) {
        console.error('Account deletion error:', err)
        return res.status(500).json({ error: 'Server error' })
    }
})
app.post('/api/logout', (req, res) => {
    const token = req.cookies.session

    if (token) {
        db.prepare('DELETE FROM sessions WHERE token = ?').run(token)
    }

    res.clearCookie('session')
    return res.json({ ok: true })
})

const PORT = 3002

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})

