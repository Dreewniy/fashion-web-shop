import { Link } from 'react-router-dom'
import './Jeans.css'
import WomenJeansData from './Jeans';
import { categories } from '../Shop/ProductsData';
function JeansWomen() {
    return (
        <section className="women-jeans-page">
            <header className="women-jeans-head">
                <h1>JEANS</h1>
                <p>Women's jeans collection</p>
                <p>Free delivery on orders over $100</p>
            </header>

            <div className="women-jeans-grid">
                {WomenJeansData.map((CardJeans, index) => {
                    return (
                        <div
                            className="women-jeans-card"
                            key={index}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <Link to={`/shop/jeanswomen/${categories.jeanswomen[index].id}`} className="women-jeans-photo">
                                <img src={CardJeans.img} alt={CardJeans.text} />
                            </Link>
                            <h4>{CardJeans.text}</h4>
                            <p>{CardJeans.subtitle}</p>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default JeansWomen;