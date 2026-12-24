import { useContext, useEffect, useRef, useState } from 'react'
import { AuthContext } from '../context/LoginContext'
import './SocialLogin.css'
import telegramIcon from '../assets/icons/telegram.png'

const GOOGLE_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID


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

function SocialLogin({ onSuccess }) {
    const { socialSignIn } = useContext(AuthContext)
    const [error, setError] = useState('')
    const googleRef = useRef(null)

    // Отправка данных на сервер
    async function finish(provider, payload) {
        setError('')

        const result = await socialSignIn(provider, payload)

        if (!result.ok) {
            setError(result.error || 'Sign-in failed')
            return
        }

        onSuccess?.()
    }

    const finishRef = useRef(finish)
    useEffect(() => {
        finishRef.current = finish
    })

    // ---------- Google ----------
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

    // ---------- Telegram ----------
    // скрипт грузим заранее, чтобы браузер не заблокировал окно
   
function handleTelegram() {
    window.location.href = '/api/auth/telegram/start'
}

    return (
        <div className="social">
            {GOOGLE_ID && <div className="social__widget" ref={googleRef} />}

            <button type="button" className="social__btn" onClick={handleTelegram}>
    <img src={telegramIcon} alt="" />
    Continue with Telegram
</button>

            {error && <p className="auth__error" role="alert">{error}</p>}

            <div className="social__or"><span>or use email</span></div>
        </div>
    )
}

export default SocialLogin