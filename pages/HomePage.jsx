
export function HomePage({ onSetPage }) {
    return (
        <section className="home-page">
            <h2>Welcome to Miss Books</h2>
            <p>Your little library: browse, search, add and manage your favorite books.</p>
            <button onClick={() => onSetPage('book')}>Browse the books</button>
        </section>
    )
}
