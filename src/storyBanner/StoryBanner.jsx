import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './StoryBanner.css'

// ГЛАВНАЯ КАРТИНКА: чтобы поменять фото, замените только эту строку.
// Подойдёт любой файл из assets, например '../assets/fashionImg2.png'
import bannerImg from '../assets/fashionImg4.png'

// Тексты блока. Меняйте здесь.
const CONTENT = {
    eyebrow: 'The SAKO story',
    title: 'More Than Just Clothes',
    text: 'SAKO is about community, creativity and self-expression. We create timeless pieces for those who move differently.',
    button: 'Learn More',
    to: '/about',   // страницы пока нет: откроется пустой
}

function StoryBanner() {
    const ref = useRef(null)
    const [seen, setSeen] = useState(false)

    // Блок плавно появляется, когда до него докрутили
    useEffect(() => {
        const node = ref.current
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
        }, { threshold: 0.2 })

        observer.observe(node)
        return () => observer.disconnect()
    }, [])

    return (
        <section className={seen ? 'sb is-in' : 'sb'} ref={ref}>

            <div className="sb__photo">
                <img src={bannerImg} alt="" loading="lazy" />
            </div>

            <div className="sb__panel">
                <div className="sb__content">
                    <p className="sb__eyebrow">{CONTENT.eyebrow}</p>
                    <h2 className="sb__title">{CONTENT.title}</h2>
                    <p className="sb__text">{CONTENT.text}</p>

                    <Link to={CONTENT.to} className="sb__btn">
                        {CONTENT.button}
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>
            </div>

        </section>
    )
}

export default StoryBanner