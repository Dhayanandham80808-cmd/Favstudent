import { createContext, useState } from 'react'

// 1. Create the context — inga dhaan global "store" create aaguthu
export const StudentContext = createContext()

// 2. Provider component — App.jsx la ithuku thaan wrap pannurom
export function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([])

  // Add student to favourites — duplicate check panren (same id already iruntha skip)
  const addFavourite = (student) => {
    setFavourites((prev) => {
      const alreadyExists = prev.some((s) => s.id === student.id)
      if (alreadyExists) return prev // no duplicates
      return [...prev, student]
    })
  }

  // Remove student from favourites using id
  const removeFavourite = (id) => {
    setFavourites((prev) => prev.filter((s) => s.id !== id))
  }

  // Helper — button la "Added ✓" nu kaatarathukku use pannalam
  const isFavourite = (id) => favourites.some((s) => s.id === id)

  const value = { favourites, addFavourite, removeFavourite, isFavourite }

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  )
}
