import { useNavigate } from 'react-router-dom'
import { PainelView, CLIENTS } from '@/App'

export function DashboardPage() {
  const navigate = useNavigate()

  return (
    <PainelView
      clients={CLIENTS}
      onClientSelect={(c) => navigate(`/clients/${c.id}`)}
    />
  )
}
