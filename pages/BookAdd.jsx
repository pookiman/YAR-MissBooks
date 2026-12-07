import { bookService } from '../services/book.service.js'
import { googleBookService } from '../services/google-book.service.js'
import { utilService } from '../services/util.service.js'
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service.js'

const { useState, useEffect, useRef } = React
const { Link } = ReactRouterDOM

export function BookAdd() {
    const [searchTxt, setSearchTxt] = useState('')
    const [googleBooks, setGoogleBooks] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    // useRef keeps the same debounced function between renders.
    // A new one on every render would have its own timer, and debounce would not work.
    const searchDebounced = useRef(utilService.debounce(search, 500)).current

    useEffect(() => {
        searchDebounced(searchTxt)
    }, [searchTxt])

    function search(txt) {
        if (!txt.trim()) return setGoogleBooks([])
        setIsLoading(true)
        googleBookService.query(txt)
            .then(setGoogleBooks)
            .catch(err => {
                console.log('Google Books search failed:', err)
                showErrorMsg('Search failed, please try again later')
            })
            .finally(() => setIsLoading(false))
    }

    function onAddBook(googleBook) {
        bookService.addGoogleBook(googleBook)
            .then(book => showSuccessMsg(`"${book.title}" was added`))
            .catch(err => showErrorMsg(err.message))
    }

    return (
        <section className="book-add">
            <Link to="/book" className="btn"><i className="fa fa-arrow-left"></i> Back</Link>
            <h2>Add books from Google</h2>

            <input
                type="search"
                placeholder="Search Google Books..."
                value={searchTxt}
                onChange={ev => setSearchTxt(ev.target.value)}
                autoFocus
            />

            {isLoading && <p className="loading">Searching...</p>}

            <ul className="google-results clean-list">
                {googleBooks.map(googleBook => (
                    <li key={googleBook.id}>
                        <span>{googleBook.volumeInfo.title}</span>
                        <button onClick={() => onAddBook(googleBook)} title="Add to my books">
                            <i className="fa fa-plus"></i>
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    )
}
