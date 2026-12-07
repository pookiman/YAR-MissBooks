const { NavLink } = ReactRouterDOM

export function AppHeader() {
    return (
        <header className="app-header">
            <section className="main-layout flex justify-between align-center">
                <h1>📚 Miss Books</h1>
                <nav className="app-nav">
                    {/* NavLink adds the 'active' class by itself when its route is the current one */}
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/book">Books</NavLink>
                </nav>
            </section>
        </header>
    )
}
