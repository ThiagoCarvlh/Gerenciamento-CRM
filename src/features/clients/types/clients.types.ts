export type DocStatus = 'pendente' | 'recebido' | 'incorreto'

export interface Doc {
  id: string
  type: string
  status: DocStatus
  uploadedAt?: string
  fileName?: string
  notes?: string
}

export interface Client {
  id: string
  name: string
  initials: string
  color: string
  email: string
  phone: string
  cpf: string
  identityType: 'RG' | 'CIN'
  rg: string
  birthDate: string
  sex: 'M' | 'F'
  address: string
  city: string
  state: string
  cep: string
  voterTitle?: string
  reservist?: string
  docs: Doc[]
  createdAt: string
}
