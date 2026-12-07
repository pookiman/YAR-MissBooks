import { StarRating } from './StarRating.jsx'

export function ReviewList({ reviews, onRemoveReview }) {
    if (!reviews.length) return <p className="no-reviews">No reviews yet - be the first!</p>

    return (
        <ul className="review-list clean-list">
            {reviews.map(review => (
                <li key={review.id}>
                    <div>
                        <strong>{review.fullname}</strong>
                        <span className="read-at">read at {new Date(review.readAt).toLocaleDateString('en-GB')}</span>
                    </div>
                    <StarRating rating={review.rating} />
                    <button onClick={() => onRemoveReview(review.id)} title="Delete review">
                        <i className="fa fa-trash"></i>
                    </button>
                </li>
            ))}
        </ul>
    )
}
