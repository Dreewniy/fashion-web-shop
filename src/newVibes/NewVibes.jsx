import Bestseller from '../components/Bestseller';
import { models } from '../Shop/ModelData';
import './newVibes.css';
import { Link } from 'react-router-dom';

function NewVibes() {
    const onMove = (e) => {
        const wrap = e.currentTarget;
        const r = wrap.getBoundingClientRect();

        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;

        wrap.style.setProperty('--mx', x.toFixed(3));
        wrap.style.setProperty('--my', y.toFixed(3));
    };

    const onLeave = (e) => {
        e.currentTarget.style.setProperty('--mx', 0);
        e.currentTarget.style.setProperty('--my', 0);
    };

    return (
        <section className="newVibes">
            <div className="newVibes__header">
                <span>DISCOVER YOUR STYLE</span>
                <h2>NEW COLLECTION</h2>
                <p>Fresh looks. New energy. Your style.</p>
            </div>

            <div className="newVibes__grid">
                {models.map((item, index) => (
                    <div className="newVibes__card" key={item.id}>
                        <Link to={`/models/${item.category}/${item.id}`}>
                            <div
                                className="newVibes__image-wrapper"
                                onMouseMove={onMove}
                                onMouseLeave={onLeave}
                            >
                                <img
                                    className="newVibes__image"
                                    src={item.img}
                                    alt={`New Vibe ${index + 1}`}
                                />
                                 <div className="newVibes__text">
                            <h3>{item.title}</h3>
                        </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
            <Bestseller/>
        </section>
    );
}

export default NewVibes;