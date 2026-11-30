import { useState } from "react"

function TaskCard({ task, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)

  const [editedTask, setEditedTask] = useState({
    title: task.title,
    course: task.course,
    deadline: task.deadline,
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setEditedTask((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = () => {
    if (
      !editedTask.title.trim() ||
      !editedTask.course.trim() ||
      !editedTask.deadline
    ) {
      alert("Semua data tugas harus diisi!")
      return
    }

    onEdit(task.id, editedTask)
    setIsEditing(false)
  }

  return (
    <div className="task-card">
      {isEditing ? (
        <div>
          <h3>Edit Tugas</h3>

          <input
            type="text"
            name="title"
            value={editedTask.title}
            onChange={handleChange}
            placeholder="Nama tugas"
          />

          <input
            type="text"
            name="course"
            value={editedTask.course}
            onChange={handleChange}
            placeholder="Nama mata kuliah"
          />

          <input
            type="date"
            name="deadline"
            value={editedTask.deadline}
            onChange={handleChange}
          />

          <div className="task-actions">
            <button onClick={handleSave}>
              Simpan Perubahan
            </button>

            <button onClick={() => setIsEditing(false)}>
              Batal
            </button>
          </div>
        </div>
      ) : (
        <>
          <div>
            <h3>{task.title}</h3>
            <p>{task.course}</p>
            <p>Deadline: {task.deadline}</p>
          </div>

          <div className="task-actions">
            <button onClick={() => setIsEditing(true)}>
              Edit
            </button>

            <button onClick={() => onToggle(task.id)}>
              {task.completed ? "Batalkan Selesai" : "Tandai Selesai"}
            </button>

            <button onClick={() => onDelete(task.id)}>
              Hapus
            </button>
          </div>

          <p>
            Status: {task.completed ? "Selesai" : "Belum Selesai"}
          </p>
        </>
      )}
    </div>
  )
}

export default TaskCard