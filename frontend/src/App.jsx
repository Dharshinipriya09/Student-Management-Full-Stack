
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [register, setRegister] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)

  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('students')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students))
  }, [students])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!name.trim() || !register.trim() ||
        !email.trim() || !department.trim()) {
      alert('Please fill all fields')
      return
    }

    if (editingId !== null) {
      setStudents(prev =>
        prev.map(student =>
          student.id === editingId
            ? { ...student, name, register, email, department }
            : student
        )
      )
      alert('Student updated successfully!')
    } else {
      const newStudent = {
        id: Date.now(),
        name,
        register,
        email,
        department
      }

      setStudents(prev => [...prev, newStudent])
      alert('Student added successfully!')
    }

    clearForm()
  }

  const clearForm = () => {
    setName('')
    setRegister('')
    setEmail('')
    setDepartment('')
    setEditingId(null)
  }

  const editStudent = (student) => {
    setName(student.name)
    setRegister(student.register)
    setEmail(student.email)
    setDepartment(student.department)
    setEditingId(student.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const deleteStudent = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setStudents(prev => prev.filter(student => student.id !== id))
    }
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.register.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <header>
        <h1>Student Management System</h1>
        <p>Manage Your Students Easily</p>
      </header>

      <main>
        <section className="form-section">
          <h2>{editingId !== null ? 'Edit Student' : 'Add New Student'}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Student Name"
              value={name}
              onChange={e => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Register Number"
              value={register}
              onChange={e => setRegister(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />

            <input
              type="text"
              placeholder="Department"
              value={department}
              onChange={e => setDepartment(e.target.value)}
            />

            <button type="submit">
              {editingId !== null ? 'Update Student' : 'Add Student'}
            </button>

            {editingId !== null && (
              <button type="button" onClick={clearForm}>
                Cancel Edit
              </button>
            )}
          </form>
        </section>

        <section className="students-section">
          <h2>Registered Students ({students.length})</h2>

          <input
            type="text"
            placeholder="Search by name or register number"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          {filteredStudents.length === 0 ? (
            <p>No students found.</p>
          ) : (
            filteredStudents.map(student => (
              <div className="student-card" key={student.id}>
                <h3>{student.name}</h3>
                <p>Register No: {student.register}</p>
                <p>Email: {student.email}</p>
                <p>Department: {student.department}</p>

                <button
                  type="button"
                  onClick={() => editStudent(student)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  )
}

export default App
