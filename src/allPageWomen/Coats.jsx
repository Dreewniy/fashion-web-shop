import { Link } from 'react-router-dom'
import WomenCoatsData from './Coats'
import './Coats.css'
import { categories } from '../Shop/ProductsData'

function WomenCoats() {
    return (
        <section className="women-coats-page">
            <header className="women-coats-head">
                <h1>COATS</h1>
                <p>Women's coats collection</p>
                <p>Free delivery on orders over $100</p>
            </header>

            <div className="women-coats-grid">
                {WomenCoatsData.map((item, index) => {
                    return (
                        <div
                            className="women-coats-card"
                            key={index}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <Link
                                to={`/shop/womencoats/${categories.womencoats[index].id}`}
                                className="women-coats-photo"
                            >
                                <img src={item.img} alt={item.text} />
                            </Link>
                            <h4>{item.text}</h4>
                            <p>{item.subtitle}</p>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default WomenCoats