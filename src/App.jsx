import { useMemo, useState } from 'react'
import './App.css'

const initialBooks = [
  {
    id: 1,
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    category: 'Mystery',
    year: 2019,
    pages: 336,
    status: 'Available',
    member: '—',
  },
  {
    id: 2,
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self Help',
    year: 2021,
    pages: 320,
    status: 'Issued',
    member: 'Aisha',
  },
  {
    id: 3,
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'Fiction',
    year: 1988,
    pages: 208,
    status: 'Available',
    member: '—',
  },
  {
    id: 4,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Technology',
    year: 2008,
    pages: 464,
    status: 'Issued',
    member: 'Rahul',
  },
  {
    id: 5,
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'Classic',
    year: 1813,
    pages: 432,
    status: 'Available',
    member: '—',
  },
]

const defaultForm = {
  title: '',
  author: '',
  category: 'Fiction',
  year: 2025,
}

function App() {
  const [books, setBooks] = useState(initialBooks)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [form, setForm] = useState(defaultForm)

  const categories = useMemo(
    () => ['All', ...new Set(books.map((book) => book.category))],
    [books],
  )

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch = `${book.title} ${book.author}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
      const matchesCategory =
        selectedCategory === 'All' || book.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [books, searchTerm, selectedCategory])

  const totalBooks = books.length
  const availableBooks = books.filter((book) => book.status === 'Available').length
  const issuedBooks = totalBooks - availableBooks
  const activeMembers = new Set(
    books.filter((book) => book.status === 'Issued').map((book) => book.member),
  ).size

  const handleFormChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleAddBook = (event) => {
    event.preventDefault()

    if (!form.title.trim() || !form.author.trim()) {
      return
    }

    const newBook = {
      id: Date.now(),
      title: form.title.trim(),
      author: form.author.trim(),
      category: form.category,
      year: Number(form.year) || 2025,
      pages: 250,
      status: 'Available',
      member: '—',
    }

    setBooks((previous) => [newBook, ...previous])
    setForm(defaultForm)
  }

  const toggleBookStatus = (id) => {
    setBooks((previous) =>
      previous.map((book) => {
        if (book.id !== id) {
          return book
        }

        if (book.status === 'Available') {
          return {
            ...book,
            status: 'Issued',
            member: 'Member',
          }
        }

        return {
          ...book,
          status: 'Available',
          member: '—',
        }
      }),
    )
  }

  return (
    <div className="page-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Library management</p>
          <h1>BookNest Dashboard</h1>
        </div>
        <button type="button" className="primary-button">
          + Add new title
        </button>
      </header>

      <section className="stats-grid">
        <article className="stat-card accent">
          <span>Total Books</span>
          <strong>{totalBooks}</strong>
        </article>
        <article className="stat-card">
          <span>Available</span>
          <strong>{availableBooks}</strong>
        </article>
        <article className="stat-card">
          <span>Issued</span>
          <strong>{issuedBooks}</strong>
        </article>
        <article className="stat-card">
          <span>Active Members</span>
          <strong>{activeMembers}</strong>
        </article>
      </section>

      <main className="content-grid">
        <section className="panel form-panel">
          <div className="panel-header">
            <h2>Add a book</h2>
          </div>

          <form className="book-form" onSubmit={handleAddBook}>
            <label>
              <span>Book title</span>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleFormChange}
                placeholder="Enter title"
              />
            </label>

            <label>
              <span>Author</span>
              <input
                type="text"
                name="author"
                value={form.author}
                onChange={handleFormChange}
                placeholder="Enter author"
              />
            </label>

            <div className="two-column">
              <label>
                <span>Category</span>
                <select name="category" value={form.category} onChange={handleFormChange}>
                  <option value="Fiction">Fiction</option>
                  <option value="Mystery">Mystery</option>
                  <option value="Technology">Technology</option>
                  <option value="Self Help">Self Help</option>
                  <option value="Classic">Classic</option>
                </select>
              </label>

              <label>
                <span>Year</span>
                <input
                  type="number"
                  name="year"
                  min="1800"
                  max="2100"
                  value={form.year}
                  onChange={handleFormChange}
                />
              </label>
            </div>

            <button type="submit" className="primary-button wide-button">
              Save Book
            </button>
          </form>
        </section>

        <section className="panel library-panel">
          <div className="panel-header library-header">
            <h2>Catalog</h2>
            <div className="filters">
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by title or author"
              />

              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="book-grid">
            {filteredBooks.length > 0 ? (
              filteredBooks.map((book) => (
                <article key={book.id} className="book-card">
                  <div className="book-card-top">
                    <span className={`status-badge ${book.status.toLowerCase()}`}>
                      {book.status}
                    </span>
                    <span className="category-tag">{book.category}</span>
                  </div>

                  <h3>{book.title}</h3>
                  <p className="author-name">{book.author}</p>

                  <dl className="book-meta">
                    <div>
                      <dt>Year</dt>
                      <dd>{book.year}</dd>
                    </div>
                    <div>
                      <dt>Pages</dt>
                      <dd>{book.pages}</dd>
                    </div>
                  </dl>

                  <div className="member-row">
                    <span>Issued to</span>
                    <strong>{book.member}</strong>
                  </div>

                  <button
                    type="button"
                    className="action-button"
                    onClick={() => toggleBookStatus(book.id)}
                  >
                    {book.status === 'Available' ? 'Issue Book' : 'Return Book'}
                  </button>
                </article>
              ))
            ) : (
              <div className="empty-state">
                <h3>No books found</h3>
                <p>Try another search or add a new title to the collection.</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
