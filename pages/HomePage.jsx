const { Link } = ReactRouterDOM

export function HomePage() {
    return (
        <section className="home-page animate__animated animate__fadeIn">
            <h2>Welcome to Miss Books</h2>
            <p>Your little library: browse, search, add and manage your favorite books.</p>
            <Link to="/book" className="btn">Browse the books</Link>
        </section>
    )
}
