import express from 'express'
import cors from 'cors'
import db from './db.js'
import bcrypt from 'bcryptjs'
import cookieParser from 'cookie-parser'
import { randomInt, randomBytes } from 'node:crypto'
import nodemailer from 'nodemailer'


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

console.log('GMAIL_USER =', process.env.GMAIL_USER)
console.log('PASSWORD LENGTH =', process.env.GMAIL_APP_PASSWORD?.length)

transporter.verify()
    .then(() => console.log('Gmail OK'))
    .catch(err => console.error('Gmail ERROR:', err.message))

async function sendCodeEmail(email, code) {
    console.log('Code for', email, ':', code)
    await transporter.sendMail({
        from: `"SAKO" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: 'Your SAKO verification code',
        text: `Your code: ${code}\nIt expires in 5 minutes.`,
        html: `<p>Your verification code:</p>
               <h2 style="letter-spacing:4px">${code}</h2>
               <p>It expires in 5 minutes.</p>`,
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
// Кто сейчас вошёл
app.get('/api/me', (req, res) => {
    const user = getSessionUser(req)

    if (!user) {
        return res.status(401).json({ error: 'Not logged in' })
    }

    return res.json({ ok: true, user })
})

// ---------- КОРЗИНА ----------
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

// Получить корзину
app.get('/api/cart', (req, res) => {
    const user = requireUser(req, res)
    if (!user) return
    return res.json({ ok: true, items: getCart(user.id) })
})

// Добавить товар (если уже есть, количество увеличится)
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

// Задать точное количество (0 или меньше удаляет товар)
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

// Удалить один товар
app.delete('/api/cart/:productId', (req, res) => {
    const user = requireUser(req, res)
    if (!user) return

    db.prepare('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?')
        .run(user.id, req.params.productId)

    return res.json({ ok: true, items: getCart(user.id) })
})

// Очистить корзину
app.delete('/api/cart', (req, res) => {
    const user = requireUser(req, res)
    if (!user) return

    db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(user.id)
    return res.json({ ok: true, items: [] })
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

        const full = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(user.id)
        const passwordOk = await bcrypt.compare(password, full.password_hash)

        if (!passwordOk) {
            return res.status(403).json({ error: 'Wrong password' })
        }

        db.prepare('DELETE FROM sessions WHERE user_id = ?').run(user.id)
        db.prepare('DELETE FROM users WHERE id = ?').run(user.id)

        res.clearCookie('session')
        return res.json({ ok: true })
    } catch (err) {
        console.error(err)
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

