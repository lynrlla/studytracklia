
import { useState } from "react"

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("")
  const [course, setCourse] = useState("")
  const [deadline, setDeadline] = useState("")

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!title.trim() || !course.trim() || !deadline) {
      alert("Semua kolom harus diisi!")
      return
    }

    onAddTask({
      title,
      course,
      deadline,
    })

    setTitle("")
    setCourse("")
    setDeadline("")
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h3>Tambah Tugas Baru</h3>

      <input
        type="text"
        placeholder="Nama tugas"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <input
        type="text"
        placeholder="Nama mata kuliah"
        value={course}
        onChange={(event) => setCourse(event.target.value)}
      />

      <input
        type="date"
        value={deadline}
        onChange={(event) => setDeadline(event.target.value)}
      />

      <button type="submit">Tambah Tugas</button>
    </form>
  )
}

export default TaskForm
