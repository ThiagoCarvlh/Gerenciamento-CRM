/**
 * Calcula dias de atraso a partir da data de vencimento
 */
export function diasAtraso(venc: string): number {
  const hoje = new Date()
  const v = new Date(venc)
  const diff = Math.floor((hoje.getTime() - v.getTime()) / (1000 * 60 * 60 * 24))
  return Math.max(0, diff)
}

/**
 * Calcula encargos por atraso conforme regras do contrato:
 * - Juros: 1% ao dia sobre o valor da cobrança
 * - Multa: 2% única sobre o valor original
 */
export function calcEncargos(valor: number, diasAtr: number): {
  juros: number
  multa: number
  total: number
} {
  const multa = valor * 0.02
  const juros = valor * 0.01 * diasAtr
  return { juros, multa, total: valor + juros + multa }
}
