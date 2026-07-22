import { NavItem } from '@/shared/components/ui'
import { Home, Users, Mail, DollarSign } from 'lucide-react'

export function NavItemSection() {
  return (
    <section id="nav-item" className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Item de Navegação</h2>
        <p className="mt-1 text-sm text-slate-500">
          Extraído do padrão da barra lateral, demonstrado isoladamente sobre fundo escuro.
        </p>
      </div>

      <div
        className="max-w-xs rounded-2xl p-3"
        style={{ background: 'linear-gradient(180deg, #0F172A 0%, #1a1145 100%)' }}
      >
        <NavItem to="/design-system" icon={<Home size={18} />} label="Painel" />
        <NavItem to="#" icon={<Users size={18} />} label="Clientes" />
        <NavItem to="#" icon={<Mail size={18} />} label="Comunicação" />
        <NavItem
          to="#"
          icon={<DollarSign size={18} />}
          label="Financeiro (indisponível)"
          disabled
        />
      </div>
    </section>
  )
}
