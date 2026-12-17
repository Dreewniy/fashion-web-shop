import './Sweaters.css'
import { Link } from 'react-router-dom'
import { categories } from '../Shop/ProductsData'
import WomenSweatersData from './Sweaters'

function WomenSweaters() {
    return (
        <section className="women-sweaters-page">
            <header className="women-sweaters-head">
                <h1>SWEATERS</h1>
                <p>Women's sweaters collection</p>
                <p>Free delivery on orders over $100</p>
            </header>

            <div className="women-sweaters-grid">
                {WomenSweatersData.map((item, index) => {
                    return (
                        <div
                            className="women-sweaters-card"
                            key={index}
                            style={{ animationDelay: `${index * 0.08}s` }}
                        >
                            <Link
                                to={`/shop/womensweaters/${categories.womensweaters[index].id}`}
                                className="women-sweaters-photo"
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

export default WomenSweaters