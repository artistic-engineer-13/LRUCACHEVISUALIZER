import { Bell, Command, Menu, Search } from 'lucide-react'

function TopNavbar({ onOpenMobileSidebar, pageTitle }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-slate-100/85 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={18} />
          </button>
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
              LRU Cache Visualizer
            </p>
            <h1 className="truncate text-lg font-semibold text-slate-900">{pageTitle}</h1>
          </div>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-500 shadow-sm"
          >
            <Search size={16} />
            <span>Quick search</span>
            <span className="ml-2 inline-flex items-center gap-1 rounded-md border border-slate-200 px-1.5 py-0.5 text-xs text-slate-400">
              <Command size={12} />
              K
            </span>
          </button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm"
            aria-label="Notifications"
          >
            <Bell size={16} />
          </button>
          <div className="inline-flex h-10 items-center rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm">
            RT
          </div>
        </div>
      </div>
    </header>
  )
}

export default TopNavbar
