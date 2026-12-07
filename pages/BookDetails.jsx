import { bookService } from '../services/book.service.js'
import { utilService } from '../services/util.service.js'
import { LongTxt } from '../cmps/LongTxt.jsx'

const { useState, useEffect } = React

export function BookDetails({ bookId, onBack }) {
    const [book, setBook] = useState(null)

    useEffect(() => {
        bookService.get(bookId)
            .then(setBook)
            .catch(err => {
                console.log('Could not load book:', err)
                onBack()
            })
    }, [bookId])

    if (!book) return <p>Loading...</p>

    const { title, subtitle, authors, publishedDate, description, pageCount,
        categories, thumbnail, language, listPrice } = book

    return (
        <section className="book-details">
            <button onClick={onBack}>← Back</button>

            <div className="details-layout">
                <div className="img-container">
                    {listPrice.isOnSale && <span className="on-sale-badge">On Sale</span>}
                    <img src={thumbnail} alt={title} />
                </div>

                <div className="info">
                    <h2>{title}</h2>
                    <h4 className="subtitle">{subtitle}</h4>
                    <p>By <strong>{authors.join(', ')}</strong></p>

                    <p className={`price ${getPriceClass(listPrice.amount)}`}>
                        {utilService.formatPrice(listPrice.amount, listPrice.currencyCode)}
                    </p>

                    <ul className="facts clean-list">
                        <li>
                            <span>Published:</span> {publishedDate}
                            {getAgeLabel(publishedDate) && <span className="tag">{getAgeLabel(publishedDate)}</span>}
                        </li>
                        <li>
                            <span>Pages:</span> {pageCount}
                            {getReadingLabel(pageCount) && <span className="tag">{getReadingLabel(pageCount)}</span>}
                        </li>
                        <li><span>Categories:</span> {categories.join(', ')}</li>
                        <li><span>Language:</span> {language}</li>
                    </ul>

                    <LongTxt txt={description} />
                </div>
            </div>
        </section>
    )
}

function getReadingLabel(pageCount) {
    if (pageCount > 500) return 'Serious Reading'
    if (pageCount > 200) return 'Decent Reading'
    if (pageCount < 100) return 'Light Reading'
    return ''
}

function getAgeLabel(publishedYear) {
    const yearsAgo = new Date().getFullYear() - publishedYear
    if (yearsAgo > 10) return 'Vintage'
    if (yearsAgo < 1) return 'New'
    return ''
}

function getPriceClass(amount) {
    if (amount > 150) return 'expensive'
    if (amount < 20) return 'cheap'
    return ''
}
