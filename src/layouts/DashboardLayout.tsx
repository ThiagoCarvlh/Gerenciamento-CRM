import { NavLink, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/features/auth'
import { IcoHome, IcoUsers, IcoMail, IcoFinance, IcoLogo } from '@/shared/components/icons/Icons'
import { ROUTES } from '@/shared/constants/routes'

const navItems = [
  { to: ROUTES.DASHBOARD,     label: 'Painel',       icon: <IcoHome /> },
  { to: ROUTES.CLIENTS,       label: 'Clientes',     icon: <IcoUsers /> },
  { to: ROUTES.COMMUNICATION, label: 'Comunicação',  icon: <IcoMail /> },
  { to: ROUTES.FINANCIAL,     label: 'Financeiro',   icon: <IcoFinance /> },
]

export function DashboardLayout() {
  const user = useAuthStore((s) => s.user)

  return (
    <div className="app-shell">
      <aside className="sidebar">
        {/* Logo */}
        <div className="sidebar-logo">
          <div style={{
            width: 34, height: 34,
            background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
            borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.35)',
          }}>
            <IcoLogo />
          </div>
          <span style={{ fontSize: 17, fontWeight: 800, color: '#fff', fontFamily: "'Bricolage Grotesque', sans-serif", letterSpacing: '-0.4px' }}>
            Nexus CRM
          </span>
        </div>

        {/* Navigation */}
        <div style={{ padding: '0 0 8px', marginBottom: 6 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase', letterSpacing: '0.1em', padding: '0 22px', marginBottom: 8 }}>
            Menu
          </div>
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
            >
              {item.icon} {item.label}
            </NavLink>
          ))}
        </div>

        {/* Footer: User */}
        <div style={{ marginTop: 'auto', padding: '16px 18px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 700, color: '#fff', fontFamily: "'Bricolage Grotesque', sans-serif",
            }}>
              {user?.initials ?? 'U'}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>{user?.name ?? 'Usuário'}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>Administrador</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="page-content">
        <Outlet />
      </main>
    </div>
  )
}
