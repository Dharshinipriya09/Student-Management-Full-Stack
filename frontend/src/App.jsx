
import { useState, useEffect } from 'react'
import './App.css'

const API = 'https://student-management-rest-api-production-508b1983.up.railway.app/api/students'

function App() {
  const [name, setName] = useState('')
  const [register, setRegister] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchStudents = async () => {
    try {
      const response = await fetch(API)
      if (!response.ok) throw new Error('Failed to load students')

      const data = await response.json()

      setStudents(data.map(student => ({
        id: student.id,
        name: student.name,
        register: student.register_number,
        email: student.email,
        department: student.department
      })))
    } catch (error) {
      alert('Unable to load students. Please check backend.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const clearForm = () => {
    setName('')
    setRegister('')
    setEmail('')
    setDepartment('')
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!name.trim() || !register.trim() ||
        !email.trim() || !department.trim()) {
      alert('Please fill all fields')
      return
    }

    const studentData = {
      name,
      register_number: register,
      email,
      department
    }

    try {
      const response = await fetch(
        editingId !== null ? `${API}/${editingId}` : API,
        {
          method: editingId !== null ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(studentData)
        }
      )

      if (!response.ok) {
        throw new Error(await response.text())
      }

      alert(editingId !== null
        ? 'Student updated successfully!'
        : 'Student added successfully!')

      clearForm()
      await fetchStudents()
    } catch (error) {
      alert('Operation failed: ' + error.message)
      console.error(error)
    }
  }

  const editStudent = (student) => {
    setName(student.name)
    setRegister(student.register)
    setEmail(student.email)
    setDepartment(student.department)
    setEditingId(student.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const deleteStudent = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error(await response.text())
      }

      alert('Student deleted successfully!')
      await fetchStudents()
    } catch (error) {
      alert('Delete failed: ' + error.message)
      console.error(error)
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

          {loading ? (
            <p>Loading students...</p>
          ) : filteredStudents.length === 0 ? (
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
