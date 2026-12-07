import { BookPreview } from './BookPreview.jsx'

export function BookList({ books, onRemoveBook, onSelectBook, onEditBook }) {
    if (!books.length) return <p className="no-books">No books match your filter.</p>

    return (
        <ul className="book-list clean-list">
            {books.map(book => (
                <li key={book.id}>
                    <BookPreview book={book} />
                    <section className="actions">
                        <button onClick={() => onSelectBook(book.id)}>Details</button>
                        <button onClick={() => onEditBook(book.id)}>Edit</button>
                        <button onClick={() => onRemoveBook(book.id)}>Delete</button>
                    </section>
                </li>
            ))}
        </ul>
    )
}
