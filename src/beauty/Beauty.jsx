import { useState } from 'react'
import './Beauty.css'
import { beautyCategories, allBeauty } from './Beauty'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import {  useNavigate } from 'react-router-dom'
import { CartContextUsers } from '../context/CartContextUsers'    // поправьте путь под свой проект




async function handleAdd(item) {
    const result = await addToCart(item.id, 1)
    if (result.needLogin) navigate('/login')

const { addToCart } = useContext(CartContextUsers)
const navigate = useNavigate()

}
const TABS = [
    { key: 'all',  label: 'SHOW ALL' },
    { key: 'hair', label: 'HAIR' },
    { key: 'body', label: 'BODY' },
    { key: 'face', label: 'FACE' },
]

function Beauty() {
    const [active, setActive] = useState('all')

    const items = active === 'all' ? allBeauty : beautyCategories[active]

    return (
        <section className="bt">
            <header className="bt__head">
                <h1 className="bt__title">Catalog</h1>
                <p className="bt__count">{items.length} products</p>
            </header>

            <ul className="bt__tabs">
                {TABS.map((tab) => (
                    <li
                        key={tab.key}
                        className={tab.key === active ? 'bt__tab bt__tab--active' : 'bt__tab'}
                        onClick={() => setActive(tab.key)}
                    >
                        {tab.label}
                    </li>
                ))}
            </ul>

            <div className="bt__grid">
                {items.map((item) => (
                    <div className="bt-card" key={item.id}>
                        <span className="bt-card__label">BEST SELLER</span>
                        <div className="bt-card__img">
                            <Link to={`/beauty/${item.category}/${item.id}`}>
                            <img src={item.img} alt={item.text} />
                            </Link>
                            <button className="bt-card__btn" onClick={() => handleAdd(item)}>
    ADD TO CART
</button>
                        </div>

                        <div className="bt-card__info">
                            <span className="bt-card__name">{item.text}</span>
                            <span className="bt-card__cost">{item.cost}</span>
                        </div>
                        <span className="bt-card__ml">{item.ml.join(' / ')} ml</span>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Beauty