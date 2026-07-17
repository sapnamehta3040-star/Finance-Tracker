import { NavLink, Outlet } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Overview' },
  { to: '/spending', label: 'Spending' },
  { to: '/income', label: 'Income' },
  { to: '/fire', label: 'FIRE Goals' },
  { to: '/credit-cards', label: 'Credit Cards' },
  { to: '/import', label: 'Import Data' },
];

export default function Layout() {
  return (
    <div className="flex min-h-screen">
      <aside
        className="w-56 shrink-0 border-r p-4 flex flex-col gap-1"
        style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
      >
        <div className="text-lg font-semibold mb-4 px-2" style={{ color: 'var(--text)' }}>
          Finance Tracker
        </div>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'hover:bg-[var(--surface-2)]'
              }`
            }
            style={({ isActive }) => ({ color: isActive ? 'var(--accent)' : 'var(--text-muted)' })}
          >
            {item.label}
          </NavLink>
        ))}
      </aside>
      <main className="flex-1 p-6 max-w-6xl mx-auto w-full">
        <Outlet />
      </main>
    </div>
  );
}
