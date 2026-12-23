import { Link } from 'react-router-dom';
import { bestsellerProducts } from '../../data/bestsellerData';
import './BuyNow.css';

function BuyNow() {
    return (
        <main className="buy-now-page">
            <div className="buy-now-container">

                <div className="buy-now-header">
                    <span className="buy-now-subtitle">SAKO COLLECTION</span>
                    <h1>BESTSELLER</h1>
                    <p>Discover the pieces everyone is talking about.</p>
                </div>

                <section className="buy-now-grid">
                    {bestsellerProducts.map((product) => (
                        <Link
                            to={`/bestseller/${product.category}/${product.modelId}`}
                            className="buy-now-card"
                            key={product.id}
                        >
                            <div className="buy-now-image">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    loading="lazy"
                                />

                                <span className="buy-now-view">
                                    VIEW MODEL <span>↗</span>
                                </span>
                            </div>

                            <div className="buy-now-info">
                                <h2>{product.name}</h2>
                                <span>{product.price}</span>
                            </div>
                        </Link>
                    ))}
                </section>

                <div className="buy-now-footer">
                    <span>SAKO — STYLE THAT MOVES WITH YOU</span>
                </div>

            </div>
        </main>
    );
}

export default BuyNow;