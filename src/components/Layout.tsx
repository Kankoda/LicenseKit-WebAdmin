import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setSidebarOpen(false), [location.pathname])

  return (
    <div className="app">
      <Sidebar open={sidebarOpen} />
      {sidebarOpen && <div className="backdrop" onClick={() => setSidebarOpen(false)} />}
      <div className="main">
        <Topbar onMenuClick={() => setSidebarOpen((open) => !open)} />
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
