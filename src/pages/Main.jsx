import heroImage from '../assets/hero.png'
import searchIcon from '../assets/icons/search.png'
import userIcon from '../assets/icons/user.png'
import heartIcon from '../assets/icons/heart.png'
import parcelIcon from '../assets/icons/parcel.png';
import { Link } from 'react-router-dom';
import { useEffect, useState, useContext } from 'react';
import { animate, onScroll } from 'animejs';
import MenWomenKids from "../menWomenKids/MenWomenKids.jsx";
import NewVibes from "../newVibes/NewVibes.jsx";
import FashionCard from "../fashionCard/fashionCard.jsx";
import Footer from "../footer/footer.jsx";
import { CartContext } from '../context/CartContext.jsx';
import { FavoritesContext } from '../context/FavoritesContext.jsx';
import { CartContextUsers } from '../context/CartContextUsers.jsx';
function Hero(){
    const { totalCount } = useContext(CartContextUsers)
    const { cart } = useContext(CartContext)
    const { favorites } = useContext(FavoritesContext)
    const [menuOpen, setMenuOpen] = useState(false)

    // блокируем прокрутку, пока меню открыто
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [menuOpen])

    // закрытие по Escape
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [])

    useEffect(() => {
        animate('.hero-image-wrapper', {
            opacity: [0, 1],
            duration: 1200,
            ease: 'out(3)',
        });

        animate('.hero-title', {
            opacity: [0, 1],
            duration: 1000,
            delay: 200,
            ease: 'out(3)',
        });

        animate('.hero-description', {
            translateX: [-200, 0],
            opacity: [0, 1],
            duration: 800,
            delay: 400,
            ease: 'out(3)',
        });

        animate('.hero-bottom', {
            translateX: [-300, 0],
            opacity: [0, 1],
            duration: 600,
            delay: 400,
            ease: 'out(3)',
        });

        animate('.hero-actions', {
            translateX: [700, 0],
            opacity: [0, 1],
            duration: 600,
            delay: 400,
            ease: 'out(3)',
        });

        animate('.hero-categories', {
            translateX: [-500, 0],
            opacity: [0, 1],
            duration: 600,
            delay: 400,
            ease: 'out(3)',
        });

        animate('.new-collection', {
            translateX: [200, 0],
            opacity: [0, 1],
            duration: 600,
            delay: 400,
            ease: 'out(3)',
        });

        animate('.hero-image-wrapper', {
            autoplay: onScroll({
                sync: 0.2
            })
        });

        animate('.hero-title', {
            autoplay: onScroll({
                sync: 0.15
            })
        });
    }, []);

    const closeMenu = () => setMenuOpen(false)

    return(
        <>
            {/* БУРГЕР (виден только на телефоне) */}
            <button
                className={`burger ${menuOpen ? 'is-open' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
            >
                <span />
                <span />
                <span />
            </button>

            <div
                className={`burger-overlay ${menuOpen ? 'is-open' : ''}`}
                onClick={closeMenu}
            />

            <aside className={`burger-drawer ${menuOpen ? 'is-open' : ''}`}>
                <nav className="burger-drawer__main">
                    <Link to="/men" onClick={closeMenu}>MEN</Link>
                    <Link to="/women" onClick={closeMenu}>WOMEN</Link>
                    <Link to="/kids" onClick={closeMenu}>KIDS</Link>
                    <Link to="/beauty" onClick={closeMenu}>BEAUTY</Link>
                </nav>

                <div className="burger-drawer__sub">
                    <Link to="/search" onClick={closeMenu}>
                        <img src={searchIcon} alt="" /> SEARCH
                    </Link>
                    <Link to="/login" onClick={closeMenu}>
                        <img src={userIcon} alt="" /> LOGIN
                    </Link>
                    <Link to="/favorites" onClick={closeMenu}>
                        <img src={heartIcon} alt="" /> HEART <span>{favorites.length}</span>
                    </Link>
                    <Link to="/cart" onClick={closeMenu}>
                        <img src={parcelIcon} alt="" /> PARCEL <span>{cart.length}</span>
                    </Link>
                </div>
            </aside>

            {/* HERO */}
            <section className="hero">
                <h3 className='hero-description'>
                    FASHION<br />
                    THAT MOVES <br />
                    WITH YOU.
                </h3>
                <h1 className='hero-title'>SAKO</h1>

                <div className="hero-image-wrapper">
                    <img
                        src={heroImage}
                        alt="Fashion model"
                        className="hero-image"
                    />
                </div>

                <div className='hero-actions'>
                    <div className='action'>
                        <img src={searchIcon} alt="searchIcon" />
                        <Link to='/search'>SEARCH</Link>
                    </div>
                    <div className='action'>
                        <img src={userIcon} alt="userIcon" />
                        <Link to='/login'>LOGIN</Link>
                    </div>
                    <div className="action">
                        <img src={heartIcon} alt="favorites" />
                        <Link to="/favorites">HEART</Link>
                        <span>{favorites.length}</span>
                    </div>
                    <div className='action'>
                        <img src={parcelIcon} alt="parcelIcon" />
                        <Link to='/cart'>PARCEL</Link>
<span>{totalCount}</span>
                    </div>
                </div>

                <div className='hero-bottom'>
                    <Link to='/cart' className='shop-button'>SHOP NOW</Link>
                    <p className='explore'>EXPLORE NEW IN</p>
                </div>

                <div className='hero-categories'>
                    <Link to="/men">MEN</Link>
                    <Link to="/women">WOMEN</Link>
                    <Link to="/kids">KIDS</Link>
                    <Link to="/beauty">BEAUTY</Link>
                </div>

                <p className='new-collection'>
                    NEW<br />
                    COLLECTION<br />
                    2026
                </p>
            </section>

            <NewVibes />
            <MenWomenKids />
            <FashionCard />
            <Footer />
        </>
    )
}

function Main(){
    return(
        <Hero />
    )
}

export default Main