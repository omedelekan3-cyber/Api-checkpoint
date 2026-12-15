import UserList from './UserList.jsx'
import './App.css'

function App() {
  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="eyebrow">THE PEOPLE DIRECTORY</p>
        <h1>Good work starts with <span>good people.</span></h1>
        <p className="page-intro">
          Get to know the people behind the names. Search the directory and
          open a profile for the details.
        </p>
      </header>
      <UserList />
      <footer className="page-footer">A little more connected, one person at a time.</footer>
    </main>
  )
}

export default App
