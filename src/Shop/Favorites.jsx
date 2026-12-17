import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { FavoritesContext } from '../context/FavoritesContext'
import { allProducts } from './ProductsData'
import './Favorites.css'

function Favorites() {
    const { addToCart } = useContext(CartContext)
    const { favorites, toggleFavorite } = useContext(FavoritesContext)
    const [addedId, setAddedId] = useState(null)

    const items = allProducts.filter(p => favorites.includes(p.id))

    const handleAdd = (item) => {
        addToCart({
            ...item,
            selectedSize: 'M',
            text1: item.subtitle,
        })
        setAddedId(item.id)
        setTimeout(() => setAddedId(null), 1200)
    }

    if (items.length === 0) {
        return (
            <main className="fav-page">
                <header className="fav-head">
                    <h1>FAVORITES</h1>
                    <p>Your wishlist is empty</p>
                </header>
                <div className="fav-empty">
                    <span className="fav-empty-heart">♡</span>
                    <p>Tap the heart on any product to save it here</p>
                    <Link to="/" className="fav-continue">Continue shopping</Link>
                </div>
            </main>
        )
    }

    return (
        <main className="fav-page">
            <header className="fav-head">
                <h1>FAVORITES</h1>
                <p>{items.length} {items.length === 1 ? 'item' : 'items'} saved</p>
            </header>

            <div className="fav-grid">
                {items.map((item, index) => (
                    <article
                        className="fav-card"
                        key={item.id}
                        style={{ animationDelay: `${index * 0.08}s` }}
                    >
                        <div className="fav-photo-wrap">
                            <Link to={item.link} className="fav-photo">
                                <img src={item.img} alt={item.text} />
                            </Link>

                            <button
                                type="button"
                                className="fav-remove"
                                aria-label="Remove from favorites"
                                onClick={() => toggleFavorite(item.id)}
                            >
                                ×
                            </button>
                        </div>

                        <h4 className="fav-name">{item.text}</h4>
                        <p className="fav-price">{item.subtitle}</p>

                        <button
                            type="button"
                            className={addedId === item.id ? 'fav-add added' : 'fav-add'}
                            onClick={() => handleAdd(item)}
                        >
                            {addedId === item.id ? 'ADDED ✓' : 'ADD TO CART'}
                        </button>
                    </article>
                ))}
            </div>
        </main>
    )
}

export default Favorites