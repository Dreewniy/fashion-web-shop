import { Link } from 'react-router-dom'
import './Trousers.css'
import { categories } from '../Shop/ProductsData'

function TrousersWomen() {
    const trousers = categories.womentrousers

    return (
        <section className="women-trousers-page">
            <header className="women-trousers-head">
                <h1>TROUSERS</h1>
                <p>Women's trousers collection</p>
                <p>Free delivery on orders over $100</p>
            </header>

            <div className="women-trousers-grid">
                {trousers.map((CardTrousers, index) => {
                    return (
                        <div
                            className="women-trousers-card"
                            key={CardTrousers.id}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <Link
                                to={`/shop/womentrousers/${CardTrousers.id}`}
                                className="women-trousers-photo"
                            >
                                <img
                                    src={CardTrousers.img}
                                    alt={CardTrousers.text}
                                />
                            </Link>

                            <h4>{CardTrousers.text}</h4>
                            <p>{CardTrousers.subtitle}</p>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default TrousersWomen