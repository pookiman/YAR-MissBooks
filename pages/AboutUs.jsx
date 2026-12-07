import { LongTxt } from '../cmps/LongTxt.jsx'

const aboutTxt = 'Miss Books started as a small exercise in building a React app without a build step. ' +
    'It manages a collection of books: you can list them, filter them by title, author, price and category, ' +
    'see the full details of each book, and add or edit books using a form. ' +
    'All the data is kept in your browser\'s localStorage, behind a service that answers with Promises, ' +
    'just like a real server would.'

// An experimenting page: a playground for trying out components
export function AboutUs() {
    return (
        <section className="about-us">
            <h2>About Us</h2>
            <LongTxt txt={aboutTxt} />
            <h3>LongTxt with length=40</h3>
            <LongTxt txt={aboutTxt} length={40} />
        </section>
    )
}
