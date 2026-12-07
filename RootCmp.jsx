import { AppHeader } from './cmps/AppHeader.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { AboutUs } from './pages/AboutUs.jsx'
import { BookIndex } from './pages/BookIndex.jsx'

const { useState } = React

export function App() {
    const [page, setPage] = useState('home')

    return (
        <section className="app">
            <AppHeader page={page} onSetPage={setPage} />

            <main className="main-layout">
                {page === 'home' && <HomePage onSetPage={setPage} />}
                {page === 'about' && <AboutUs />}
                {page === 'book' && <BookIndex />}
            </main>
        </section>
    )
}
