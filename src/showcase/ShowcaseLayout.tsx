import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const SECTIONS = [
  { id: 'tokens', label: 'Tokens' },
  { id: 'buttons', label: 'Botões' },
  { id: 'forms', label: 'Formulário' },
  { id: 'selection', label: 'Seleção' },
  { id: 'tabs', label: 'Abas' },
  { id: 'cards', label: 'Cartões' },
  { id: 'dialog', label: 'Diálogo' },
  { id: 'badges-avatars', label: 'Selos & Avatares' },
  { id: 'nav-item', label: 'Navegação' },
  { id: 'data-list', label: 'Lista de Dados' },
]

export function ShowcaseLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--bg-app)]">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="font-display text-lg font-bold text-slate-900">Nexus CRM — Design System</p>
            <p className="text-xs text-slate-500">Biblioteca de componentes visuais</p>
          </div>
          <Link to="/" className="text-sm font-medium text-primary hover:underline">
            ← Voltar ao app
          </Link>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-6 pb-3">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </header>
      <main className="mx-auto flex max-w-6xl flex-col gap-20 px-6 py-12">{children}</main>
    </div>
  )
}
