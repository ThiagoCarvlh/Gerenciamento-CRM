/**
 * Validates a Brazilian CPF number format (###.###.###-##)
 */
export function isValidCPF(cpf: string): boolean {
  return /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf)
}

/**
 * Validates an email address format
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

/**
 * Validates uploaded file size and type
 */
export function isValidUpload(file: File, maxSizeMB = 10, allowedTypes = ['application/pdf', 'image/jpeg', 'image/png']): { valid: boolean; error?: string } {
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: `Formato não aceito. Use: ${allowedTypes.map(t => t.split('/')[1]).join(', ')}` }
  }
  if (file.size > maxSizeMB * 1024 * 1024) {
    return { valid: false, error: `Arquivo excede o limite de ${maxSizeMB}MB.` }
  }
  return { valid: true }
}
