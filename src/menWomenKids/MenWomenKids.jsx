import './MenWomenKids.css';
import MenWomenKidsData from './MenWomenKidsData';
import { Link } from 'react-router-dom';
import img2 from '../assets/img2.png';
import { useEffect } from 'react';
import { animate, onScroll } from 'animejs';

function MenWomenKids() {
    useEffect(() => {
        animate('.card', {
            translateY: -200,
            scale: 1.35,
            autoplay: onScroll({
                sync: 0.05,
            })
        });

        animate('.category-info', {
            translateY: -120,
            autoplay: onScroll({
                sync: 0.05,
            })
        });

        animate('.background-image', {
            translateY: -120,
            autoplay: onScroll({
                sync: 0.05,
            })
        });
    }, []);

    return (
        <section className="men-women-kids">
            <img className="background-image" src={img2} alt="" />

            {MenWomenKidsData.map((Card) => {
                return (
                    <div className="card" key={Card.id}>
                        <img src={Card.img} alt={Card.title} />

                        <div className="category-info">
                            <h2>{Card.title}</h2>
                            <p>{Card.subtitle}</p>

                            <Link className="shop-link" to={Card.link}>
                                <span>{Card.text.replace(' >', '')}</span>
                                <span className="arrow">›</span>
                            </Link>
                        </div>
                    </div>
                );
            })}
        </section>
    );
}

export default MenWomenKids;