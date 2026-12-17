
import { useContext, useEffect, useState } from 'react'
import { CartContextUsers } from '../context/CartContextUsers'
import { useParams, Link } from 'react-router-dom'
import searchIcon from '../assets/icons/search.png'
import userIcon from '../assets/icons/user.png'
import heartIcon from '../assets/icons/heart.png'
import parcelIcon from '../assets/icons/parcel.png'
import { FavoritesContext } from '../context/FavoritesContext'
import { allProducts } from '../Shop/ProductsData'
import './Products.css'

import FaceData from '../beauty/FaceData'
import HairData from '../beauty/HairData'
import BodyData from '../beauty/BodyData'

const beautyCategories = {
    hair: HairData,
    body: BodyData,
    face: FaceData,
}

function BeautyShop() {
    const {
        addToCart,
        items,
        totalCount
    } = useContext(CartContextUsers)

    const {
        toggleFavorite,
        isFavorite,
        favorites
    } = useContext(FavoritesContext)

    const { category, id } = useParams()

    // Создаём ID товаров, совпадающие с ProductsData
    const categoryProducts = (beautyCategories[category] || []).map((item, i) => ({
        ...item,
        id: item.id ?? `${category}-${i + 1}`,
        category: item.category ?? category.toUpperCase(),
        subtitle: item.cost,
    }))

    const foundIndex = categoryProducts.findIndex(
        item => String(item.id) === String(id)
    )

    const product = foundIndex >= 0
        ? categoryProducts[foundIndex]
        : null

    const previousProduct = foundIndex > 0
        ? categoryProducts[foundIndex - 1]
        : null

    const nextProduct = foundIndex >= 0 && foundIndex < categoryProducts.length - 1
        ? categoryProducts[foundIndex + 1]
        : null

    const [selectedMl, setSelectedMl] = useState(product?.ml?.[0] ?? '')

    useEffect(() => {
        setSelectedMl(product?.ml?.[0] ?? '')
    }, [id, category])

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

    const unit = product.unit || 'ml'

    const variants = product.group
        ? categoryProducts.filter(item => item.group === product.group)
        : []

    async function handleAddToCart() {
        console.log('BEAUTY PRODUCT ID:', product.id)
        console.log('CURRENT USER CART:', items)

        const result = await addToCart(product.id, 1)

        console.log('SERVER RESPONSE:', result)

        if (result.needLogin) {
            alert('Please login first')
            return
        }

        if (!result.ok) {
            alert(result.error || 'Could not add product to cart')
            return
        }

        alert('Product added to cart!')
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
                    <img src={heartIcon} alt="Favorites" />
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
                                to={`/beauty/${category}/${previousProduct.id}`}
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
                            {(product.ml || []).map(value => (
                                <button
                                    key={value}
                                    type="button"
                                    className={
                                        selectedMl === value
                                            ? 'shop-size active'
                                            : 'shop-size'
                                    }
                                    onClick={() => setSelectedMl(value)}
                                >
                                    {value} {unit}
                                </button>
                            ))}
                        </div>

                        {nextProduct ? (
                            <Link
                                to={`/beauty/${category}/${nextProduct.id}`}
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
                        Selected volume: {selectedMl} {unit}
                    </p>
                    <button
    type="button"
    className="shop-add"
    onClick={handleAddToCart}
>
    ADD TO CART
</button>

                    <button
                        type="button"
                        className={
                            isFavorite(product.id)
                                ? 'shop-heart active'
                                : 'shop-heart'
                        }
                        onClick={() => toggleFavorite(product.id)}
                    >
                        {isFavorite(product.id)
                            ? '♥ IN FAVORITES'
                            : '♡ ADD TO FAVORITES'}
                    </button>

                </section>
            </div>

            {variants.length > 1 && (
                <section
                    style={{
                        margin: '-130px auto 80px',
                        maxWidth: 850,
                        textAlign: 'center',
                        transform: 'translateX(-270px)',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'center',
                            flexWrap: 'wrap',
                            gap: 16,
                        }}
                    >
                        {variants.map(item => (
                            <Link
                                key={item.id}
                                to={`/beauty/${category}/${item.id}`}
                                title={item.text}
                                style={{
                                    width: 90,
                                    height: 90,
                                    padding: 6,
                                    border: item.id === product.id
                                        ? '2px solid #000'
                                        : '2px solid transparent',
                                    opacity: item.id === product.id ? 1 : 0.6,
                                    display: 'block',
                                }}
                            >
                                <img
                                    src={item.img}
                                    alt={item.text}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'contain'
                                    }}
                                />
                            </Link>
                        ))}
                    </div>
                </section>
            )}

        </main>
    )
}

export default BeautyShop
