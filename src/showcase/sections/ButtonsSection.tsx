import { useState } from 'react'
import { Button } from '@/shared/components/ui'
import { Plus, ArrowRight, Download } from 'lucide-react'

const VARIANTS = ['primary', 'secondary', 'ghost', 'destructive'] as const
const SIZES = ['sm', 'md', 'lg'] as const

export function ButtonsSection() {
  const [loading, setLoading] = useState(false)

  return (
    <section id="buttons" className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Botões</h2>
        <p className="mt-1 text-sm text-slate-500">
          4 variantes × 3 tamanhos, com estados de carregamento, ícone e desabilitado.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {VARIANTS.map((variant) => (
          <div key={variant} className="flex flex-wrap items-center gap-3">
            <span className="w-24 shrink-0 text-xs font-medium capitalize text-slate-400">
              {variant}
            </span>
            {SIZES.map((size) => (
              <Button key={size} variant={variant} size={size}>
                {variant === 'destructive' ? 'Excluir' : 'Continuar'}
              </Button>
            ))}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button leftIcon={<Plus size={16} />}>Novo cliente</Button>
        <Button variant="secondary" rightIcon={<ArrowRight size={16} />}>
          Próximo
        </Button>
        <Button variant="ghost" leftIcon={<Download size={16} />}>
          Baixar
        </Button>
        <Button disabled>Desabilitado</Button>
        <Button
          isLoading={loading}
          onClick={() => {
            setLoading(true)
            setTimeout(() => setLoading(false), 1500)
          }}
        >
          {loading ? 'Enviando…' : 'Simular carregamento'}
        </Button>
      </div>
    </section>
  )
}
