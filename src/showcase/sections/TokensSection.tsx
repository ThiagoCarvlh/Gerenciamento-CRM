const COLORS = [
  { name: 'primary', className: 'bg-primary' },
  { name: 'primary-light', className: 'bg-primary-light' },
  { name: 'accent', className: 'bg-accent' },
  { name: 'accent-light', className: 'bg-accent-light' },
  { name: 'success', className: 'bg-success' },
  { name: 'warning', className: 'bg-warning' },
  { name: 'error', className: 'bg-error' },
]

const SLATE = [
  { name: 'slate-50', className: 'bg-slate-50' },
  { name: 'slate-100', className: 'bg-slate-100' },
  { name: 'slate-200', className: 'bg-slate-200' },
  { name: 'slate-300', className: 'bg-slate-300' },
  { name: 'slate-400', className: 'bg-slate-400' },
  { name: 'slate-500', className: 'bg-slate-500' },
  { name: 'slate-600', className: 'bg-slate-600' },
  { name: 'slate-700', className: 'bg-slate-700' },
  { name: 'slate-800', className: 'bg-slate-800' },
  { name: 'slate-900', className: 'bg-slate-900' },
]

const RADII = [
  { name: 'rounded-control (10px)', className: 'rounded-control' },
  { name: 'rounded-card (16px)', className: 'rounded-card' },
  { name: 'rounded-badge (20px)', className: 'rounded-badge' },
]

const SHADOWS = [
  { name: 'shadow-card', className: 'shadow-card' },
  { name: 'shadow-card-hover', className: 'shadow-card-hover' },
  { name: 'shadow-button', className: 'shadow-button' },
  { name: 'shadow-modal', className: 'shadow-modal' },
]

export function TokensSection() {
  return (
    <section id="tokens" className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Tokens</h2>
        <p className="mt-1 text-sm text-slate-500">
          Cores, sombras, raios e tipografia que sustentam todo o sistema.
        </p>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Cores semânticas
        </h3>
        <div className="flex flex-wrap gap-4">
          {COLORS.map((c) => (
            <div key={c.name} className="flex flex-col items-center gap-2">
              <div className={`size-16 rounded-2xl shadow-card ${c.className}`} />
              <span className="text-xs text-slate-500">{c.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Escala neutra
        </h3>
        <div className="flex flex-wrap gap-3">
          {SLATE.map((s) => (
            <div key={s.name} className="flex flex-col items-center gap-2">
              <div className={`size-12 rounded-xl ${s.className}`} />
              <span className="text-[10px] text-slate-400">{s.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Raios</h3>
        <div className="flex flex-wrap gap-6">
          {RADII.map((r) => (
            <div key={r.name} className="flex flex-col items-center gap-2">
              <div className={`size-16 border border-primary/20 bg-primary/10 ${r.className}`} />
              <span className="text-xs text-slate-500">{r.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Sombras</h3>
        <div className="flex flex-wrap gap-8">
          {SHADOWS.map((s) => (
            <div key={s.name} className="flex flex-col items-center gap-3">
              <div className={`size-16 rounded-card bg-white ${s.className}`} />
              <span className="text-xs text-slate-500">{s.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Tipografia
        </h3>
        <div className="flex flex-col gap-2">
          <p className="font-display text-xl font-bold text-slate-900">
            Bricolage Grotesque — usada em títulos
          </p>
          <p className="font-sans text-base text-slate-700">
            DM Sans — usada no texto padrão da interface
          </p>
          <p className="font-mono text-sm text-slate-600">Geist Mono — usada em números e códigos</p>
        </div>
      </div>
    </section>
  )
}
