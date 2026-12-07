
// Without onSetRating the stars are read-only (used in the review list)
export function StarRating({ rating, onSetRating }) {
    const stars = [1, 2, 3, 4, 5]
    const isEditable = !!onSetRating

    return (
        <div className={`star-rating ${isEditable ? 'editable' : ''}`}>
            {stars.map(star => (
                <button
                    key={star}
                    type="button"
                    className={star <= rating ? 'on' : ''}
                    onClick={() => onSetRating(star)}
                    disabled={!isEditable}
                    aria-label={`${star} stars`}
                >
                    <i className={star <= rating ? 'fa fa-star' : 'fa fa-star-o'}></i>
                </button>
            ))}
        </div>
    )
}
