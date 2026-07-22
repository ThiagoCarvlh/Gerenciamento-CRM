import type { Client } from '@/features/clients/types/clients.types'

// ─── Client API Service ──────────────────────────────────────────────────────
// TODO: Replace mock implementations with real API calls

export const clientsService = {
  async getAll(): Promise<Client[]> {
    // TODO: fetch from API
    const { CLIENTS } = await import('@/features/clients/data/mock-clients')
    return CLIENTS
  },

  async getById(id: string): Promise<Client | undefined> {
    const { CLIENTS } = await import('@/features/clients/data/mock-clients')
    return CLIENTS.find(c => c.id === id)
  },

  async create(_client: Omit<Client, 'id' | 'createdAt'>): Promise<Client> {
    throw new Error('Not implemented')
  },

  async update(_id: string, _data: Partial<Client>): Promise<Client> {
    throw new Error('Not implemented')
  },
}
