import { bookService } from '../services/book.service.js'

const { useState, useEffect } = React

export function BookFilter({ filterBy, onSetFilterBy }) {
    const [filterByToEdit, setFilterByToEdit] = useState({ ...filterBy })
    const [categories, setCategories] = useState([])

    useEffect(() => {
        bookService.getCategories().then(setCategories)
    }, [])

    useEffect(() => {
        onSetFilterBy(filterByToEdit)
    }, [filterByToEdit])

    function handleChange({ target }) {
        const field = target.name
        let value = target.value

        if (target.type === 'number') value = +value || ''
        if (target.type === 'checkbox') value = target.checked

        setFilterByToEdit(prevFilterBy => ({ ...prevFilterBy, [field]: value }))
    }

    function onReset() {
        setFilterByToEdit(bookService.getDefaultFilter())
    }

    const { txt, minPrice, maxPrice, category, isOnSale } = filterByToEdit

    return (
        <section className="book-filter">
            <form onSubmit={ev => ev.preventDefault()}>
                <input name="txt" type="search" placeholder="Title or author" value={txt} onChange={handleChange} />

                <input name="minPrice" type="number" placeholder="Min price" min="0" value={minPrice} onChange={handleChange} />
                <input name="maxPrice" type="number" placeholder="Max price" min="0" value={maxPrice} onChange={handleChange} />

                <select name="category" value={category} onChange={handleChange}>
                    <option value="">All categories</option>
                    {categories.map(ctg => <option key={ctg} value={ctg}>{ctg}</option>)}
                </select>

                <label>
                    <input name="isOnSale" type="checkbox" checked={isOnSale} onChange={handleChange} />
                    On sale only
                </label>

                <button type="button" onClick={onReset}>Reset</button>
            </form>
        </section>
    )
}
