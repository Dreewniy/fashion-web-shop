import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { models } from './ModelData'
import './Model.css'

function Models() {

    const { id } = useParams()
    const [active, setActive] = useState(0)

    useEffect(() => {
        setActive(0)
    }, [id])

    const model = models.find(item => item.id === id)

    if (!model) {
        return <h2>Model not found</h2>
    }

    const hasItems = model.items?.length > 0

    // если вещей нет, показываем фото модели
    const list = hasItems
        ? model.items
        : [{ name: model.title, text: model.text, img: model.img}]

    const current = list[active] || list[0]

    return (
        <main className="models-page">
            <Link to="/" className="models-back">← Back</Link>

            <section className="models-clothes">
                {list.map((item, index) => (
                    <figure
                        key={item.name}
                        className={`models-clothes__item ${index === active ? 'is-active' : ''}`}
                        onMouseEnter={() => setActive(index)}
                        onClick={() => setActive(index)}
                    >
                        {hasItems ? (
                            <Link to={`/shop/modelsdata/${model.id}-part-${index + 1}`}>
                                <img src={item.img} alt={item.name} />
                            </Link>
                        ) : (
                            <img src={item.img} alt={item.name} />
                        )}
                    </figure>
                ))}
            </section>

            <section className="models-info" key={current.name}>
                {model.category && (
                    <span className="models-info__category">{model.category}</span>
                )}
                <h1 className="models-info__title">{current.name}</h1>
                <p className="models-info__text">{current.text}</p>
            </section>
        </main>
    )
}

export default Models