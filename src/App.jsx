import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { StudentProvider } from './context/StudentContext.jsx'
import StudentList from './pages/StudentList.jsx'
import Favourites from './pages/Favourites.jsx'

function Nav() {
  const location = useLocation()

  const linkClass = (path) =>
    `px-4 py-2 rounded-md text-sm font-medium transition ${
      location.pathname === path
        ? 'bg-indigo-600 text-white'
        : 'text-slate-600 hover:bg-slate-200'
    }`

  return (
    <nav className="bg-white shadow-sm mb-6">
      <div className="max-w-2xl mx-auto flex gap-2 p-4">
        <Link to="/" className={linkClass('/')}>Student List</Link>
        <Link to="/favourites" className={linkClass('/favourites')}>Favourites</Link>
      </div>
    </nav>
  )
}

export default function App() {
  return (
    // StudentProvider App full-a wrap pannurom, so evlo pages irunthalum
    // favourites data anga access panna mudiyum (global state)
    <StudentProvider>
      <Nav />
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </StudentProvider>
  )
}
