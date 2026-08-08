import { useContext } from 'react'
import { StudentContext } from '../context/StudentContext.jsx'
import StudentCard from '../components/StudentCard.jsx'

export default function Favourites() {
  const { favourites } = useContext(StudentContext)

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Favourite Students</h1>

      {favourites.length === 0 ? (
        <p className="text-slate-500 italic">No favourite students added yet</p>
      ) : (
        <div className="space-y-3">
          {favourites.map((student) => (
            <StudentCard key={student.id} student={student} showRemove />
          ))}
        </div>
      )}
    </div>
  )
}
