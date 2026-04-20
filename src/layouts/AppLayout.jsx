import { useMemo, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AppSidebar from '../components/AppSidebar'
import TopNavbar from '../components/TopNavbar'

const pageTitles = {
  '/': 'Dashboard',
  '/visualizer': 'Visualizer',
  '/theory': 'Theory',
}

function AppLayout() {
  const location = useLocation()
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  const pageTitle = useMemo(
    () => pageTitles[location.pathname] ?? 'LRU Cache Visualizer',
    [location.pathname],
  )

  return (
    <div className="min-h-full bg-slate-100 text-slate-900">
      <div className="flex min-h-full">
        <AppSidebar
          collapsed={isSidebarCollapsed}
          mobileOpen={isMobileSidebarOpen}
          onToggle={() => setIsSidebarCollapsed((current) => !current)}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        <div className="flex min-h-full min-w-0 flex-1 flex-col">
          <TopNavbar
            pageTitle={pageTitle}
            onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
          />

          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto w-full max-w-7xl">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default AppLayout
