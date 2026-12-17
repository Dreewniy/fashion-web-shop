import { Link } from 'react-router-dom'
import WomenLongSleeveData from './LongeSleeve'
import './LongeSleeve.css'
import { categories } from '../Shop/ProductsData'

function WomenLongSleeve() {
    return (
        <section className="women-longsleeve-page">
            <header className="women-longsleeve-head">
                <h1>LONG SLEEVE</h1>
                <p>Women's long sleeve collection</p>
                <p>Free delivery on orders over $100</p>
            </header>

            <div className="women-longsleeve-grid">
                {WomenLongSleeveData.map((item, index) => {
                    return (
                        <div
                            className="women-longsleeve-card"
                            key={index}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <Link
                                to={`/shop/womenlongsleeve/${categories.womenlongsleeve[index].id}`}
                                className="women-longsleeve-photo"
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

export default WomenLongSleeve