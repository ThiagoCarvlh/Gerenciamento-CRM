// ─── Formatting Utilities ────────────────────────────────────────────────────

export function fmtDate(iso: string): string {
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

export function fmtBirthDate(iso: string): string {
  const [y, m, d] = iso.split('-')
  const age = new Date().getFullYear() - parseInt(y)
  return `${d}/${m}/${y} · ${age} anos`
}

export function fmtCurrency(val: number): string {
  return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
