import { Link } from 'react-router-dom'
import KidsCoatsData from './Kids'
import './Kids.css'
import { categories } from '../Shop/ProductsData'

function KidsImg() {
    return (
        <section className="kids-page">
            <div className="kids-grid">
                {KidsCoatsData.map((item, index) => {
                    return (
                        <div
                            className="kids-card"
                            key={index}
                            style={{ animationDelay: `${index * 0.3}s` }}
                        >
                            <Link to={`/shop/kidscoatsdata/${categories.kidscoatsdata[index].id}`}>
                            <img src={item.img} alt={item.text} />
                            </Link>
                            <div className="kids-info">
                                <h3>{item.text}</h3>
                                <p>{item.subtitle}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default KidsImg