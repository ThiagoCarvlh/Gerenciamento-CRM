import type { Client } from '@/features/clients/types/clients.types'

/**
 * PDF generation service for client sheets.
 *
 * TODO: Implement using a library like @react-pdf/renderer or jsPDF.
 * This service should generate a consolidated client file with:
 * - Personal data (name, CPF, RG, address, etc.)
 * - Document status summary
 * - Financial summary
 */

export async function generateClientSheet(_client: Client): Promise<Blob> {
  // Placeholder — will be implemented when PDF library is chosen
  throw new Error('PDF generation not yet implemented. Awaiting library selection.')
}

export async function generateFinancialReport(): Promise<Blob> {
  throw new Error('Financial report generation not yet implemented.')
}
