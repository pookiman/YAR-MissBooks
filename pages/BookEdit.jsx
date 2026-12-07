import { bookService } from '../services/book.service.js'
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service.js'

const { useState, useEffect } = React
const { useParams, useNavigate } = ReactRouterDOM

// Route /book/edit adds a new book, /book/edit/:bookId edits an existing one
export function BookEdit() {
    const [bookToEdit, setBookToEdit] = useState(bookService.getEmptyBook())
    const { bookId } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (!bookId) return
        bookService.get(bookId)
            .then(setBookToEdit)
            .catch(err => {
                console.log('Could not load book:', err)
                showErrorMsg('Book not found')
                navigate('/book')
            })
    }, [bookId])

    function handleChange({ target }) {
        const field = target.name
        let value = target.value

        if (target.type === 'number') value = +value
        if (target.type === 'checkbox') value = target.checked
        // Arrays are typed as comma separated text (spaces are cleaned on submit)
        if (field === 'authors' || field === 'categories') value = value.split(',')

        setBookToEdit(prevBook => ({ ...prevBook, [field]: value }))
    }

    // The price fields live inside the nested listPrice object
    function handlePriceChange({ target }) {
        const field = target.name
        let value = target.value

        if (target.type === 'number') value = +value
        if (target.type === 'checkbox') value = target.checked

        setBookToEdit(prevBook => ({
            ...prevBook,
            listPrice: { ...prevBook.listPrice, [field]: value },
        }))
    }

    function onSubmit(ev) {
        ev.preventDefault()
        const bookToSave = {
            ...bookToEdit,
            authors: cleanList(bookToEdit.authors),
            categories: cleanList(bookToEdit.categories),
        }
        bookService.save(bookToSave)
            .then(savedBook => {
                showSuccessMsg(bookId ? 'Book updated' : `Book "${savedBook.title}" added`)
                navigate('/book')
            })
            .catch(err => {
                console.log('Could not save book:', err)
                showErrorMsg('Could not save book')
            })
    }

    const { title, subtitle, authors, publishedDate, description, pageCount,
        categories, language, listPrice } = bookToEdit

    return (
        <section className="book-edit">
            <h2>{bookId ? 'Edit Book' : 'Add a Book'}</h2>

            <form onSubmit={onSubmit}>
                <label>Title
                    <input name="title" type="text" value={title} onChange={handleChange} required autoFocus />
                </label>
                <label>Subtitle
                    <input name="subtitle" type="text" value={subtitle} onChange={handleChange} />
                </label>
                <label>Authors (comma separated)
                    <input name="authors" type="text" value={authors.join(',')} onChange={handleChange} />
                </label>
                <label>Categories (comma separated)
                    <input name="categories" type="text" value={categories.join(',')} onChange={handleChange} />
                </label>
                <label>Published year
                    <input name="publishedDate" type="number" value={publishedDate} onChange={handleChange} />
                </label>
                <label>Pages
                    <input name="pageCount" type="number" min="1" value={pageCount} onChange={handleChange} />
                </label>
                <label>Language
                    <select name="language" value={language} onChange={handleChange}>
                        <option value="en">English</option>
                        <option value="he">Hebrew</option>
                        <option value="sp">Spanish</option>
                    </select>
                </label>
                <label>Price
                    <input name="amount" type="number" min="0" value={listPrice.amount} onChange={handlePriceChange} required />
                </label>
                <label>Currency
                    <select name="currencyCode" value={listPrice.currencyCode} onChange={handlePriceChange}>
                        <option value="EUR">EUR</option>
                        <option value="USD">USD</option>
                        <option value="ILS">ILS</option>
                    </select>
                </label>
                <label className="checkbox">
                    <input name="isOnSale" type="checkbox" checked={listPrice.isOnSale} onChange={handlePriceChange} />
                    On sale
                </label>
                <label className="full">Description
                    <textarea name="description" rows="4" value={description} onChange={handleChange}></textarea>
                </label>

                <div className="actions full">
                    <button>Save</button>
                    <button type="button" onClick={() => navigate('/book')}>Cancel</button>
                </div>
            </form>
        </section>
    )
}

// Removes extra spaces and empty items: ['a ', '', ' b'] => ['a', 'b']
function cleanList(items) {
    return items.map(item => item.trim()).filter(item => item)
}
