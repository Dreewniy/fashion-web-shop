import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { GROUPS } from './CategoryShowcaseData'
import './MenWomenKids.css'

function MenWomenKids() {
    const [active, setActive] = useState(GROUPS[0].key)  // выбранная вкладка
    const [seen, setSeen] = useState(false)              // секция уже показалась на экране
    const sectionRef = useRef(null)

    // Карточки появляются, когда секция доезжает до экрана при прокрутке
    useEffect(() => {
        const node = sectionRef.current
        if (!node) return

        if (!('IntersectionObserver' in window)) {
            setSeen(true)
            return
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setSeen(true)
                observer.disconnect()
            }
        }, { threshold: 0.15 })

        observer.observe(node)
        return () => observer.disconnect()
    }, [])

    const group = GROUPS.find(g => g.key === active) ?? GROUPS[0]

    // Ссылка "View All": берём ту, что уже была в старых данных (MEN / WOMEN / KIDS),
    // а если не нашли, то запасную из CategoryShowcaseData
    const allLink = group.allTo

    return (
        <section className="mwk" ref={sectionRef}>
            <div className="mwk__inner">

                {/* Заголовок */}
                <div className="mwk__head">
                    <div>
                        <p className="mwk__eyebrow">Shop by category</p>
                        <h2 className="mwk__title">Find Your Style</h2>
                    </div>

                    <Link to={allLink} className="mwk__all">
                        View All {group.label}
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>

                {/* Вкладки Men / Women / Kids */}
                <div className="mwk__tabs" role="tablist">
                    {GROUPS.map(item => (
                        <button
                            key={item.key}
                            type="button"
                            role="tab"
                            aria-selected={active === item.key}
                            className={active === item.key ? 'mwk__tab is-active' : 'mwk__tab'}
                            onClick={() => setActive(item.key)}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* Карточки подкатегорий. key=group.key перезапускает анимацию при смене вкладки */}
                <div
                    key={group.key}
                    className={[
                        'mwk__grid',
                        seen ? 'is-in' : '',
                        group.items.length === 1 ? 'mwk__grid--single' : '',
                    ].join(' ')}
                >
                    {group.items.map((item, i) => (
                        <Link
                            key={item.name}
                            to={item.to}
                            className="mwk-card"
                            style={{ '--i': i }}
                        >
                            <img src={item.img} alt={item.name} loading="lazy" />
                            <span className="mwk-card__shade" aria-hidden="true" />

                            <span className="mwk-card__text">
                                <span className="mwk-card__name">{item.name}</span>
                                <span className="mwk-card__cta">
                                    Shop Now <i aria-hidden="true">→</i>
                                </span>
                            </span>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default MenWomenKids