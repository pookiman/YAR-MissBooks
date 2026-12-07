import { BookPreview } from './BookPreview.jsx'

const { Link } = ReactRouterDOM

export function BookList({ books, onRemoveBook }) {
    if (!books.length) return <p className="no-books">No books match your filter.</p>

    return (
        <ul className="book-list clean-list">
            {books.map(book => (
                <li key={book.id} className="animate__animated animate__fadeIn">
                    <BookPreview book={book} />
                    <section className="actions">
                        <Link to={`/book/${book.id}`} className="btn" title="Details"><i className="fa fa-info-circle"></i></Link>
                        <Link to={`/book/edit/${book.id}`} className="btn" title="Edit"><i className="fa fa-pencil"></i></Link>
                        <button onClick={() => onRemoveBook(book.id)} title="Delete"><i className="fa fa-trash"></i></button>
                    </section>
                </li>
            ))}
        </ul>
    )
}
