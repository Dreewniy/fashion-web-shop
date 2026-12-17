import { useContext, useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CartContextUsers } from '../context/CartContextUsers'
import { FavoritesContext } from '../context/FavoritesContext'
import { categories } from './ProductsData'
import searchIcon from '../assets/icons/search.png'
import userIcon from '../assets/icons/user.png'
import heartIcon from '../assets/icons/heart.png'
import parcelIcon from '../assets/icons/parcel.png'
import './Products.css'

const sizes = ['S', 'M', 'L', 'XL']

function ProductShop() {
    const { addToCart, totalCount } = useContext(CartContextUsers)
    const { toggleFavorite, isFavorite, favorites } = useContext(FavoritesContext)

    const { category, id } = useParams()

    const [selectedSize, setSelectedSize] = useState('M')
    const [adding, setAdding] = useState(false)
    const [message, setMessage] = useState('')

    const categoryProducts = categories[category]

    const foundIndex = categoryProducts?.findIndex(
        item => item.id === id
    ) ?? -1

    const product = categoryProducts?.[foundIndex] ?? null

    const previousProduct = foundIndex > 0
        ? categoryProducts[foundIndex - 1]
        : null

    const nextProduct = foundIndex >= 0 &&
        foundIndex < categoryProducts.length - 1
            ? categoryProducts[foundIndex + 1]
            : null

    useEffect(() => {
        setSelectedSize('M')
        setMessage('')
    }, [id])

    if (!product) {
        return (
            <main className="shop-page shop-not-found">
                <h2>Product not found</h2>
                <Link to="/" className="shop-back">
                    Continue shopping
                </Link>
            </main>
        )
    }

    // Размер вшиваем в ключ: один товар в двух размерах = две строки корзины
    async function handleAddToCart() {
        if (adding) return

        const key = `${product.id}|${selectedSize}`

        setAdding(true)
        const result = await addToCart(key, 1)
        setAdding(false)

        if (result.needLogin) {
            setMessage('Please login first')
            return
        }

        if (!result.ok) {
            setMessage(result.error || 'Could not add product to cart')
            return
        }

        setMessage('Added to cart')
    }

    return (
        <main className="shop-page">
            <div className="hero-actions">
                <div className="action">
                    <img src={searchIcon} alt="Search" />
                    <Link to="/search">SEARCH</Link>
                </div>

                <div className="action">
                    <img src={userIcon} alt="User" />
                    <Link to="/login">LOGIN</Link>
                </div>

                <div className="action">
                    <img src={heartIcon} alt="favorites" />
                    <Link to="/favorites">HEART</Link>
                    <span>{favorites.length}</span>
                </div>

                <div className="action">
                    <img src={parcelIcon} alt="Cart" />
                    <Link to="/cart">PARCEL</Link>
                    <span>{totalCount}</span>
                </div>
            </div>

            <Link to="/" className="shop-back">
                ← Continue shopping
            </Link>

            <div className="shop-layout">
                <figure className="shop-photo">
                    <img src={product.img} alt={product.text} />
                </figure>

                <section className="shop-details">
                    <h1>{product.text}</h1>

                    <p className="shop-price">
                        {product.subtitle}
                    </p>

                    <hr className="shop-line" />

                    <p className="shop-meta">
                        {product.category}
                    </p>

                    <div className="shop-sizes">
                        {previousProduct ? (
                            <Link
                                to={`/shop/${category}/${previousProduct.id}`}
                                className="shop-arrow"
                                aria-label="Previous product"
                            >
                                ‹
                            </Link>
                        ) : (
                            <span className="shop-arrow shop-arrow-disabled">
                                ‹
                            </span>
                        )}

                        <div className="shop-size-list">
                            {sizes.map(size => (
                                <button
                                    key={size}
                                    type="button"
                                    className={
                                        selectedSize === size
                                            ? 'shop-size active'
                                            : 'shop-size'
                                    }
                                    onClick={() => {
                                        setSelectedSize(size)
                                        setMessage('')
                                    }}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>

                        {nextProduct ? (
                            <Link
                                to={`/shop/${category}/${nextProduct.id}`}
                                className="shop-arrow"
                                aria-label="Next product"
                            >
                                ›
                            </Link>
                        ) : (
                            <span className="shop-arrow shop-arrow-disabled">
                                ›
                            </span>
                        )}
                    </div>

                    <p className="shop-desc">
                        Selected size: {selectedSize}
                    </p>

                    <button
                        type="button"
                        className="shop-add"
                        onClick={handleAddToCart}
                        disabled={adding}
                    >
                        {adding ? 'ADDING...' : 'ADD TO CART'}
                    </button>

                    {message && (
                        <p className="shop-desc" role="status">
                            {message}
                            {message === 'Please login first' && (
                                <> · <Link to="/login">Login</Link></>
                            )}
                        </p>
                    )}

                    <button
                        type="button"
                        className={isFavorite(product.id) ? 'shop-heart active' : 'shop-heart'}
                        onClick={() => toggleFavorite(product.id)}
                    >
                        {isFavorite(product.id) ? '♥ IN FAVORITES' : '♡ ADD TO FAVORITES'}
                    </button>
                </section>
            </div>
        </main>
    )
}

export default ProductShop