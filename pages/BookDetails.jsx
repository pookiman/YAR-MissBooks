import { bookService } from '../services/book.service.js'
import { utilService } from '../services/util.service.js'
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service.js'
import { LongTxt } from '../cmps/LongTxt.jsx'
import { AddReview } from '../cmps/AddReview.jsx'
import { ReviewList } from '../cmps/ReviewList.jsx'

const { useState, useEffect } = React
const { useParams, useNavigate, Link } = ReactRouterDOM

export function BookDetails() {
    const [book, setBook] = useState(null)
    const { bookId } = useParams()
    const navigate = useNavigate()

    // Runs again when the bookId in the URL changes (e.g. clicking Next)
    useEffect(() => {
        loadBook()
    }, [bookId])

    function loadBook() {
        bookService.get(bookId)
            .then(setBook)
            .catch(err => {
                console.log('Could not load book:', err)
                showErrorMsg('Book not found')
                navigate('/book')
            })
    }

    function onAddReview(review) {
        bookService.addReview(book.id, review)
            .then(savedReview => {
                setBook(prevBook => {
                    const reviews = prevBook.reviews ? [...prevBook.reviews, savedReview] : [savedReview]
                    return { ...prevBook, reviews }
                })
                showSuccessMsg('Review added')
            })
            .catch(err => {
                console.log('Could not add review:', err)
                showErrorMsg('Could not add review')
            })
    }

    function onRemoveReview(reviewId) {
        bookService.removeReview(book.id, reviewId)
            .then(() => {
                setBook(prevBook => ({ ...prevBook, reviews: prevBook.reviews.filter(review => review.id !== reviewId) }))
                showSuccessMsg('Review removed')
            })
            .catch(err => {
                console.log('Could not remove review:', err)
                showErrorMsg('Could not remove review')
            })
    }

    if (!book) return <p>Loading...</p>

    const { title, subtitle, authors, publishedDate, description, pageCount,
        categories, thumbnail, language, listPrice } = book

    return (
        <section className="book-details">
            <nav className="details-nav">
                <Link to="/book" className="btn"><i className="fa fa-arrow-left"></i> Back</Link>
                <div>
                    <Link to={`/book/${book.prevBookId}`} className="btn"><i className="fa fa-chevron-left"></i> Prev</Link>
                    <Link to={`/book/${book.nextBookId}`} className="btn">Next <i className="fa fa-chevron-right"></i></Link>
                </div>
            </nav>

            {/* key={book.id} restarts the animation for each book */}
            <div className="details-layout animate__animated animate__fadeIn" key={book.id}>
                <div className="img-container">
                    {bookService.isOnSale(book) && <span className="on-sale-badge">On Sale</span>}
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

            <section className="reviews">
                <h3>Reviews</h3>
                <ReviewList reviews={book.reviews || []} onRemoveReview={onRemoveReview} />
                <AddReview onAddReview={onAddReview} />
            </section>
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
