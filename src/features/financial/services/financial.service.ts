// ─── Financial API Service ────────────────────────────────────────────────────
// TODO: Replace mock implementations with PagBank API integration

export const financialService = {
  /**
   * Emitir boleto via PagBank
   * TODO: Integrate with PagBank API using enterprise credentials
   */
  async emitirBoleto(_clientId: string, _valor: number, _vencimento: string): Promise<{ boletoUrl: string; boletoId: string }> {
    throw new Error('PagBank integration not yet implemented')
  },

  /**
   * Consultar status de pagamento
   */
  async consultarPagamento(_boletoId: string): Promise<{ status: 'pago' | 'pendente' | 'vencido' }> {
    throw new Error('PagBank integration not yet implemented')
  },

  /**
   * Gerar segunda via de boleto
   */
  async segundaViaBoleto(_boletoId: string): Promise<{ url: string }> {
    throw new Error('PagBank integration not yet implemented')
  },

  /**
   * Gerar recibo de pagamento
   */
  async gerarRecibo(_cobrancaId: string): Promise<Blob> {
    throw new Error('Receipt generation not yet implemented')
  },
}
