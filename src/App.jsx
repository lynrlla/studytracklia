
import { useState, useEffect } from "react"

import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"
import SummaryCard from "./components/SummaryCard"
import TaskForm from "./components/TaskForm"
import TaskList from "./components/TaskList"

import "./App.css"

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("studytracklia-tasks")
    return savedTasks ? JSON.parse(savedTasks) : []
  })

  const [activeMenu, setActiveMenu] = useState("Dashboard")
  const [searchTerm, setSearchTerm] = useState("")

const [statusFilter, setStatusFilter] = useState("Semua")
const [sortOrder, setSortOrder] = useState("terdekat")

  const [profile, setProfile] = useState(() => {
  const savedProfile = localStorage.getItem("studytracklia-profile")

  return savedProfile
    ? JSON.parse(savedProfile)
    : {
        nama: "",
        nim: "",
        prodi: "",
        semester: "",
        universitas: "",
      }
})

const handleProfileChange = (event) => {
  const { name, value } = event.target

  setProfile((prev) => ({
    ...prev,
    [name]: value,
  }))
}

const saveProfile = (event) => {
  event.preventDefault()

  localStorage.setItem(
    "studytracklia-profile",
    JSON.stringify(profile)
  )

  alert("Profil berhasil disimpan!")
}

  useEffect(() => {
    localStorage.setItem(
      "studytracklia-tasks",
      JSON.stringify(tasks)
    )
  }, [tasks])

  const addTask = (newTask) => {
    setTasks((prevTasks) => [
      ...prevTasks,
      {
        id: Date.now(),
        ...newTask,
        completed: false,
      },
    ])
  }

  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    )
  }
  
  const editTask = (id, updatedTask) => {
  setTasks((prevTasks) =>
    prevTasks.map((task) =>
      task.id === id
        ? { ...task, ...updatedTask }
        : task
    )
  )
}

  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  const totalTasks = tasks.length
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length
  const pendingTasks = totalTasks - completedTasks

const filteredTasks = tasks
  .filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.course.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .filter((task) => {
    if (statusFilter === "Selesai") return task.completed
    if (statusFilter === "Belum Selesai") return !task.completed
    return true
  })
  .sort((a, b) => {
    if (sortOrder === "terdekat") {
      return a.deadline.localeCompare(b.deadline)
    }

    return b.deadline.localeCompare(a.deadline)
  })

  return (
    <div className="app">
      <Navbar />

      <div className="main-layout">
        <Sidebar
          activeMenu={activeMenu}
          onNavigate={setActiveMenu}
        />

        <main className="content">
{activeMenu === "Dashboard" && (
  <>
    <h1>Dashboard Tugas Kuliah</h1>
    <p>Kelola semua tugas kuliahmu dengan lebih mudah.</p>

    <div className="summary-container">
      <SummaryCard
        title="Total Tugas"
        value={totalTasks}
        description="Semua tugas"
      />

      <SummaryCard
        title="Tugas Selesai"
        value={completedTasks}
        description="Sudah dikerjakan"
      />

      <SummaryCard
        title="Belum Selesai"
        value={pendingTasks}
        description="Perlu dikerjakan"
      />
    </div>

    <TaskForm onAddTask={addTask} />

    <div className="search-box">
      <input
        type="text"
        placeholder="Cari nama tugas atau mata kuliah..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />
    </div>
        <div className="filter-sort">
  <select
    value={statusFilter}
    onChange={(event) => setStatusFilter(event.target.value)}
  >
    <option value="Semua">Semua Status</option>
    <option value="Belum Selesai">Belum Selesai</option>
    <option value="Selesai">Selesai</option>
  </select>

  <select
    value={sortOrder}
    onChange={(event) => setSortOrder(event.target.value)}
  >
    <option value="terdekat">Deadline Terdekat</option>
    <option value="terjauh">Deadline Terjauh</option>
  </select>
</div>

    <TaskList
  tasks={filteredTasks}
  onDelete={deleteTask}
  onToggle={toggleTask}
  onEdit={editTask}
/>
  </>
)}

{activeMenu === "Semua Tugas" && (
  <>
    <h1>Semua Tugas</h1>
    <p>Daftar seluruh tugas kuliahmu.</p>

    <TaskList
  tasks={tasks}
  onDelete={deleteTask}
  onToggle={toggleTask}
  onEdit={editTask}
/>
  </>
)}
          {activeMenu === "Tugas Selesai" && (
            <>
              <h1>Tugas Selesai</h1>
              <p>Daftar tugas yang sudah kamu selesaikan.</p>

              <TaskList
  tasks={tasks.filter((task) => task.completed)}
  onDelete={deleteTask}
  onToggle={toggleTask}
  onEdit={editTask}
/>
            </>
          )}

{activeMenu === "Profil Mahasiswa" && (
  <>
    <h1>Profil Mahasiswa</h1>
    <p>Kelola informasi profil mahasiswa.</p>

    <div className="task-form">
      <h2>Edit Profil</h2>

      <form onSubmit={saveProfile}>
        <input
          type="text"
          name="nama"
          placeholder="Nama lengkap"
          value={profile.nama}
          onChange={handleProfileChange}
          required
        />

        <input
          type="text"
          name="nim"
          placeholder="NIM"
          value={profile.nim}
          onChange={handleProfileChange}
          required
        />

        <input
          type="text"
          name="prodi"
          placeholder="Program Studi"
          value={profile.prodi}
          onChange={handleProfileChange}
          required
        />

        <input
          type="number"
          name="semester"
          placeholder="Semester"
          value={profile.semester}
          onChange={handleProfileChange}
          min="1"
          max="14"
          required
        />

        <input
          type="text"
          name="universitas"
          placeholder="Nama Universitas"
          value={profile.universitas}
          onChange={handleProfileChange}
          required
        />

        <button type="submit">
          Simpan Profil
        </button>
      </form>
    </div>

    <div className="task-list">
      <h2>Profil Saya</h2>
      <p><strong>Nama:</strong> {profile.nama || "-"}</p>
      <p><strong>NIM:</strong> {profile.nim || "-"}</p>
      <p><strong>Program Studi:</strong> {profile.prodi || "-"}</p>
      <p><strong>Semester:</strong> {profile.semester || "-"}</p>
      <p><strong>Universitas:</strong> {profile.universitas || "-"}</p>
    </div>
  </>
)}
        </main>
      </div>
    </div>
  )
}

export default App
