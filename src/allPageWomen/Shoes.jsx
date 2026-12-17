import { Link } from 'react-router-dom'
import './Shoes.css'
import WomenShoesData from './Shoes';
import { categories } from '../Shop/ProductsData';

function WomenShoes() {
    return (
        <section className="women-shoes-page">
            <header className="women-shoes-head">
                <h1>SHOES</h1>
                <p>Women's shoes collection</p>
                <p>Free delivery on orders over $100</p>
            </header>

            <div className="women-shoes-grid">
                {WomenShoesData.map((CardShoes, index) => {
                    return (
                        <div
                            className="women-shoes-card"
                            key={index}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <Link to={`/shop/womenshoes/${categories.womenshoes[index].id}`} className="women-shoes-photo">
                                <img src={CardShoes.img} alt={CardShoes.text} />
                            </Link>
                            <h4>{CardShoes.text}</h4>
                            <p>{CardShoes.subtitle}</p>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default WomenShoes;