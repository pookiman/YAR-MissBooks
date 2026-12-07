import { utilService } from '../services/util.service.js'

export function BookPreview({ book }) {
    const { title, authors, thumbnail, listPrice } = book

    return (
        <article className="book-preview">
            {listPrice.isOnSale && <span className="on-sale-badge">On Sale</span>}
            <img src={thumbnail} alt={title} />
            <h3>{title}</h3>
            <p className="authors">{authors.join(', ')}</p>
            <p className="price">{utilService.formatPrice(listPrice.amount, listPrice.currencyCode)}</p>
        </article>
    )
}
