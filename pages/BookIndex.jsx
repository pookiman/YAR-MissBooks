import { bookService } from '../services/book.service.js'
import { BookFilter } from '../cmps/BookFilter.jsx'
import { BookList } from '../cmps/BookList.jsx'
import { BookDetails } from './BookDetails.jsx'
import { BookEdit } from './BookEdit.jsx'

const { useState, useEffect } = React

export function BookIndex() {
    const [books, setBooks] = useState(null)
    const [filterBy, setFilterBy] = useState(bookService.getDefaultFilter())
    const [selectedBookId, setSelectedBookId] = useState(null)
    // undefined - not editing, null - adding a new book, a book id - editing that book
    const [editBookId, setEditBookId] = useState(undefined)

    useEffect(() => {
        loadBooks()
    }, [filterBy])

    function loadBooks() {
        bookService.query(filterBy)
            .then(setBooks)
            .catch(err => console.log('Could not load books:', err))
    }

    function onRemoveBook(bookId) {
        bookService.remove(bookId)
            .then(() => setBooks(prevBooks => prevBooks.filter(book => book.id !== bookId)))
            .catch(err => console.log('Could not remove book:', err))
    }

    function onSetFilterBy(filterBy) {
        setFilterBy({ ...filterBy })
    }

    function onSaved() {
        setEditBookId(undefined)
        loadBooks()
    }

    if (selectedBookId) {
        return <BookDetails bookId={selectedBookId} onBack={() => setSelectedBookId(null)} />
    }

    if (editBookId !== undefined) {
        return <BookEdit bookId={editBookId} onSaved={onSaved} onCancel={() => setEditBookId(undefined)} />
    }

    return (
        <section className="book-index">
            <BookFilter filterBy={filterBy} onSetFilterBy={onSetFilterBy} />
            <button className="btn-add" onClick={() => setEditBookId(null)}>+ Add Book</button>
            {!books
                ? <p>Loading...</p>
                : <BookList
                    books={books}
                    onRemoveBook={onRemoveBook}
                    onSelectBook={setSelectedBookId}
                    onEditBook={setEditBookId}
                />
            }
        </section>
    )
}
