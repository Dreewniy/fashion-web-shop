import { useContext, useEffect, useRef, useState } from 'react'
import { AuthContext } from '../context/LoginContext'
import './SocialLogin.css'

// Эти значения лежат в .env фронтенда (раздел 7). Это публичные идентификаторы, не секреты.
const GOOGLE_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID
const TELEGRAM_BOT = import.meta.env.VITE_TELEGRAM_BOT
const APPLE_ID = import.meta.env.VITE_APPLE_CLIENT_ID
const APPLE_REDIRECT = import.meta.env.VITE_APPLE_REDIRECT_URI

// Подключает внешний скрипт один раз
function loadScript(src) {
    return new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`)

        if (existing) {
            if (existing.dataset.loaded) resolve()
            else existing.addEventListener('load', resolve)
            return
        }

        const script = document.createElement('script')
        script.src = src
        script.async = true
        script.onload = () => {
            script.dataset.loaded = '1'
            resolve()
        }
        script.onerror = reject
        document.head.appendChild(script)
    })
}

function SocialButton({ label, onClick }) {
    return (
        <button type="button" className="social__btn" onClick={onClick}>
            {label}
        </button>
    )
}

function SocialLogin({ onSuccess }) {
    const { socialSignIn } = useContext(AuthContext)
    const [error, setError] = useState('')

    const googleRef = useRef(null)
    const telegramRef = useRef(null)

    // Отправка данных на сервер. Общая для всех трёх способов.
    async function finish(provider, payload) {
        setError('')

        const result = await socialSignIn(provider, payload)

        if (!result.ok) {
            setError(result.error || 'Sign-in failed')
            return
        }

        onSuccess?.()
    }

    // Скрипты Google и Telegram вызывают обработчик позже: даём им всегда свежую версию
    const finishRef = useRef(finish)
    useEffect(() => {
        finishRef.current = finish
    })

    function notReady(name) {
        setError(`${name} sign-in is not set up yet`)
    }

    // ---------- Google: официальная кнопка ----------
    useEffect(() => {
        if (!GOOGLE_ID || !googleRef.current) return

        let cancelled = false

        loadScript('https://accounts.google.com/gsi/client')
            .then(() => {
                if (cancelled || !window.google || !googleRef.current) return

                window.google.accounts.id.initialize({
                    client_id: GOOGLE_ID,
                    callback: response => finishRef.current('google', { credential: response.credential }),
                })

                const width = Math.max(200, Math.min(400, googleRef.current.offsetWidth || 320))

                window.google.accounts.id.renderButton(googleRef.current, {
                    type: 'standard',
                    theme: 'outline',
                    size: 'large',
                    text: 'continue_with',
                    shape: 'rectangular',
                    logo_alignment: 'center',
                    width,
                })
            })
            .catch(() => setError('Could not load Google sign-in'))

        return () => { cancelled = true }
    }, [])

    // ---------- Telegram: официальный виджет ----------
    useEffect(() => {
        if (!TELEGRAM_BOT || !telegramRef.current) return

        const box = telegramRef.current

        window.onTelegramAuth = user => finishRef.current('telegram', user)

        const script = document.createElement('script')
        script.src = 'https://telegram.org/js/telegram-widget.js?22'
        script.async = true
        script.setAttribute('data-telegram-login', TELEGRAM_BOT)
        script.setAttribute('data-size', 'large')
        script.setAttribute('data-radius', '0')
        script.setAttribute('data-userpic', 'false')
        script.setAttribute('data-onauth', 'onTelegramAuth(user)')
        box.appendChild(script)

        return () => {
            box.innerHTML = ''
            delete window.onTelegramAuth
        }
    }, [])

    // ---------- Apple ----------
    async function handleApple() {
        if (!APPLE_ID || !APPLE_REDIRECT) {
            notReady('Apple')
            return
        }

        try {
            await loadScript('https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js')

            window.AppleID.auth.init({
                clientId: APPLE_ID,
                scope: 'name email',
                redirectURI: APPLE_REDIRECT,
                usePopup: true,
            })

            const data = await window.AppleID.auth.signIn()

            const idToken = data?.authorization?.id_token
            const name = [data?.user?.name?.firstName, data?.user?.name?.lastName]
                .filter(Boolean)
                .join(' ')

            if (idToken) await finish('apple', { idToken, name })
        } catch (err) {
            // закрытое окно входа ошибкой не считаем
            if (err?.error !== 'popup_closed_by_user') {
                setError('Apple sign-in failed')
            }
        }
    }

    return (
        <div className="social">

            {GOOGLE_ID
                ? <div className="social__widget" ref={googleRef} />
                : <SocialButton label="Continue with Google" onClick={() => notReady('Google')} />}

            <SocialButton label="Continue with Apple" onClick={handleApple} />

            {TELEGRAM_BOT
                ? <div className="social__widget" ref={telegramRef} />
                : <SocialButton label="Continue with Telegram" onClick={() => notReady('Telegram')} />}

            {error && <p className="auth__error" role="alert">{error}</p>}

            <div className="social__or"><span>or use email</span></div>
        </div>
    )
}

export default SocialLogin