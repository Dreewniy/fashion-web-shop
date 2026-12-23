import { useContext, useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CartContextUsers } from '../context/CartContextUsers'
import { FavoritesContext } from '../context/FavoritesContext'
import { categories } from './ProductsData'
import searchIcon from '../assets/icons/search.png'
import deliveryIcon from '../assets/icons/delivery.png'
import './ProductPage.css'



const sizes = ['S', 'M', 'L', 'XL']

const TABS = [
    { key: 'details', label: 'Product Details' },
    { key: 'shipping', label: 'Shipping & Returns' },
    { key: 'about', label: 'About SAKO' },
]


// "KIDSCOATSDATA" -> "KIDSCOATS" (убираем технический хвост из названия категории)
function prettyCategory(value) {
    return String(value ?? '').replace(/data$/i, '').trim()
}

// Верхняя полоса: поиск слева, логотип по центру, вход / избранное / корзина справа
function TopBar({ hearts, parcels }) {
    return (
        <header className="pd-top">
            <Link to="/search" className="pd-top__search">
                <img src={searchIcon} alt="" />
                Search
            </Link>

            <Link to="/" className="pd-top__brand">SAKO</Link>

            <nav className="pd-top__right">
                <Link to="/login">Login</Link>
                <Link to="/favorites">Heart ({hearts})</Link>
                <Link to="/cart">Parcel ({parcels})</Link>
            </nav>
        </header>
    )
}

// Текст под вкладками. Тексты ниже это заготовки, поменяйте под свои условия.
function TabContent({ tab, product, size }) {
    if (tab === 'shipping') {
        return <p>Free delivery on orders above 2026.</p>
    }

    if (tab === 'about') {
        return <p>SAKO. Fashion that moves with you.</p>
    }

    return (
        <>
            {product.description && <p>{product.description}</p>}
            <p>Selected size: {size}</p>
            <p>Product code: {product.id}</p>
        </>
    )
}

function ProductShop() {
    const { addToCart, totalCount } = useContext(CartContextUsers)
    const { toggleFavorite, isFavorite, favorites } = useContext(FavoritesContext)

    const { category, id } = useParams()

    const [selectedSize, setSelectedSize] = useState('M')
    const [tab, setTab] = useState('details')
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

    // при переходе на другой товар сбрасываем размер, вкладку и сообщение
    useEffect(() => {
        setSelectedSize('M')
        setTab('details')
        setMessage('')
    }, [id])

    if (!product) {
        return (
            <main className="pd-page">
                <TopBar hearts={favorites.length} parcels={totalCount} />
                <div className="pd-missing">
                    <h2>Product not found</h2>
                    <Link to="/">Continue shopping</Link>
                </div>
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

    const isFav = isFavorite(product.id)
    const categoryName = prettyCategory(product.category ?? category)
    const position = `${String(foundIndex + 1).padStart(2, '0')} / ${String(categoryProducts.length).padStart(2, '0')}`

    return (
        <main className="pd-page">
            <TopBar hearts={favorites.length} parcels={totalCount} />

            <div className="pd-card">

                {/* ЛЕВАЯ ЧАСТЬ: фото на серой панели + стрелки к соседним товарам */}
                <section className="pd-gallery">
                    <img src={product.img} alt={product.text} />

                    <div className="pd-gallery__bar">
                        {previousProduct ? (
                            <Link
                                to={`/shop/${category}/${previousProduct.id}`}
                                className="pd-arrow"
                                aria-label="Previous product"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                                     stroke="currentColor" strokeWidth="1.6"
                                     strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="15 5 8 12 15 19" />
                                </svg>
                            </Link>
                        ) : (
                            <span className="pd-arrow pd-arrow--off" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                                     stroke="currentColor" strokeWidth="1.6"
                                     strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="15 5 8 12 15 19" />
                                </svg>
                            </span>
                        )}

                        <span className="pd-count">{position}</span>

                        {nextProduct ? (
                            <Link
                                to={`/shop/${category}/${nextProduct.id}`}
                                className="pd-arrow"
                                aria-label="Next product"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                                     stroke="currentColor" strokeWidth="1.6"
                                     strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="9 5 16 12 9 19" />
                                </svg>
                            </Link>
                        ) : (
                            <span className="pd-arrow pd-arrow--off" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                                     stroke="currentColor" strokeWidth="1.6"
                                     strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="9 5 16 12 9 19" />
                                </svg>
                            </span>
                        )}
                    </div>
                </section>

                {/* ПРАВАЯ ЧАСТЬ: информация о товаре */}
                <section className="pd-info">

                    <nav className="pd-crumbs" aria-label="Breadcrumb">
                        <Link to="/">Home</Link>
                        <span>/</span>
                        <span>{categoryName}</span>
                        <span>/</span>
                        <span>{product.text}</span>
                    </nav>

                    <p className="pd-brand">SAKO</p>
                    <h1 className="pd-name">{product.text}</h1>
                    <p className="pd-price">{product.subtitle}</p>

                    <p className="pd-label">Select Size</p>

                    <div className="pd-sizes">
                        {sizes.map(size => (
                            <button
                                key={size}
                                type="button"
                                className={selectedSize === size ? 'pd-size is-active' : 'pd-size'}
                                onClick={() => {
                                    setSelectedSize(size)
                                    setMessage('')
                                }}
                            >
                                {size}
                            </button>
                        ))}
                    </div>

                    <div className="pd-actions">
                        <button
                            type="button"
                            className="pd-btn pd-btn--primary"
                            onClick={handleAddToCart}
                            disabled={adding}
                        >
                            {adding ? 'Adding...' : 'Add to cart'}
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                 stroke="currentColor" strokeWidth="1.6"
                                 strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M6 7h12l1 13H5L6 7z" />
                                <path d="M9 7a3 3 0 0 1 6 0" />
                            </svg>
                        </button>

                        <button
                            type="button"
                            className={isFav ? 'pd-btn pd-btn--ghost is-active' : 'pd-btn pd-btn--ghost'}
                            onClick={() => toggleFavorite(product.id)}
                            aria-pressed={isFav}
                        >
                            Wishlist
                            <svg width="16" height="16" viewBox="0 0 24 24"
                                 fill={isFav ? 'currentColor' : 'none'}
                                 stroke="currentColor" strokeWidth="1.6"
                                 strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.4A4 4 0 0 1 19 10c0 5.4-7 10-7 10z" />
                            </svg>
                        </button>
                    </div>

                    {message && (
                        <p className="pd-status" role="status">
                            {message}
                            {message === 'Please login first' && (
                                <> · <Link to="/login">Login</Link></>
                            )}
                        </p>
                    )}

                    <div className="pd-tabs" role="tablist">
                        {TABS.map(item => (
                            <button
                                key={item.key}
                                type="button"
                                role="tab"
                                aria-selected={tab === item.key}
                                className={tab === item.key ? 'pd-tab is-active' : 'pd-tab'}
                                onClick={() => setTab(item.key)}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <div className="pd-tabpanel" role="tabpanel">
                        <TabContent tab={tab} product={product} size={selectedSize} />
                    </div>

                    <p className="pd-note">
                        <img src={deliveryIcon} alt="" />
                        Free delivery on orders above 2026
                    </p>

                </section>
            </div>
        </main>
    )
}

export default ProductShop