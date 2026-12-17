import { useState } from 'react'
import './WomenImg.css'
import { Link } from 'react-router-dom'
import WomenPage from './WomenImg'

function WomenImg() {
    const [loaded, setLoaded] = useState({})

    const handleLoad = (key) => {
        setLoaded((prev) => ({ ...prev, [key]: true }))
    }

    return (
        <section>
            {WomenPage.map((card, index) => {
                const key = card.link || index
                return (
                    <div
                        className={`girl_coats_card ${loaded[key] ? 'loaded' : ''}`}
                        key={key}
                    >
                        <Link to={card.link}>
                            <img
                                src={card.img}
                                alt={card.text}
                                style={{ objectPosition: card.position || 'center top' }}
                                onLoad={() => handleLoad(key)}
                                ref={(el) => {
                                    if (el && el.complete && !loaded[key]) handleLoad(key)
                                }}
                            />
                        </Link>
                        <h3>{card.text}</h3>
                    </div>
                )
            })}
        </section>
    )
}

export default WomenImg;