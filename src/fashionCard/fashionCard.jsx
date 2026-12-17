import { useEffect } from "react";
import FashionAllCards from "./FashionAllCards";
import { animate } from "animejs";

function FashionCard() {

    useEffect(() => {

        const cards = document.querySelectorAll(".fashion-card");

        const observers = [];

        cards.forEach((card, index) => {

            const isLeft = index % 2 === 0;

            const observer = new IntersectionObserver(
                (entries) => {

                    const entry = entries[0];

                    if (entry.isIntersecting) {

                        // При скролле вниз/появлении
                        animate(card, {
                            translateX: 0,
                            opacity: 1,
                            duration: 1400,
                            ease: "out(3)",
                        });

                    } else {

                        // Когда карточка уходит из экрана
                        animate(card, {
                            translateX: isLeft ? -50 : 50,
                            opacity: 0,
                            duration: 1000,
                            ease: "out(3)",
                        });

                    }

                },
                {
                    threshold: 0.25,
                }
            );

            observer.observe(card);
            observers.push(observer);

        });

        return () => {

            observers.forEach((observer) => {
                observer.disconnect();
            });

        };

    }, []);


    return (
        <section className="AllFashionCards">

            {FashionAllCards.map((newcard) => {

                return (
                    <div
                        className="fashion-card"
                        key={newcard.id}
                    >
                        <div className="allTexts">
                            <p>{newcard.number}</p>
                            <h2>{newcard.text}</h2>
                            <p>{newcard.text2}</p>
                        </div>
                        <div className="allImgs">
                             <img src={newcard.img} />
                        <img src={newcard.img1} />
                        <img src={newcard.img2} />
                        <img src={newcard.img3} />
                        <img src={newcard.img4} />
                        </div>

                    </div>
                );

            })}

        </section>
    );
}

export default FashionCard;