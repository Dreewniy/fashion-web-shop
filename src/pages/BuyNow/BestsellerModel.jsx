import { Link, useNavigate, useParams } from 'react-router-dom';
import { bestsellerProducts } from '../../data/bestsellerData';
import './BestsellerModel.css';

function BestsellerModel() {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = bestsellerProducts.find((p) => p.modelId === id);

    if (!product) return <p>Модель не найдена</p>;

    return (
        <main className="bestseller-model-page">
            <button className="bestseller-model-back" onClick={() => navigate(-1)}>
                ← BACK
            </button>

            <div className="bestseller-model-layout">
                <div className="bestseller-model-items">
                    {product.items.map((item) => (
                        <Link
                            to={`/shop/bestseller/${item.id}`}
                            className="bestseller-model-item"
                            key={item.id}
                        >
                            <img src={item.img} alt={item.name} />

                            <div className="bestseller-model-caption">
                                <span>{item.name}</span>
                                <span>{item.text1}</span>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="bestseller-model-info">
                    <span>{product.category}</span>
                    <h1>{product.name}</h1>
                    <p>{product.items[0]?.text}</p>
                </div>
            </div>
        </main>
    );
}

export default BestsellerModel;