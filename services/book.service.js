import { utilService } from './util.service.js'
import { storageService } from './async-storage.service.js'
import { books as demoBooks } from '../books/books.js'

const BOOK_KEY = 'bookDB'
const SALE_MAX_PRICE = 50
_createBooks()

export const bookService = {
    query,
    get,
    remove,
    save,
    isOnSale,
    getEmptyBook,
    getEmptyReview,
    getDefaultFilter,
    getCategories,
    addReview,
    removeReview,
    addGoogleBook,
}

// Lets you test the service from the dev tools console, e.g: bs.query().then(console.log)
window.bs = bookService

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
                books = books.filter(isOnSale)
            }
            return books
        })
}

// Returns the book together with the ids of the books before and after it (for next/prev links)
function get(bookId) {
    return storageService.get(BOOK_KEY, bookId)
        .then(book => _setNextPrevBookId(book))
}

function remove(bookId) {
    return storageService.remove(BOOK_KEY, bookId)
}

function save(book) {
    // nextBookId & prevBookId are only for the UI - don't store them
    const { nextBookId, prevBookId, ...bookToSave } = book
    if (bookToSave.id) {
        return storageService.put(BOOK_KEY, bookToSave)
    } else {
        return storageService.post(BOOK_KEY, bookToSave)
    }
}

// A book is on sale when its price is 50 or lower - in any currency
function isOnSale(book) {
    return book.listPrice.amount <= SALE_MAX_PRICE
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
        },
    }
}

function getEmptyReview() {
    return {
        fullname: '',
        rating: 0,
        readAt: new Date().toISOString().slice(0, 10), // today, as 'YYYY-MM-DD'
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

function addReview(bookId, review) {
    return storageService.get(BOOK_KEY, bookId)
        .then(book => {
            const reviewToAdd = { ...review, id: utilService.makeId() }
            const reviews = book.reviews ? [...book.reviews, reviewToAdd] : [reviewToAdd]
            return storageService.put(BOOK_KEY, { ...book, reviews })
                .then(() => reviewToAdd)
        })
}

function removeReview(bookId, reviewId) {
    return storageService.get(BOOK_KEY, bookId)
        .then(book => {
            const reviews = book.reviews.filter(review => review.id !== reviewId)
            return storageService.put(BOOK_KEY, { ...book, reviews })
        })
}

// Converts a book from the Google Books API format to ours, and saves it.
// Rejects if the book is already in our database.
function addGoogleBook(googleBook) {
    return storageService.query(BOOK_KEY)
        .then(books => {
            if (books.some(book => book.id === googleBook.id)) {
                return Promise.reject(new Error('This book is already in the database'))
            }
            return storageService.post(BOOK_KEY, _convertGoogleBook(googleBook))
        })
}

function _convertGoogleBook(googleBook) {
    const info = googleBook.volumeInfo
    const imageLinks = info.imageLinks || {}
    // Google sends http links - use https so the browser doesn't block them
    const thumbnail = (imageLinks.thumbnail || imageLinks.smallThumbnail || '').replace('http://', 'https://')

    return {
        id: googleBook.id,
        title: info.title,
        subtitle: info.subtitle || '',
        authors: info.authors || ['Unknown'],
        publishedDate: parseInt(info.publishedDate) || '',
        description: info.description || '',
        pageCount: info.pageCount || 0,
        categories: info.categories || [],
        thumbnail: thumbnail || `books/BooksImages/${utilService.getRandomIntInclusive(1, 20)}.jpg`,
        language: info.language || 'en',
        // Google Books rarely has prices, so we make one up
        listPrice: {
            amount: utilService.getRandomIntInclusive(20, 200),
            currencyCode: 'EUR',
        },
    }
}

function _setNextPrevBookId(book) {
    return storageService.query(BOOK_KEY)
        .then(books => {
            const idx = books.findIndex(currBook => currBook.id === book.id)
            // Wrap around: after the last book comes the first, and before the first comes the last
            const nextBook = books[idx + 1] ? books[idx + 1] : books[0]
            const prevBook = books[idx - 1] ? books[idx - 1] : books[books.length - 1]
            return { ...book, nextBookId: nextBook.id, prevBookId: prevBook.id }
        })
}

function _createBooks() {
    let books = utilService.loadFromStorage(BOOK_KEY)
    if (!books || !books.length) {
        books = demoBooks
        utilService.saveToStorage(BOOK_KEY, books)
    }
}
