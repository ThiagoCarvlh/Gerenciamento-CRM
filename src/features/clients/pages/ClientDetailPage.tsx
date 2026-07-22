import { useNavigate, useParams } from 'react-router-dom'
import { ClientProfile, CLIENTS } from '@/App'

export function ClientDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const client = CLIENTS.find(c => c.id === id)

  if (!client) {
    return (
      <div style={{ padding: '60px 44px', textAlign: 'center' }} className="animate-fade-in-up">
        <div style={{ fontSize: 40, marginBottom: 12, opacity: 0.4 }}>🔍</div>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#0F172A', fontFamily: "'Bricolage Grotesque', sans-serif", marginBottom: 8 }}>
          Cliente não encontrado
        </h2>
        <p style={{ fontSize: 14, color: '#64748B', marginBottom: 20 }}>O ID informado não corresponde a nenhum cliente cadastrado.</p>
        <button className="btn-primary" onClick={() => navigate('/clients')}>
          Voltar para Clientes
        </button>
      </div>
    )
  }

  return (
    <ClientProfile
      client={client}
      onBack={() => navigate('/clients')}
    />
  )
}
