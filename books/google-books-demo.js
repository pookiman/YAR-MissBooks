// Sample results in the same format the Google Books API returns (only the fields we use).
// googleBookService falls back to these when the real API can't be reached.
export const googleBooksDemo = [
    _demoBook('demoG3Musk', 'The Three Musketeers', ['Alexandre Dumas'], '1844', 'Fiction', 625),
    _demoBook('demoG3Bear', 'The Three Bears', ['Robert Southey'], '1837', 'Juvenile Fiction', 32),
    _demoBook('demoG3Gift', 'The Three Gifts', ['Ann Example'], '2015', 'Fiction', 210),
    _demoBook('demoG3Yugo', 'The Three Yugoslavias', ['Sabrina P. Ramet'], '2006', 'History', 814),
    _demoBook('demoGHarry', 'Harry Potter and the Philosopher\'s Stone', ['J. K. Rowling'], '1997', 'Juvenile Fiction', 223),
    _demoBook('demoGHobbt', 'The Hobbit', ['J. R. R. Tolkien'], '1937', 'Fiction', 310),
    _demoBook('demoGEloq', 'Eloquent JavaScript', ['Marijn Haverbeke'], '2018', 'Computers', 472),
    _demoBook('demoGClean', 'Clean Code', ['Robert C. Martin'], '2008', 'Computers', 464),
    _demoBook('demoGPrinc', 'The Little Prince', ['Antoine de Saint-Exupéry'], '1943', 'Fiction', 96),
    _demoBook('demoGDune', 'Dune', ['Frank Herbert'], '1965', 'Fiction', 412),
]

function _demoBook(id, title, authors, publishedDate, category, pageCount) {
    return {
        id,
        volumeInfo: {
            title,
            authors,
            publishedDate,
            description: `${title} by ${authors.join(', ')} - a sample book used while the Google Books API is not available.`,
            pageCount,
            categories: [category],
            language: 'en',
        },
    }
}
