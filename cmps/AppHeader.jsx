
export function AppHeader({ page, onSetPage }) {
    const pages = [
        { name: 'home', label: 'Home' },
        { name: 'about', label: 'About' },
        { name: 'book', label: 'Books' },
    ]

    function onNavClick(ev, pageName) {
        ev.preventDefault()
        onSetPage(pageName)
    }

    return (
        <header className="app-header">
            <section className="main-layout flex justify-between align-center">
                <h1>📚 Miss Books</h1>
                <nav className="app-nav">
                    {pages.map(({ name, label }) => (
                        <a
                            key={name}
                            href="#"
                            className={page === name ? 'active' : ''}
                            onClick={ev => onNavClick(ev, name)}
                        >
                            {label}
                        </a>
                    ))}
                </nav>
            </section>
        </header>
    )
}
