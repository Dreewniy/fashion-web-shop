import { useState } from 'react'
import { Link } from 'react-router-dom'
import { request } from '../context/LoginContext'
import './footer.css'

// Ссылки на соцсети: пока "#", пришлите настоящие и подставим
const SOCIALS = [
    {
        name: 'Instagram',
        href: '#',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                 strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
        ),
    },
    {
        name: 'X',
        href: '#',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        name: 'YouTube',
        href: '#',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                 strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
            </svg>
        ),
    },
    {
        name: 'TikTok',
        href: '#',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
            </svg>
        ),
    },
]

// Страниц с этими адресами пока нет: они откроются пустыми.
const SHOP_LINKS = [
    { label: 'All Products', to: '/all-products' },
    { label: 'New Arrivals', to: '/new-arrivals' },
    { label: 'Best Sellers', to: '/best-sellers' },
    { label: 'Shoes', to: '/shoes' },
    { label: 'Beauty', to: '/beauty' },
    { label: 'Accessories', to: '/accessories' },
]

const CARE_LINKS = [
    { label: 'Contact Us', to: '/contact' },
    { label: 'Shipping & Delivery', to: '/shipping' },
    { label: 'Returns & Exchanges', to: '/returns' },
    { label: 'FAQs', to: '/faqs' },
    { label: 'Track Your Order', to: '/track-order' },
]

function Footer() {
    const [email, setEmail] = useState('')
    const [status, setStatus] = useState('')       // '' | 'sending' | 'done' | 'error'
    const [errorText, setErrorText] = useState('')

    // Подписка: отправляем адрес на сервер (POST /api/subscribe)
    async function handleSubscribe(e) {
        e.preventDefault()

        // защита от повторного нажатия, пока запрос идёт
        if (!email.trim() || status === 'sending') return

        setStatus('sending')
        setErrorText('')

        const result = await request('POST', '/api/subscribe', { email })

        if (!result.ok) {
            setErrorText(result.error || 'Something went wrong')
            setStatus('error')
            return
        }

        setEmail('')
        setStatus('done')
    }

    return (
        <footer className="ft">
            <div className="ft__grid">

                {/* Логотип, слоган, соцсети */}
                <div className="ft__brand">
                    <Link to="/" className="ft__logo">SAKO</Link>
                    <p className="ft__tagline">Fashion that moves with you.</p>

                    <div className="ft__socials">
                        {SOCIALS.map(social => (
                            <a
                                key={social.name}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.name}
                                onClick={e => {
                                    if (social.href === '#') e.preventDefault()
                                }}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Колонка Shop */}
                <nav className="ft__col" aria-label="Shop">
                    <h4>Shop</h4>
                    <ul>
                        {SHOP_LINKS.map(link => (
                            <li key={link.to}>
                                <Link to={link.to}>{link.label}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Колонка Customer Care */}
                <nav className="ft__col" aria-label="Customer Care">
                    <h4>Customer Care</h4>
                    <ul>
                        {CARE_LINKS.map(link => (
                            <li key={link.to}>
                                <Link to={link.to}>{link.label}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Подписка на рассылку */}
                <div className="ft__news">
                    <h4>Join Our Newsletter</h4>
                    <p>
                        Be the first to know about new arrivals,
                        exclusive offers and style updates.
                    </p>

                    <form className="ft__form" onSubmit={handleSubscribe}>
                        <input
                            type="email"
                            placeholder="Your email address"
                            aria-label="Your email address"
                            value={email}
                            onChange={e => {
                                setEmail(e.target.value)
                                setStatus('')
                            }}
                            required
                        />
                        <button
                            type="submit"
                            aria-label="Subscribe"
                            disabled={status === 'sending'}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                                 stroke="currentColor" strokeWidth="1.8"
                                 strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </button>
                    </form>

                    {status === 'done' && (
                        <p className="ft__thanks" role="status">Thank you for subscribing!</p>
                    )}

                    {status === 'error' && (
                        <p className="ft__thanks" role="alert">{errorText}</p>
                    )}
                </div>

            </div>

            {/* Нижняя строка */}
            <div className="ft__bottom">
                <p>© {new Date().getFullYear()} SAKO. All rights reserved.</p>

                <div className="ft__legal">
                    <Link to="/privacy">Privacy Policy</Link>
                    <Link to="/terms">Terms & Conditions</Link>
                </div>
            </div>
        </footer>
    )
}

export default Footer