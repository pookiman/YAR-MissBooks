import { bookService } from '../services/book.service.js'
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service.js'
import { BookFilter } from '../cmps/BookFilter.jsx'
import { BookList } from '../cmps/BookList.jsx'

const { useState, useEffect } = React
const { Link } = ReactRouterDOM

export function BookIndex() {
    const [books, setBooks] = useState(null)
    const [filterBy, setFilterBy] = useState(bookService.getDefaultFilter())

    useEffect(() => {
        loadBooks()
    }, [filterBy])

    function loadBooks() {
        bookService.query(filterBy)
            .then(setBooks)
            .catch(err => {
                console.log('Could not load books:', err)
                showErrorMsg('Could not load books')
            })
    }

    function onRemoveBook(bookId) {
        bookService.remove(bookId)
            .then(() => {
                setBooks(prevBooks => prevBooks.filter(book => book.id !== bookId))
                showSuccessMsg('Book removed')
            })
            .catch(err => {
                console.log('Could not remove book:', err)
                showErrorMsg('Could not remove book')
            })
    }

    function onSetFilterBy(filterBy) {
        setFilterBy({ ...filterBy })
    }

    return (
        <section className="book-index">
            <BookFilter filterBy={filterBy} onSetFilterBy={onSetFilterBy} />
            <div className="index-actions">
                <Link to="/book/edit" className="btn"><i className="fa fa-plus"></i> Add Book</Link>
                <Link to="/book/add" className="btn"><i className="fa fa-google"></i> Add from Google</Link>
            </div>
            {!books
                ? <p>Loading...</p>
                : <BookList books={books} onRemoveBook={onRemoveBook} />
            }
        </section>
    )
}
