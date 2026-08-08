import { useContext } from 'react'
import { StudentContext } from '../context/StudentContext.jsx'

export default function StudentCard({ student, showRemove = false }) {
  const { addFavourite, removeFavourite, isFavourite } = useContext(StudentContext)
  const favourited = isFavourite(student.id)

  return (
    <div className="flex items-center justify-between bg-white rounded-lg shadow p-4 border border-slate-200">
      <div>
        <p className="font-semibold text-slate-800">{student.name}</p>
        <p className="text-sm text-slate-500">Roll No: {student.roll}</p>
      </div>

      {showRemove ? (
        <button
          onClick={() => removeFavourite(student.id)}
          className="px-3 py-1.5 rounded-md bg-red-500 hover:bg-red-600 text-white text-sm font-medium transition"
        >
          Remove
        </button>
      ) : (
        <button
          onClick={() => addFavourite(student)}
          disabled={favourited}
          className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
            favourited
              ? 'bg-green-100 text-green-700 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          {favourited ? 'Added ✓' : 'Add to Favourite'}
        </button>
      )}
    </div>
  )
}
