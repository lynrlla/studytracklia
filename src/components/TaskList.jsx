import TaskCard from "./TaskCard"

function TaskList({ tasks, onDelete, onToggle, onEdit }) {
  return (
    <section className="task-list">
      <h2>Daftar Tugas</h2>

      {tasks.length === 0 ? (
        <p>Belum ada tugas. Yuk, tambahkan tugas baru!</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDelete}
            onToggle={onToggle}
            onEdit={onEdit}
          />
        ))
      )}
    </section>
  )
}

export default TaskList