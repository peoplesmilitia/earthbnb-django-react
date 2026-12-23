import { useState } from 'react'

function DrawerLayout({ sidebar, children, title }) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <div className={`drawer min-h-screen ${isOpen ? 'lg:drawer-open' : ''}`}>
      <input id="site-drawer" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex flex-col">
        <div className="px-4 pt-4 flex items-center gap-2 w-fit">
          <label
            htmlFor="site-drawer"
            className="btn btn-sm btn-ghost border border-base-300 text-base-content/70 hover:text-base-content hover:bg-base-200 rounded-lg lg:hidden items-center gap-1.5 font-medium"
            aria-label="Open sidebar"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            {title && <span>{title}</span>}
          </label>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="btn btn-sm btn-ghost border border-base-300 text-base-content/70 hover:text-base-content hover:bg-base-200 rounded-lg hidden lg:flex items-center gap-1.5 font-medium"
            aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            <svg
              className={`w-4 h-4 transition-transform duration-200 ${isOpen ? '' : 'rotate-180'}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {title ? <span>{title}</span> : <span>{isOpen ? 'Hide Filters' : 'Filters'}</span>}
          </button>
        </div>

        {children}
      </div>

      <div className="drawer-side z-20">
        <label htmlFor="site-drawer" className="drawer-overlay" />
        <aside className="w-64 min-h-full bg-base-200 border-r border-base-300 p-4">
          {title && <h2 className="text-lg font-bold mb-4">{title}</h2>}
          {sidebar}
        </aside>
      </div>
    </div>
  )
}

export default DrawerLayout