
import './MenImg.css'
import cloths from './Menimg'
import { Link } from 'react-router-dom'

function MenImg() {
    return (
        <section className="cloths">
            {cloths.map((clothsCard, index) => (
                <div
                    className="cloths__card"
                    key={clothsCard.link || index}
                    style={{ animationDelay: `${index * 0.25}s` }}
                >
                    <Link to={clothsCard.link}>
                        <img
                            src={clothsCard.img}
                            alt={clothsCard.text}
                        />
                        <h3>{clothsCard.text}</h3>
                    </Link>
                </div>
            ))}
        </section>
    )
}

export default MenImg
