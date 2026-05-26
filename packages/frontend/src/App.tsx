import './App.css'

function App() {
  return (
    <>
      <header>
        <h1>hunnu-labs</h1>
        <p>A programming language laboratory</p>
      </header>
      <main>
        <section>
          <h2>Projects</h2>
          <div className="project-grid">
            <div className="project-card">
              <h3>hunnu-lang</h3>
              <p>A lightweight, expression-oriented programming language</p>
              <a href="https://github.com/hunnu-labs/hunnu-lang">View on GitHub</a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <p>&copy; 2026 hunnu-labs</p>
      </footer>
    </>
  )
}

export default App
