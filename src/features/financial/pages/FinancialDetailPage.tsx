import { useNavigate, useParams } from 'react-router-dom'

/**
 * Financial detail page — placeholder.
 * In the current implementation, the detail view is handled inside FinanceiroView.
 * This page exists for future separation when the financial module grows.
 */
export function FinancialDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  return (
    <div style={{ padding: '60px 44px', textAlign: 'center' }} className="animate-fade-in-up">
      <div style={{ fontSize: 40, marginBottom: 12, opacity: 0.4 }}>💰</div>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: '#0F172A', fontFamily: "'Bricolage Grotesque', sans-serif", marginBottom: 8 }}>
        Detalhe Financeiro — Cliente #{id}
      </h2>
      <p style={{ fontSize: 14, color: '#64748B', marginBottom: 20 }}>
        Use a visão principal do Financeiro para acessar os detalhes de cobranças.
      </p>
      <button className="btn-primary" onClick={() => navigate('/financial')}>
        Voltar para Financeiro
      </button>
    </div>
  )
}
