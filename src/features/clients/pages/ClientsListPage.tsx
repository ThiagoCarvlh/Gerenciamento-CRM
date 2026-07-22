import { useNavigate } from 'react-router-dom'
import { ClientesView, CLIENTS } from '@/App'

export function ClientsListPage() {
  const navigate = useNavigate()

  return (
    <ClientesView
      clients={CLIENTS}
      onClientSelect={(c) => navigate(`/clients/${c.id}`)}
    />
  )
}
