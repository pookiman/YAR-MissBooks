import { utilService } from './util.service.js'
import { googleBooksDemo } from '../books/google-books-demo.js'

const CACHE_KEY = 'googleBooksCache'
const API_URL = 'https://www.googleapis.com/books/v1/volumes?printType=books&maxResults=20&q='
// Without a key, Google often refuses with 429 (Too Many Requests).
// Get a free key at https://console.cloud.google.com (enable "Books API") and paste it here.
const API_KEY = ''

export const googleBookService = {
    query,
}

// Searches the Google Books API. Results are cached by search text,
// so repeating a search doesn't call the API again.
// If the API fails, it answers with matching sample books instead.
function query(txt) {
    txt = txt.trim().toLowerCase()
    if (!txt) return Promise.resolve([])

    const cache = utilService.loadFromStorage(CACHE_KEY) || {}
    if (cache[txt]) return Promise.resolve(cache[txt])

    const keyParam = API_KEY ? `&key=${API_KEY}` : ''
    return fetch(API_URL + encodeURIComponent(txt) + keyParam)
        .then(res => {
            if (!res.ok) throw new Error(`Google Books API answered with status ${res.status}`)
            return res.json()
        })
        .then(data => {
            const books = data.items || []
            cache[txt] = books
            utilService.saveToStorage(CACHE_KEY, cache)
            return books
        })
        .catch(err => {
            console.log(`${err.message} - using sample books instead`)
            return _queryDemo(txt)
        })
}

function _queryDemo(txt) {
    const regExp = new RegExp(txt, 'i')
    return googleBooksDemo.filter(book => regExp.test(book.volumeInfo.title))
}
