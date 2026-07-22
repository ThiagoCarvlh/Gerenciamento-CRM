import { DataList, DataListItem, Avatar, Badge } from '@/shared/components/ui'
import { ChevronRight } from 'lucide-react'

const ROWS = [
  {
    id: '1',
    title: 'Parcela 3/12',
    subtitle: 'Vencimento 10/08/2026',
    status: 'aberto' as const,
    color: '#4F46E5',
  },
  {
    id: '2',
    title: 'Parcela 2/12',
    subtitle: 'Pago em 05/07/2026',
    status: 'pago' as const,
    color: '#059669',
  },
  {
    id: '3',
    title: 'Parcela 1/12',
    subtitle: 'Vencimento 10/06/2026',
    status: 'atrasado' as const,
    color: '#E11D48',
  },
]

const STATUS_LABEL = { aberto: 'Em aberto', pago: 'Pago', atrasado: 'Atrasado' } as const
const STATUS_VARIANT = { aberto: 'info', pago: 'success', atrasado: 'error' } as const

export function DataListSection() {
  return (
    <section id="data-list" className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Lista de Dados</h2>
        <p className="mt-1 text-sm text-slate-500">
          Alternativa a tabelas monótonas — linhas ricas com avatar, status e ação.
        </p>
      </div>

      <DataList className="max-w-xl">
        {ROWS.map((row) => (
          <DataListItem
            key={row.id}
            interactive
            accentColor={row.color}
            leading={<Avatar initials={row.id} color={row.color} size={36} />}
            title={row.title}
            subtitle={row.subtitle}
            trailing={
              <div className="flex items-center gap-3">
                <Badge variant={STATUS_VARIANT[row.status]}>{STATUS_LABEL[row.status]}</Badge>
                <ChevronRight size={16} className="text-slate-300" />
              </div>
            }
          />
        ))}
      </DataList>
    </section>
  )
}
