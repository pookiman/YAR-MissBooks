import { LongTxt } from '../cmps/LongTxt.jsx'

const { NavLink, Outlet } = ReactRouterDOM

const aboutTxt = 'Miss Books started as a small exercise in building a React app without a build step. ' +
    'It manages a collection of books: you can list them, filter them by title, author, price and category, ' +
    'see the full details of each book, and add or edit books using a form. ' +
    'All the data is kept in your browser\'s localStorage, behind a service that answers with Promises, ' +
    'just like a real server would.'

export function AboutUs() {
    return (
        <section className="about-us">
            <h2>About Us</h2>
            <LongTxt txt={aboutTxt} />

            {/* Nested routes: /about/team and /about/goal render inside the <Outlet> below */}
            <nav className="about-nav">
                <NavLink to="team">Our Team</NavLink>
                <NavLink to="goal">Our Goal</NavLink>
            </nav>
            <Outlet />
        </section>
    )
}
