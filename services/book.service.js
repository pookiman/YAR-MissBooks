import { utilService } from './util.service.js'
import { storageService } from './async-storage.service.js'
import { books as demoBooks } from '../books/books.js'

const BOOK_KEY = 'bookDB'
_createBooks()

export const bookService = {
    query,
    get,
    remove,
    save,
    getEmptyBook,
    getDefaultFilter,
    getCategories,
}

// Lets you test the service from the dev tools console, e.g: bookService.query().then(console.log)
window.bookService = bookService

function query(filterBy = {}) {
    return storageService.query(BOOK_KEY)
        .then(books => {
            if (filterBy.txt) {
                const regExp = new RegExp(filterBy.txt, 'i')
                books = books.filter(book => regExp.test(book.title) || regExp.test(book.authors.join(' ')))
            }
            if (filterBy.minPrice) {
                books = books.filter(book => book.listPrice.amount >= filterBy.minPrice)
            }
            if (filterBy.maxPrice) {
                books = books.filter(book => book.listPrice.amount <= filterBy.maxPrice)
            }
            if (filterBy.category) {
                books = books.filter(book => book.categories.includes(filterBy.category))
            }
            if (filterBy.isOnSale) {
                books = books.filter(book => book.listPrice.isOnSale)
            }
            return books
        })
}

function get(bookId) {
    return storageService.get(BOOK_KEY, bookId)
}

function remove(bookId) {
    return storageService.remove(BOOK_KEY, bookId)
}

function save(book) {
    if (book.id) {
        return storageService.put(BOOK_KEY, book)
    } else {
        return storageService.post(BOOK_KEY, book)
    }
}

function getEmptyBook(title = '', amount = '') {
    return {
        title,
        subtitle: '',
        authors: [],
        publishedDate: new Date().getFullYear(),
        description: '',
        pageCount: '',
        categories: [],
        thumbnail: `books/BooksImages/${utilService.getRandomIntInclusive(1, 20)}.jpg`,
        language: 'en',
        listPrice: {
            amount,
            currencyCode: 'EUR',
            isOnSale: false,
        },
    }
}

function getDefaultFilter() {
    return { txt: '', minPrice: '', maxPrice: '', category: '', isOnSale: false }
}

// All the categories that appear in the books, without duplicates
function getCategories() {
    return storageService.query(BOOK_KEY)
        .then(books => {
            const categories = books.flatMap(book => book.categories)
            return [...new Set(categories)].sort()
        })
}

function _createBooks() {
    let books = utilService.loadFromStorage(BOOK_KEY)
    if (!books || !books.length) {
        books = demoBooks
        utilService.saveToStorage(BOOK_KEY, books)
    }
}
