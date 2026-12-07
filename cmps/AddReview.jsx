import { bookService } from '../services/book.service.js'
import { StarRating } from './StarRating.jsx'

const { useState } = React

export function AddReview({ onAddReview }) {
    const [review, setReview] = useState(bookService.getEmptyReview())

    function handleChange({ target }) {
        setReview(prevReview => ({ ...prevReview, [target.name]: target.value }))
    }

    function onSetRating(rating) {
        setReview(prevReview => ({ ...prevReview, rating }))
    }

    function onSubmit(ev) {
        ev.preventDefault()
        if (!review.rating) return
        onAddReview(review)
        setReview(bookService.getEmptyReview())
    }

    const { fullname, rating, readAt } = review

    return (
        <form className="add-review" onSubmit={onSubmit}>
            <h4>Add a review</h4>
            <label>Your name
                <input name="fullname" type="text" value={fullname} onChange={handleChange} required />
            </label>
            <div className="rating-field">
                Rating
                <StarRating rating={rating} onSetRating={onSetRating} />
            </div>
            <label>Read at
                <input name="readAt" type="date" value={readAt} onChange={handleChange} required />
            </label>
            <button disabled={!rating}>Add Review</button>
        </form>
    )
}
