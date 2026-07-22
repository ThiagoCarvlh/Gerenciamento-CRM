export type CobrancaStatus = 'pago' | 'aberto' | 'atrasado' | 'aguardando'

export interface Cobranca {
  id: string
  parcela: number
  totalParcelas: number
  valor: number
  valorAtualizado?: number
  vencimento: string
  pagamento?: string
  status: CobrancaStatus
  boleto?: string
}

export interface ClienteFinanceiro {
  clientId: string
  valorTotal: number
  entrada: number
  entradaPaga: boolean
  saldo: number
  parcelas: number
  objetivoAtingido: boolean
  cobrancas: Cobranca[]
}

export type FinFilter = 'todos' | 'em_dia' | 'atrasado' | 'aguardando'
