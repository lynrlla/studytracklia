
function Sidebar({ activeMenu, onNavigate }) {
  const menus = [
    "Dashboard",
    "Semua Tugas",
    "Tugas Selesai",
    "Profil Mahasiswa",
  ]

  return (
    <aside className="sidebar">
      <h3>Menu</h3>

      <ul>
        {menus.map((menu) => (
          <li
            key={menu}
            className={activeMenu === menu ? "active" : ""}
            onClick={() => onNavigate(menu)}
          >
            {menu}
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default Sidebar
