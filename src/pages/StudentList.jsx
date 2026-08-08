import students from '../data/students.js'
import StudentCard from '../components/StudentCard.jsx'

export default function StudentList() {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Student List</h1>
      <div className="space-y-3">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </div>
  )
}
