import type { ClienteFinanceiro } from '../types/financial.types'

export const FINANCEIRO_DATA: ClienteFinanceiro[] = [
  {
    clientId: '1', valorTotal: 8500, entrada: 1000, entradaPaga: true, saldo: 7500, parcelas: 12, objetivoAtingido: true,
    cobrancas: [
      { id: 'f1-e', parcela: 0, totalParcelas: 12, valor: 1000, vencimento: '2026-07-08', pagamento: '2026-07-08', status: 'pago', boleto: 'BOL-20260708-001' },
      { id: 'f1-1', parcela: 1, totalParcelas: 12, valor: 625, vencimento: '2026-07-15', pagamento: '2026-07-15', status: 'pago', boleto: 'BOL-20260715-001' },
      { id: 'f1-2', parcela: 2, totalParcelas: 12, valor: 625, vencimento: '2026-08-15', status: 'aberto', boleto: 'BOL-20260815-001' },
      { id: 'f1-3', parcela: 3, totalParcelas: 12, valor: 625, vencimento: '2026-09-15', status: 'aguardando' },
      { id: 'f1-4', parcela: 4, totalParcelas: 12, valor: 625, vencimento: '2026-10-15', status: 'aguardando' },
      { id: 'f1-5', parcela: 5, totalParcelas: 12, valor: 625, vencimento: '2026-11-15', status: 'aguardando' },
    ],
  },
  {
    clientId: '2', valorTotal: 6000, entrada: 1000, entradaPaga: true, saldo: 5000, parcelas: 10, objetivoAtingido: true,
    cobrancas: [
      { id: 'f2-e', parcela: 0, totalParcelas: 10, valor: 1000, vencimento: '2026-07-04', pagamento: '2026-07-04', status: 'pago', boleto: 'BOL-20260704-002' },
      { id: 'f2-1', parcela: 1, totalParcelas: 10, valor: 500, vencimento: '2026-07-10', status: 'atrasado', boleto: 'BOL-20260710-002', valorAtualizado: 565 },
      { id: 'f2-2', parcela: 2, totalParcelas: 10, valor: 500, vencimento: '2026-08-10', status: 'aguardando' },
    ],
  },
  {
    clientId: '3', valorTotal: 12000, entrada: 1000, entradaPaga: true, saldo: 11000, parcelas: 18, objetivoAtingido: true,
    cobrancas: [
      { id: 'f3-e', parcela: 0, totalParcelas: 18, valor: 1000, vencimento: '2026-06-25', pagamento: '2026-06-25', status: 'pago', boleto: 'BOL-20260625-003' },
      { id: 'f3-1', parcela: 1, totalParcelas: 18, valor: 611.11, vencimento: '2026-07-10', pagamento: '2026-07-10', status: 'pago', boleto: 'BOL-20260710-003' },
      { id: 'f3-2', parcela: 2, totalParcelas: 18, valor: 611.11, vencimento: '2026-08-10', status: 'aberto', boleto: 'BOL-20260810-003' },
      { id: 'f3-3', parcela: 3, totalParcelas: 18, valor: 611.11, vencimento: '2026-09-10', status: 'aguardando' },
    ],
  },
  {
    clientId: '4', valorTotal: 5500, entrada: 1000, entradaPaga: false, saldo: 5500, parcelas: 8, objetivoAtingido: false,
    cobrancas: [
      { id: 'f4-e', parcela: 0, totalParcelas: 8, valor: 1000, vencimento: '2026-07-25', status: 'aberto', boleto: 'BOL-20260725-004' },
    ],
  },
  {
    clientId: '5', valorTotal: 9200, entrada: 1000, entradaPaga: true, saldo: 8200, parcelas: 14, objetivoAtingido: false,
    cobrancas: [
      { id: 'f5-e', parcela: 0, totalParcelas: 14, valor: 1000, vencimento: '2026-07-14', pagamento: '2026-07-14', status: 'pago', boleto: 'BOL-20260714-005' },
    ],
  },
]
