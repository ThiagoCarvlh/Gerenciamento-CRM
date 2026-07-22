import { useState } from 'react'
import type React from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type NavSection = 'painel' | 'clientes' | 'comunicacao' | 'financeiro'
type FinFilter = 'todos' | 'em_dia' | 'atrasado' | 'aguardando'
type CobrancaStatus = 'pago' | 'aberto' | 'atrasado' | 'aguardando'
type DocStatus = 'pendente' | 'recebido' | 'incorreto'
type ClientTab = 'dados' | 'documentos' | 'historico'
type MailFilter = 'pendentes' | 'incorretos' | 'todos'

interface Doc {
  id: string
  type: string
  status: DocStatus
  uploadedAt?: string
  fileName?: string
  notes?: string
}

interface Client {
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

interface Cobranca {
  id: string
  parcela: number
  totalParcelas: number
  valor: number
  valorAtualizado?: number
  vencimento: string
  pagamento?: string
  status: CobrancaStatus
  boleto?: string
}

interface ClienteFinanceiro {
  clientId: string
  valorTotal: number
  entrada: number
  entradaPaga: boolean
  saldo: number
  parcelas: number
  objetivoAtingido: boolean
  cobrancas: Cobranca[]
}

// ─── Data ────────────────────────────────────────────────────────────────────

export const CLIENTS: Client[] = [
  {
    id: '1', name: 'Marcos Henrique Souza', initials: 'MH', color: '#4F46E5',
    email: 'marcos.souza@gmail.com', phone: '(11) 98765-4321',
    cpf: '432.587.091-23', identityType: 'CIN', rg: '12.345.678-9 SSP/SP',
    birthDate: '1988-04-15', sex: 'M',
    address: 'Rua das Flores, 142, Apto 31', city: 'São Paulo', state: 'SP', cep: '01310-100',
    voterTitle: '0823 7456 1832', reservist: '35.246.901-3',
    createdAt: '2026-07-08',
    docs: [
      { id: 'd1', type: 'CPF', status: 'recebido', uploadedAt: '2026-07-10', fileName: 'cpf_marcos.pdf' },
      { id: 'd2', type: 'RG / CIN', status: 'recebido', uploadedAt: '2026-07-10', fileName: 'cin_marcos.pdf' },
      { id: 'd3', type: 'Título de Eleitor', status: 'pendente' },
      { id: 'd4', type: 'Cert. de Reservista', status: 'incorreto', notes: 'Imagem ilegível, documento cortado. Solicitar nova digitalização completa.', uploadedAt: '2026-07-12', fileName: 'reservista_marcos.jpg' },
      { id: 'd5', type: 'Certidão de Nascimento', status: 'recebido', uploadedAt: '2026-07-10', fileName: 'certidao_marcos.pdf' },
      { id: 'd6', type: 'Comprovante de Endereço', status: 'pendente' },
    ],
  },
  {
    id: '2', name: 'Beatriz Oliveira Santos', initials: 'BO', color: '#7C3AED',
    email: 'beatriz.santos@hotmail.com', phone: '(21) 97654-8821',
    cpf: '318.924.057-86', identityType: 'RG', rg: '28.471.392-1 SSP/RJ',
    birthDate: '1995-09-22', sex: 'F',
    address: 'Av. N. S. de Copacabana, 870, Bl. B', city: 'Rio de Janeiro', state: 'RJ', cep: '22060-001',
    voterTitle: '2341 8790 2156',
    createdAt: '2026-07-04',
    docs: [
      { id: 'd1', type: 'CPF', status: 'recebido', uploadedAt: '2026-07-05', fileName: 'cpf_beatriz.pdf' },
      { id: 'd2', type: 'RG / CIN', status: 'incorreto', notes: 'Documento cortado na digitalização. Reenviá-lo com margem completa visível.', uploadedAt: '2026-07-06', fileName: 'rg_beatriz.jpg' },
      { id: 'd3', type: 'Título de Eleitor', status: 'recebido', uploadedAt: '2026-07-05', fileName: 'titulo_beatriz.pdf' },
      { id: 'd5', type: 'Certidão de Nascimento', status: 'pendente' },
      { id: 'd6', type: 'Comprovante de Endereço', status: 'recebido', uploadedAt: '2026-07-05', fileName: 'comprovante_beatriz.pdf' },
    ],
  },
  {
    id: '3', name: 'Carlos Eduardo Lima', initials: 'CE', color: '#0D9488',
    email: 'carloslima@empresa.com.br', phone: '(31) 99812-3344',
    cpf: '507.348.129-74', identityType: 'CIN', rg: '34.891.273-5 SSP/MG',
    birthDate: '1979-12-03', sex: 'M',
    address: 'Rua Gonçalves Dias, 589', city: 'Belo Horizonte', state: 'MG', cep: '30140-090',
    voterTitle: '1567 2890 4321', reservist: '12.456.789-0',
    createdAt: '2026-06-25',
    docs: [
      { id: 'd1', type: 'CPF', status: 'recebido', uploadedAt: '2026-06-28', fileName: 'cpf_carlos.pdf' },
      { id: 'd2', type: 'RG / CIN', status: 'recebido', uploadedAt: '2026-06-28', fileName: 'cin_carlos.pdf' },
      { id: 'd3', type: 'Título de Eleitor', status: 'recebido', uploadedAt: '2026-06-28', fileName: 'titulo_carlos.pdf' },
      { id: 'd4', type: 'Cert. de Reservista', status: 'recebido', uploadedAt: '2026-06-28', fileName: 'reservista_carlos.pdf' },
      { id: 'd5', type: 'Certidão de Nascimento', status: 'recebido', uploadedAt: '2026-06-28', fileName: 'certidao_carlos.pdf' },
      { id: 'd6', type: 'Comprovante de Endereço', status: 'recebido', uploadedAt: '2026-06-28', fileName: 'comprovante_carlos.pdf' },
    ],
  },
  {
    id: '4', name: 'Fernanda Rodrigues Costa', initials: 'FR', color: '#EA580C',
    email: 'fernanda.costa@outlook.com', phone: '(41) 98523-7764',
    cpf: '743.219.065-18', identityType: 'RG', rg: '78.234.091-2 SSP/PR',
    birthDate: '2001-03-17', sex: 'F',
    address: 'Rua XV de Novembro, 1412, Sala 4', city: 'Curitiba', state: 'PR', cep: '80020-310',
    createdAt: '2026-07-18',
    docs: [
      { id: 'd1', type: 'CPF', status: 'pendente' },
      { id: 'd2', type: 'RG / CIN', status: 'pendente' },
      { id: 'd3', type: 'Título de Eleitor', status: 'pendente' },
      { id: 'd5', type: 'Certidão de Nascimento', status: 'pendente' },
      { id: 'd6', type: 'Comprovante de Endereço', status: 'pendente' },
    ],
  },
  {
    id: '5', name: 'Paulo Roberto Matos', initials: 'PR', color: '#DC2626',
    email: 'paulo.matos@bol.com.br', phone: '(85) 99341-2287',
    cpf: '621.095.847-33', identityType: 'CIN', rg: '45.782.130-8 SSP/CE',
    birthDate: '1972-07-29', sex: 'M',
    address: 'Rua Padre Valdevino, 300, Aldeota', city: 'Fortaleza', state: 'CE', cep: '60135-040',
    voterTitle: '7823 1456 9012', reservist: '67.891.234-5',
    createdAt: '2026-07-14',
    docs: [
      { id: 'd1', type: 'CPF', status: 'recebido', uploadedAt: '2026-07-15', fileName: 'cpf_paulo.pdf' },
      { id: 'd2', type: 'RG / CIN', status: 'recebido', uploadedAt: '2026-07-15', fileName: 'cin_paulo.pdf' },
      { id: 'd3', type: 'Título de Eleitor', status: 'incorreto', notes: 'Número do título ilegível. Solicitar documento original para conferência manual.', uploadedAt: '2026-07-16', fileName: 'titulo_paulo.jpg' },
      { id: 'd4', type: 'Cert. de Reservista', status: 'pendente' },
      { id: 'd5', type: 'Certidão de Nascimento', status: 'recebido', uploadedAt: '2026-07-15', fileName: 'certidao_paulo.pdf' },
      { id: 'd6', type: 'Comprovante de Endereço', status: 'pendente' },
    ],
  },
]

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

// ─── Helpers ─────────────────────────────────────────────────────────────────

function cnt(docs: Doc[], s: DocStatus) { return docs.filter(d => d.status === s).length }

function accentColor(c: Client): string {
  if (cnt(c.docs, 'incorreto') > 0) return '#E11D48'
  if (cnt(c.docs, 'pendente') > 0) return '#D97706'
  return '#059669'
}

function fmtDate(iso: string) {
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

function fmtBirthDate(iso: string) {
  const [y, m, d] = iso.split('-')
  const age = 2026 - parseInt(y)
  return `${d}/${m}/${y} · ${age} anos`
}

function fmtCurrency(val: number) {
  return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function diasAtraso(venc: string): number {
  const hoje = new Date('2026-07-22')
  const v = new Date(venc)
  const diff = Math.floor((hoje.getTime() - v.getTime()) / (1000 * 60 * 60 * 24))
  return Math.max(0, diff)
}

function calcEncargos(valor: number, diasAtr: number): { juros: number; multa: number; total: number } {
  const multa = valor * 0.02 // 2% fixo
  const juros = valor * 0.01 * diasAtr // 1% ao dia
  return { juros, multa, total: valor + juros + multa }
}

// ─── Icons (SVG) ──────────────────────────────────────────────────────────────

const IcoHome = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
)

const IcoUsers = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

const IcoMail = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)

const IcoFinance = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
)

const IcoDoc = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
)

const IcoCheck = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const IcoClock = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)

const IcoX = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const IcoUpload = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 16 12 12 8 16" />
    <line x1="12" y1="12" x2="12" y2="21" />
    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
  </svg>
)

const IcoSearch = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
)

const IcoArrowLeft = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
)

const IcoDownload = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
)

const IcoSend = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
)

const IcoPlus = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

const IcoTrendUp = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
)

// ─── StatusBadge ──────────────────────────────────────────────────────────────

export function StatusBadge({ status, size = 'sm' }: { status: DocStatus; size?: 'sm' | 'md' }) {
  const cfg = {
    pendente:  { label: 'Pendente',  cls: 'badge-warning', icon: <IcoClock /> },
    recebido:  { label: 'Recebido',  cls: 'badge-success', icon: <IcoCheck /> },
    incorreto: { label: 'Incorreto', cls: 'badge-error',   icon: <IcoX /> },
  }[status]

  return (
    <span className={`badge ${size === 'sm' ? 'badge-sm' : 'badge-md'} ${cfg.cls}`}>
      {cfg.icon} {cfg.label}
    </span>
  )
}

// ─── Avatar ───────────────────────────────────────────────────────────────────

export function Avatar({ client, size = 40 }: { client: Client; size?: number }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `linear-gradient(135deg, ${client.color}, ${client.color}cc)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontWeight: 700, flexShrink: 0,
      fontSize: size > 52 ? Math.round(size * 0.28) : Math.round(size * 0.34),
      fontFamily: "'Bricolage Grotesque', sans-serif",
      letterSpacing: '-0.5px',
      boxShadow: `0 2px 10px ${client.color}40`,
    }}>
      {client.initials}
    </div>
  )
}

// ─── Client Card ──────────────────────────────────────────────────────────────

export function ClientCard({ client, onClick }: { client: Client; onClick: () => void }) {
  const pendentes  = cnt(client.docs, 'pendente')
  const incorretos = cnt(client.docs, 'incorreto')
  const recebidos  = cnt(client.docs, 'recebido')
  const accent     = accentColor(client)

  return (
    <div
      onClick={onClick}
      className="glass-card glass-card-interactive"
      style={{ padding: '20px 22px', borderLeft: `3.5px solid ${accent}` }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 14 }}>
        <Avatar client={client} size={46} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 15, color: '#0F172A', lineHeight: 1.25, marginBottom: 4, fontFamily: "'Bricolage Grotesque', sans-serif" }}>
            {client.name}
          </div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {client.email}
          </div>
          <div style={{ fontSize: 11, color: '#94A3B8', fontFamily: "'Geist Mono', monospace" }}>
            CPF {client.cpf}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
        {recebidos > 0 && <span className="badge badge-sm badge-success">{recebidos} ok</span>}
        {pendentes > 0 && <span className="badge badge-sm badge-warning">{pendentes} pendente{pendentes > 1 ? 's' : ''}</span>}
        {incorretos > 0 && <span className="badge badge-sm badge-error">{incorretos} incorreto{incorretos > 1 ? 's' : ''}</span>}
      </div>

      <div style={{ paddingTop: 12, borderTop: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 11, color: '#94A3B8' }}>Desde {fmtDate(client.createdAt)}</span>
        <span style={{ fontSize: 11, color: '#64748B', fontWeight: 500 }}>{client.city} · {client.state}</span>
      </div>
    </div>
  )
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

export function StatCard({ label, value, sub, color, gradient }: {
  label: string; value: number | string; sub: string; color: string; gradient: string
}) {
  return (
    <div className="stat-card">
      <div className="stat-decoration" style={{ background: gradient }} />
      <div className="stat-label">{label}</div>
      <div className="stat-value" style={{ color }}>{value}</div>
      <div className="stat-sub">{sub}</div>
    </div>
  )
}

// ─── Painel View ──────────────────────────────────────────────────────────────

export function PainelView({ clients, onClientSelect }: { clients: Client[]; onClientSelect: (c: Client) => void }) {
  const totalPendentes  = clients.reduce((s, c) => s + cnt(c.docs, 'pendente'), 0)
  const totalIncorretos = clients.reduce((s, c) => s + cnt(c.docs, 'incorreto'), 0)
  const completos       = clients.filter(c => cnt(c.docs, 'pendente') === 0 && cnt(c.docs, 'incorreto') === 0).length

  const activity = [
    { text: 'Documento "Cert. de Reservista" marcado como Incorreto', actor: 'Marcos H. Souza', time: 'Há 2h',  dot: '#E11D48' },
    { text: 'E-mail de pendência enviado para 3 clientes',            actor: 'Administrador',    time: 'Há 5h',  dot: '#6366F1' },
    { text: 'Novo cliente cadastrado',                                actor: 'Fernanda R. Costa', time: 'Há 1d', dot: '#0D9488' },
    { text: 'Documentos CPF e RG/CIN anexados',                       actor: 'Paulo R. Matos',   time: 'Há 2d', dot: '#4F46E5' },
    { text: 'Cadastro atualizado — telefone e endereço',              actor: 'Beatriz O. Santos', time: 'Há 3d', dot: '#7C3AED' },
  ]

  const withIssues = clients.filter(c => cnt(c.docs, 'pendente') + cnt(c.docs, 'incorreto') > 0)

  return (
    <div style={{ padding: '36px 44px', maxWidth: 1200 }} className="animate-fade-in-up">
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: '#0F172A', fontFamily: "'Bricolage Grotesque', sans-serif", margin: 0 }}>
            Painel Geral
          </h1>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600,
            color: '#059669', background: '#ECFDF5', borderRadius: 20, padding: '3px 10px',
          }}>
            <IcoTrendUp /> Atualizado
          </span>
        </div>
        <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>Visão consolidada do sistema · 22 de julho de 2026</p>
      </div>

      <div className="stagger-children" style={{ display: 'flex', gap: 16, marginBottom: 28 }}>
        <StatCard label="Clientes"        value={clients.length}  sub="cadastros ativos"       color="#4F46E5" gradient="linear-gradient(135deg, #4F46E5, #6366F1)" />
        <StatCard label="Docs Pendentes"  value={totalPendentes}  sub="aguardando anexo"        color="#D97706" gradient="linear-gradient(135deg, #F59E0B, #D97706)" />
        <StatCard label="Docs Incorretos" value={totalIncorretos} sub="necessitam correção"     color="#E11D48" gradient="linear-gradient(135deg, #F43F5E, #E11D48)" />
        <StatCard label="Regulares"       value={completos}       sub="cadastros sem pendências" color="#059669" gradient="linear-gradient(135deg, #10B981, #059669)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 18 }}>
        <div className="glass-card" style={{ padding: '22px 26px' }}>
          <h2 style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', marginBottom: 18, fontFamily: "'Bricolage Grotesque', sans-serif", display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#F59E0B', display: 'inline-block' }} />
            Clientes com Pendências ou Incorretos
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {withIssues.map(c => (
              <div
                key={c.id}
                onClick={() => onClientSelect(c)}
                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 10px', borderRadius: 10, cursor: 'pointer', transition: 'background 0.12s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = '#F8FAFC' }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = 'transparent' }}
              >
                <Avatar client={c} size={38} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: '#0F172A' }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: '#94A3B8' }}>{c.city} · {c.state}</div>
                </div>
                <div style={{ display: 'flex', gap: 5 }}>
                  {cnt(c.docs, 'pendente') > 0 && (
                    <span className="badge badge-sm badge-warning">{cnt(c.docs, 'pendente')}p</span>
                  )}
                  {cnt(c.docs, 'incorreto') > 0 && (
                    <span className="badge badge-sm badge-error">{cnt(c.docs, 'incorreto')}i</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '22px 26px' }}>
          <h2 style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', marginBottom: 18, fontFamily: "'Bricolage Grotesque', sans-serif", display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#6366F1', display: 'inline-block' }} />
            Atividade Recente
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {activity.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 13 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div className="timeline-dot" style={{ backgroundColor: a.dot }} />
                  {i < activity.length - 1 && <div className="timeline-line" />}
                </div>
                <div style={{ paddingBottom: i < activity.length - 1 ? 16 : 0 }}>
                  <div style={{ fontSize: 13, color: '#1E293B', lineHeight: 1.5 }}>{a.text}</div>
                  <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>{a.actor} · {a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Clientes View ────────────────────────────────────────────────────────────

export function ClientesView({ clients, onClientSelect }: { clients: Client[]; onClientSelect: (c: Client) => void }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'todos' | 'pendentes' | 'incorretos' | 'completos'>('todos')

  const filtered = clients.filter(c => {
    const q = search.toLowerCase()
    const matchSearch = !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.cpf.includes(q)
    const matchFilter =
      filter === 'todos'      ? true :
      filter === 'pendentes'  ? cnt(c.docs, 'pendente') > 0 :
      filter === 'incorretos' ? cnt(c.docs, 'incorreto') > 0 :
      cnt(c.docs, 'pendente') === 0 && cnt(c.docs, 'incorreto') === 0
    return matchSearch && matchFilter
  })

  const tabs = [
    { key: 'todos',      label: `Todos (${clients.length})` },
    { key: 'pendentes',  label: `Com Pendências (${clients.filter(c => cnt(c.docs, 'pendente') > 0).length})` },
    { key: 'incorretos', label: `Com Incorretos (${clients.filter(c => cnt(c.docs, 'incorreto') > 0).length})` },
    { key: 'completos',  label: `Regulares (${clients.filter(c => cnt(c.docs, 'pendente') === 0 && cnt(c.docs, 'incorreto') === 0).length})` },
  ] as const

  return (
    <div style={{ padding: '36px 44px', maxWidth: 1200 }} className="animate-fade-in-up">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: '#0F172A', fontFamily: "'Bricolage Grotesque', sans-serif", margin: 0, marginBottom: 4 }}>
            Clientes
          </h1>
          <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>
            {filtered.length} cadastro{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button className="btn-primary">
          <IcoPlus /> Novo Cliente
        </button>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 28, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: 360 }}>
          <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8', pointerEvents: 'none' }}>
            <IcoSearch />
          </span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por nome, e-mail ou CPF…"
            className="input-search"
          />
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setFilter(t.key)}
              className={`filter-pill ${filter === t.key ? 'active' : ''}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="stagger-children" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: 16 }}>
        {filtered.map(c => (
          <ClientCard key={c.id} client={c} onClick={() => onClientSelect(c)} />
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '64px 20px', color: '#94A3B8' }}>
            <div style={{ fontSize: 36, marginBottom: 8, opacity: 0.5 }}>∅</div>
            <div style={{ fontSize: 14 }}>Nenhum cliente encontrado para este filtro.</div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Document Card ────────────────────────────────────────────────────────────

function DocCard({ doc }: { doc: Doc }) {
  const [drag, setDrag] = useState(false)

  const palette = {
    recebido:  { bg: '#F0FDF4', border: '#BBF7D0', head: 'linear-gradient(135deg, #ECFDF5, #D1FAE5)' },
    pendente:  { bg: '#FFFBEB', border: '#FDE68A', head: 'linear-gradient(135deg, #FEF3C7, #FDE68A80)' },
    incorreto: { bg: '#FFF1F2', border: '#FECDD3', head: 'linear-gradient(135deg, #FFE4E6, #FECDD380)' },
  }[doc.status]

  return (
    <div style={{ background: palette.bg, border: `1px solid ${palette.border}`, borderRadius: 14, overflow: 'hidden', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}>
      <div style={{ background: palette.head, padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <IcoDoc />
          <span style={{ fontSize: 12, fontWeight: 600, color: '#0F172A' }}>{doc.type}</span>
        </div>
        <StatusBadge status={doc.status} size="sm" />
      </div>

      <div style={{ padding: '13px 14px' }}>
        {doc.status === 'recebido' && doc.fileName && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 12, color: '#374151', fontWeight: 500, fontFamily: "'Geist Mono', monospace" }}>{doc.fileName}</div>
              {doc.uploadedAt && <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>Anexado em {fmtDate(doc.uploadedAt)}</div>}
            </div>
            <button className="btn-secondary" style={{ padding: '5px 10px', fontSize: 11, borderRadius: 8 }}>
              <IcoDownload /> Baixar
            </button>
          </div>
        )}

        {doc.status === 'incorreto' && (
          <div>
            {doc.notes && (
              <div style={{ fontSize: 12, color: '#881337', background: '#FFE4E6', borderRadius: 8, padding: '9px 12px', marginBottom: 10, lineHeight: 1.55 }}>
                ⚠ {doc.notes}
              </div>
            )}
            {doc.fileName && (
              <div style={{ fontSize: 11, color: '#94A3B8', fontFamily: "'Geist Mono', monospace", marginBottom: 8 }}>
                {doc.fileName}{doc.uploadedAt ? ` · ${fmtDate(doc.uploadedAt)}` : ''}
              </div>
            )}
            <button style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, width: '100%',
              padding: '9px', border: '1.5px dashed #FECDD3', borderRadius: 8, background: 'transparent',
              fontSize: 12, color: '#E11D48', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              transition: 'all 0.15s',
            }}>
              <IcoUpload /> Substituir documento
            </button>
          </div>
        )}

        {doc.status === 'pendente' && (
          <div
            onDragOver={e => { e.preventDefault(); setDrag(true) }}
            onDragLeave={() => setDrag(false)}
            onDrop={() => setDrag(false)}
            className={`upload-zone ${drag ? 'dragging' : ''}`}
          >
            <div style={{ color: '#D97706', marginBottom: 4, display: 'flex', justifyContent: 'center' }}><IcoUpload /></div>
            <div style={{ fontSize: 12, color: '#92400E' }}>
              Arrastar ou{' '}
              <span style={{ textDecoration: 'underline', cursor: 'pointer', fontWeight: 500 }}>selecionar arquivo</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Client Profile ───────────────────────────────────────────────────────────

export function ClientProfile({ client, onBack }: { client: Client; onBack: () => void }) {
  const [tab, setTab] = useState<ClientTab>('documentos')

  const okDocs = cnt(client.docs, 'recebido')
  const progress = Math.round((okDocs / client.docs.length) * 100)

  const historyItems = [
    { text: `Documento "${client.docs.find(d => d.status === 'incorreto')?.type ?? 'Título de Eleitor'}" marcado como Incorreto`, time: 'Há 2 dias', dot: '#E11D48' },
    { text: 'E-mail de pendência de documentos enviado ao cliente', time: 'Há 5 dias', dot: '#6366F1' },
    { text: 'Documentos CPF e RG/CIN anexados ao cofre', time: fmtDate(client.createdAt), dot: '#4F46E5' },
    { text: 'Cadastro criado no sistema', time: fmtDate(client.createdAt), dot: '#059669' },
  ]

  const infoRows = [
    { label: 'Data de Nascimento', value: fmtBirthDate(client.birthDate) },
    { label: 'Sexo', value: client.sex === 'M' ? 'Masculino' : 'Feminino' },
    { label: client.identityType === 'CIN' ? 'CIN (novo modelo)' : 'RG', value: client.rg, mono: true },
    { label: 'Endereço', value: client.address },
    { label: 'Cidade / UF', value: `${client.city} — ${client.state}` },
    { label: 'CEP', value: client.cep, mono: true },
    ...(client.voterTitle ? [{ label: 'Título de Eleitor', value: client.voterTitle, mono: true }] : []),
    ...(client.sex === 'M' && client.reservist ? [{ label: 'Cert. Reservista', value: client.reservist, mono: true }] : []),
  ]

  return (
    <div style={{ padding: '30px 44px', maxWidth: 1200 }} className="animate-fade-in-up">
      <button
        onClick={onBack}
        style={{
          display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#64748B',
          background: 'none', border: 'none', cursor: 'pointer', marginBottom: 22,
          fontFamily: "'DM Sans', sans-serif", padding: 0, transition: 'color 0.15s',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#4F46E5' }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#64748B' }}
      >
        <IcoArrowLeft /> Voltar para Clientes
      </button>

      {/* Hero Card */}
      <div className="glass-card" style={{ padding: '26px 30px', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <Avatar client={client} size={72} />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: '#0F172A', fontFamily: "'Bricolage Grotesque', sans-serif", margin: 0 }}>
                {client.name}
              </h1>
              <span style={{
                fontSize: 10, fontWeight: 700, color: '#fff',
                background: client.identityType === 'CIN' ? 'linear-gradient(135deg, #4F46E5, #6366F1)' : 'linear-gradient(135deg, #374151, #4B5563)',
                borderRadius: 5, padding: '3px 8px', letterSpacing: '0.05em',
              }}>
                {client.identityType}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 12, fontSize: 13, color: '#64748B', flexWrap: 'wrap', marginBottom: 14 }}>
              <span>{client.email}</span>
              <span style={{ color: '#CBD5E1' }}>·</span>
              <span>{client.phone}</span>
              <span style={{ color: '#CBD5E1' }}>·</span>
              <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12 }}>CPF {client.cpf}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="progress-track">
                <div className="progress-fill" style={{
                  width: `${progress}%`,
                  background: progress === 100
                    ? 'linear-gradient(90deg, #10B981, #059669)'
                    : progress > 60
                    ? 'linear-gradient(90deg, #FBBF24, #D97706)'
                    : 'linear-gradient(90deg, #FB7185, #E11D48)',
                }} />
              </div>
              <span style={{ fontSize: 12, color: '#64748B' }}>{okDocs}/{client.docs.length} documentos regulares</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn-secondary">Gerar Ficha PDF</button>
            <button className="btn-primary">Editar Cadastro</button>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ display: 'grid', gridTemplateColumns: '270px 1fr', gap: 18 }}>
        {/* Left: Data Panel */}
        <div className="glass-card" style={{ padding: '20px 22px', alignSelf: 'start' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 18 }}>
            Dados Pessoais
          </div>
          {infoRows.map((row, i) => (
            <div key={i} style={{ marginBottom: 15 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 3 }}>
                {row.label}
              </div>
              <div style={{
                fontSize: 13, color: '#1E293B', lineHeight: 1.5,
                fontFamily: row.mono ? "'Geist Mono', monospace" : "'DM Sans', sans-serif",
              }}>
                {row.value}
              </div>
            </div>
          ))}
        </div>

        {/* Right: Tabs */}
        <div>
          <div style={{ display: 'flex', borderBottom: '2px solid #E2E8F0', marginBottom: 18 }}>
            {([
              ['dados',       'Resumo'],
              ['documentos',  `Cofre de Documentos (${client.docs.length})`],
              ['historico',   'Histórico'],
            ] as [ClientTab, string][]).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`tab-btn ${tab === key ? 'active' : ''}`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === 'dados' && (
            <div className="glass-card animate-fade-in" style={{ padding: '22px' }}>
              <div className="stagger-children" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                {[
                  { label: 'Docs Recebidos', value: cnt(client.docs, 'recebido'),  color: '#059669', bg: 'linear-gradient(135deg, #ECFDF5, #D1FAE5)' },
                  { label: 'Docs Pendentes', value: cnt(client.docs, 'pendente'),  color: '#D97706', bg: 'linear-gradient(135deg, #FFFBEB, #FEF3C7)' },
                  { label: 'Docs Incorretos',value: cnt(client.docs, 'incorreto'), color: '#E11D48', bg: 'linear-gradient(135deg, #FFF1F2, #FFE4E6)' },
                ].map(s => (
                  <div key={s.label} style={{ background: s.bg, borderRadius: 14, padding: '18px', textAlign: 'center' }}>
                    <div style={{ fontSize: 34, fontWeight: 800, color: s.color, fontFamily: "'Bricolage Grotesque', sans-serif" }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: s.color, fontWeight: 500, marginTop: 2 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'documentos' && (
            <div className="stagger-children animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 14 }}>
              {client.docs.map(doc => <DocCard key={doc.id} doc={doc} />)}
            </div>
          )}

          {tab === 'historico' && (
            <div className="glass-card animate-fade-in" style={{ padding: '22px 26px' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {historyItems.map((h, i) => (
                  <div key={i} style={{ display: 'flex', gap: 14 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                      <div className="timeline-dot" style={{ backgroundColor: h.dot }} />
                      {i < historyItems.length - 1 && <div className="timeline-line" />}
                    </div>
                    <div style={{ paddingBottom: i < historyItems.length - 1 ? 20 : 0 }}>
                      <div style={{ fontSize: 13, color: '#1E293B', lineHeight: 1.55 }}>{h.text}</div>
                      <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 3 }}>{h.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Comunicação View ─────────────────────────────────────────────────────────

export function ComunicacaoView({ clients }: { clients: Client[] }) {
  const [mailFilter, setMailFilter] = useState<MailFilter>('pendentes')
  const [selected, setSelected]     = useState<Set<string>>(new Set())
  const [subject, setSubject]       = useState('Pendência de documentos — ação necessária')
  const [sent, setSent]             = useState(false)

  const filtered = clients.filter(c =>
    mailFilter === 'todos'      ? true :
    mailFilter === 'pendentes'  ? cnt(c.docs, 'pendente') > 0 :
    cnt(c.docs, 'incorreto') > 0
  )

  const toggle    = (id: string) => setSelected(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  const toggleAll = () => setSelected(selected.size === filtered.length ? new Set() : new Set(filtered.map(c => c.id)))

  const selectedList = clients.filter(c => selected.has(c.id))

  const template = `Prezado(a) {nome},

Informamos que identificamos pendências nos documentos cadastrais do seu processo. Para que possamos dar continuidade ao atendimento, solicitamos o envio dos itens em aberto o mais breve possível.

Situação atual dos documentos:
{pendencias}

Em caso de dúvidas, entre em contato com nossa equipe pelo e-mail ou telefone informados no contrato.

Atenciosamente,
Equipe de Atendimento`

  const preview = selectedList.length === 1
    ? template
        .replace('{nome}', selectedList[0].name.split(' ')[0])
        .replace('{pendencias}', selectedList[0].docs
          .filter(d => d.status !== 'recebido')
          .map(d => `  • ${d.type}: ${d.status === 'pendente' ? 'Pendente de envio' : 'Incorreto — reenviar'}`)
          .join('\n') || '  (nenhuma pendência encontrada)')
    : template
        .replace('{nome}', '[Nome do Cliente]')
        .replace('{pendencias}', '  • [Listagem personalizada por cliente]')

  if (sent) {
    return (
      <div style={{ padding: '100px 40px', textAlign: 'center', maxWidth: 480, margin: '0 auto' }} className="animate-fade-in-up">
        <div className="success-icon">✓</div>
        <h2 style={{ fontSize: 24, fontWeight: 800, color: '#059669', fontFamily: "'Bricolage Grotesque', sans-serif", marginBottom: 10 }}>
          E-mails enviados
        </h2>
        <p style={{ fontSize: 14, color: '#64748B', marginBottom: 32, lineHeight: 1.7 }}>
          {selected.size} mensagem{selected.size !== 1 ? 'ns foram enviadas e registradas' : ' foi enviada e registrada'} no histórico de comunicações.
        </p>
        <button className="btn-primary" onClick={() => { setSent(false); setSelected(new Set()) }}>
          Novo Envio
        </button>
      </div>
    )
  }

  return (
    <div style={{ padding: '36px 44px', maxWidth: 1200 }} className="animate-fade-in-up">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: '#0F172A', fontFamily: "'Bricolage Grotesque', sans-serif", margin: 0, marginBottom: 4 }}>
          Central de Comunicação
        </h1>
        <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>Mala direta · selecione os destinatários e envie avisos em lote</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '310px 1fr', gap: 18, height: 580 }}>
        {/* Left: Recipients */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '16px 18px', borderBottom: '1px solid #F1F5F9' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#0F172A', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
              Destinatários
            </div>
            <div style={{ display: 'flex', gap: 5 }}>
              {([['pendentes', 'Pendentes'], ['incorretos', 'Incorretos'], ['todos', 'Todos']] as [MailFilter, string][]).map(([k, l]) => (
                <button
                  key={k}
                  onClick={() => { setMailFilter(k); setSelected(new Set()) }}
                  className={`filter-pill ${mailFilter === k ? 'active' : ''}`}
                  style={{ flex: 1, padding: '6px 8px', fontSize: 11 }}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div style={{ padding: '8px 16px', borderBottom: '1px solid #F1F5F9' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#64748B', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={selected.size === filtered.length && filtered.length > 0}
                onChange={toggleAll}
                style={{ cursor: 'pointer' }}
              />
              Selecionar todos ({filtered.length})
            </label>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '6px 0' }}>
            {filtered.map(c => (
              <label
                key={c.id}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', cursor: 'pointer',
                  backgroundColor: selected.has(c.id) ? 'rgba(99, 102, 241, 0.06)' : 'transparent',
                  transition: 'background 0.12s',
                }}
                onMouseEnter={e => { if (!selected.has(c.id)) (e.currentTarget as HTMLLabelElement).style.background = '#F8FAFC' }}
                onMouseLeave={e => { (e.currentTarget as HTMLLabelElement).style.background = selected.has(c.id) ? 'rgba(99, 102, 241, 0.06)' : 'transparent' }}
              >
                <input type="checkbox" checked={selected.has(c.id)} onChange={() => toggle(c.id)} style={{ cursor: 'pointer', flexShrink: 0 }} />
                <Avatar client={c} size={34} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: '#0F172A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {c.name}
                  </div>
                  <div style={{ display: 'flex', gap: 4, marginTop: 3 }}>
                    {cnt(c.docs, 'pendente') > 0 && <span className="badge badge-sm badge-warning" style={{ fontSize: 10, padding: '1px 6px' }}>{cnt(c.docs, 'pendente')}p</span>}
                    {cnt(c.docs, 'incorreto') > 0 && <span className="badge badge-sm badge-error" style={{ fontSize: 10, padding: '1px 6px' }}>{cnt(c.docs, 'incorreto')}i</span>}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Right: Compose */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '16px 22px', borderBottom: '1px solid #F1F5F9' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#0F172A', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
              Mensagem
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 12, color: '#94A3B8', width: 56, flexShrink: 0 }}>Assunto:</span>
              <input
                value={subject}
                onChange={e => setSubject(e.target.value)}
                className="input-search"
                style={{ paddingLeft: 12 }}
              />
            </div>
          </div>

          <div style={{ flex: 1, padding: '18px 22px', overflowY: 'auto' }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12 }}>
              Preview da Mensagem
              {selectedList.length === 1 ? ` · personalizado para ${selectedList[0].name.split(' ')[0]}` : selectedList.length > 1 ? ` · ${selectedList.length} clientes` : ''}
            </div>
            <div style={{
              background: 'linear-gradient(135deg, #FAFAFA, #F8FAFC)', borderRadius: 12, padding: '18px 20px',
              border: '1px solid #F1F5F9', fontSize: 13, color: '#374151',
              lineHeight: 1.85, whiteSpace: 'pre-wrap',
              fontFamily: "'DM Sans', sans-serif",
            }}>
              {preview}
            </div>
          </div>

          <div style={{ padding: '16px 22px', borderTop: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 12, color: '#94A3B8' }}>
              {selected.size === 0
                ? 'Selecione os destinatários à esquerda'
                : `${selected.size} destinatário${selected.size !== 1 ? 's' : ''} selecionado${selected.size !== 1 ? 's' : ''}`}
            </span>
            <button
              onClick={() => selected.size > 0 && setSent(true)}
              disabled={selected.size === 0}
              className="btn-primary"
            >
              <IcoSend />
              Enviar para {selected.size > 0 ? selected.size : '—'} cliente{selected.size !== 1 ? 's' : ''}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Financeiro View ──────────────────────────────────────────────────────────

const IcoBarChart = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
  </svg>
)

const IcoBoleto = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <line x1="6" y1="8" x2="6" y2="16" /><line x1="10" y1="8" x2="10" y2="16" /><line x1="14" y1="8" x2="14" y2="16" /><line x1="18" y1="8" x2="18" y2="16" />
  </svg>
)

const IcoReceipt = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 2v20l3-2 3 2 3-2 3 2 3-2 3 2V2l-3 2-3-2-3 2-3-2-3 2-3-2z" />
    <line x1="8" y1="8" x2="16" y2="8" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="8" y1="16" x2="12" y2="16" />
  </svg>
)

export function FinanceiroView({ clients }: { clients: Client[] }) {
  const [filter, setFilter] = useState<FinFilter>('todos')
  const [selectedFinClient, setSelectedFinClient] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  // Computed stats
  const totalRecebido = FINANCEIRO_DATA.reduce((acc, f) =>
    acc + f.cobrancas.filter(c => c.status === 'pago').reduce((s, c) => s + c.valor, 0), 0)
  const totalAReceber = FINANCEIRO_DATA.reduce((acc, f) =>
    acc + f.cobrancas.filter(c => c.status !== 'pago').reduce((s, c) => s + c.valor, 0), 0)
  const totalAtrasado = FINANCEIRO_DATA.reduce((acc, f) =>
    acc + f.cobrancas.filter(c => c.status === 'atrasado').length, 0)
  const clientesEmDia = FINANCEIRO_DATA.filter(f => !f.cobrancas.some(c => c.status === 'atrasado')).length

  const finDataWithClient = FINANCEIRO_DATA.map(f => ({
    ...f,
    client: clients.find(c => c.id === f.clientId)!,
    statusGeral: f.cobrancas.some(c => c.status === 'atrasado') ? 'atrasado' as const
      : !f.entradaPaga ? 'aguardando' as const
      : 'em_dia' as const,
  })).filter(f => {
    const q = search.toLowerCase()
    const matchSearch = !q || f.client.name.toLowerCase().includes(q) || f.client.cpf.includes(q)
    const matchFilter = filter === 'todos' ? true
      : filter === 'atrasado' ? f.statusGeral === 'atrasado'
      : filter === 'aguardando' ? f.statusGeral === 'aguardando'
      : f.statusGeral === 'em_dia'
    return matchSearch && matchFilter
  })

  const selectedFin = selectedFinClient ? FINANCEIRO_DATA.find(f => f.clientId === selectedFinClient) : null
  const selectedClient = selectedFinClient ? clients.find(c => c.id === selectedFinClient) : null

  // ── Detail view ──
  if (selectedFin && selectedClient) {
    const pagas = selectedFin.cobrancas.filter(c => c.status === 'pago')
    const totalPago = pagas.reduce((s, c) => s + c.valor, 0)
    const progressPct = Math.round((totalPago / selectedFin.valorTotal) * 100)

    return (
      <div style={{ padding: '36px 44px', maxWidth: 1200 }} className="animate-fade-in-up">
        <button
          onClick={() => setSelectedFinClient(null)}
          style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#64748B', background: 'none', border: 'none', cursor: 'pointer', marginBottom: 22, fontFamily: "'DM Sans', sans-serif", padding: 0, transition: 'color 0.15s' }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#4F46E5' }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#64748B' }}
        >
          <IcoArrowLeft /> Voltar para Financeiro
        </button>

        {/* Hero */}
        <div className="glass-card" style={{ padding: '26px 30px', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <Avatar client={selectedClient} size={64} />
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0F172A', fontFamily: "'Bricolage Grotesque', sans-serif", margin: 0, marginBottom: 6 }}>
                {selectedClient.name}
              </h1>
              <div style={{ display: 'flex', gap: 16, fontSize: 13, color: '#64748B', flexWrap: 'wrap', marginBottom: 12 }}>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12 }}>CPF {selectedClient.cpf}</span>
                <span style={{ color: '#CBD5E1' }}>·</span>
                <span>Contrato: {fmtCurrency(selectedFin.valorTotal)}</span>
                <span style={{ color: '#CBD5E1' }}>·</span>
                <span>{selectedFin.parcelas}x de {fmtCurrency(selectedFin.saldo / selectedFin.parcelas)}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="progress-track" style={{ width: 220 }}>
                  <div className="progress-fill" style={{ width: `${progressPct}%`, background: progressPct === 100 ? 'linear-gradient(90deg, #10B981, #059669)' : 'linear-gradient(90deg, #6366F1, #4F46E5)' }} />
                </div>
                <span style={{ fontSize: 12, color: '#64748B' }}>{fmtCurrency(totalPago)} / {fmtCurrency(selectedFin.valorTotal)} ({progressPct}%)</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
              <span className={`badge badge-md ${selectedFin.objetivoAtingido ? 'badge-success' : 'badge-warning'}`}>
                {selectedFin.objetivoAtingido ? '✓ Objetivo atingido' : '⏳ Aguardando objetivo'}
              </span>
              {!selectedFin.objetivoAtingido && (
                <span style={{ fontSize: 11, color: '#94A3B8' }}>Parcelamento inicia após objetivo</span>
              )}
            </div>
          </div>
        </div>

        {/* Summary cards */}
        <div className="stagger-children" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
          <div className="stat-card">
            <div className="stat-label">Entrada</div>
            <div className="stat-value" style={{ fontSize: 28, color: selectedFin.entradaPaga ? '#059669' : '#D97706' }}>{fmtCurrency(selectedFin.entrada)}</div>
            <div className="stat-sub">{selectedFin.entradaPaga ? '✓ Paga' : 'Pendente'}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Pago</div>
            <div className="stat-value" style={{ fontSize: 28, color: '#4F46E5' }}>{fmtCurrency(totalPago)}</div>
            <div className="stat-sub">{pagas.length} parcela{pagas.length !== 1 ? 's' : ''}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Saldo Restante</div>
            <div className="stat-value" style={{ fontSize: 28, color: '#0F172A' }}>{fmtCurrency(selectedFin.valorTotal - totalPago)}</div>
            <div className="stat-sub">{selectedFin.cobrancas.filter(c => c.status !== 'pago').length} parcela(s) restante(s)</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Encargos</div>
            <div className="stat-value" style={{ fontSize: 28, color: selectedFin.cobrancas.some(c => c.status === 'atrasado') ? '#E11D48' : '#059669' }}>
              {fmtCurrency(selectedFin.cobrancas.filter(c => c.status === 'atrasado').reduce((s, c) => { const d = diasAtraso(c.vencimento); const enc = calcEncargos(c.valor, d); return s + enc.juros + enc.multa; }, 0))}
            </div>
            <div className="stat-sub">Juros 1%/dia + Multa 2%</div>
          </div>
        </div>

        {/* Cobranças table */}
        <div className="glass-card" style={{ padding: '22px 26px' }}>
          <h2 style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', marginBottom: 18, fontFamily: "'Bricolage Grotesque', sans-serif", display: 'flex', alignItems: 'center', gap: 8 }}>
            <IcoBoleto /> Cobranças e Parcelas
          </h2>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #E2E8F0' }}>
                  {['Parcela', 'Valor', 'Vencimento', 'Pagamento', 'Status', 'Encargos', 'Total Atualiz.', 'Ações'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px 12px', fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {selectedFin.cobrancas.map(cob => {
                  const diasAtr = cob.status === 'atrasado' ? diasAtraso(cob.vencimento) : 0
                  const encargos = cob.status === 'atrasado' ? calcEncargos(cob.valor, diasAtr) : null
                  const statusCfg = {
                    pago: { cls: 'badge-success', label: 'Pago' },
                    aberto: { cls: 'badge-warning', label: 'Em aberto' },
                    atrasado: { cls: 'badge-error', label: `Atrasado ${diasAtr}d` },
                    aguardando: { cls: 'badge-warning', label: 'Aguardando' },
                  }[cob.status]

                  return (
                    <tr key={cob.id} style={{ borderBottom: '1px solid #F1F5F9', transition: 'background 0.1s' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLTableRowElement).style.background = '#F8FAFC' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLTableRowElement).style.background = 'transparent' }}
                    >
                      <td style={{ padding: '12px', fontWeight: 600, color: '#0F172A' }}>
                        {cob.parcela === 0 ? 'Entrada' : `${cob.parcela}/${cob.totalParcelas}`}
                      </td>
                      <td style={{ padding: '12px', fontFamily: "'Geist Mono', monospace", color: '#1E293B' }}>
                        {fmtCurrency(cob.valor)}
                      </td>
                      <td style={{ padding: '12px', color: '#64748B' }}>{fmtDate(cob.vencimento)}</td>
                      <td style={{ padding: '12px', color: cob.pagamento ? '#059669' : '#94A3B8' }}>
                        {cob.pagamento ? fmtDate(cob.pagamento) : '—'}
                      </td>
                      <td style={{ padding: '12px' }}>
                        <span className={`badge badge-sm ${statusCfg.cls}`}>{statusCfg.label}</span>
                      </td>
                      <td style={{ padding: '12px', fontFamily: "'Geist Mono', monospace", color: encargos ? '#E11D48' : '#94A3B8', fontSize: 12 }}>
                        {encargos ? `+${fmtCurrency(encargos.juros + encargos.multa)}` : '—'}
                      </td>
                      <td style={{ padding: '12px', fontFamily: "'Geist Mono', monospace", fontWeight: 600, color: encargos ? '#E11D48' : '#1E293B' }}>
                        {encargos ? fmtCurrency(encargos.total) : fmtCurrency(cob.valor)}
                      </td>
                      <td style={{ padding: '12px' }}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {(cob.status === 'aberto' || cob.status === 'atrasado') && cob.boleto && (
                            <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: 11, borderRadius: 7 }}>
                              <IcoBoleto /> 2ª via
                            </button>
                          )}
                          {cob.status === 'pago' && (
                            <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: 11, borderRadius: 7 }}>
                              <IcoReceipt /> Recibo
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {selectedFin.cobrancas.some(c => c.status === 'atrasado') && (
            <div style={{ marginTop: 16, padding: '14px 18px', background: 'linear-gradient(135deg, #FFF1F2, #FFE4E6)', borderRadius: 12, border: '1px solid #FECDD3' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#881337', marginBottom: 4 }}>⚠ Encargos por Atraso</div>
              <div style={{ fontSize: 12, color: '#9F1239', lineHeight: 1.6 }}>
                Juros de <strong>1% ao dia</strong> sobre o valor da cobrança + multa única de <strong>2%</strong> sobre o valor original. Valores calculados automaticamente conforme regras registradas.
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  // ── List view ──
  const tabs = [
    { key: 'todos' as const, label: `Todos (${FINANCEIRO_DATA.length})` },
    { key: 'em_dia' as const, label: `Em dia (${FINANCEIRO_DATA.filter(f => !f.cobrancas.some(c => c.status === 'atrasado') && f.entradaPaga).length})` },
    { key: 'atrasado' as const, label: `Inadimplentes (${FINANCEIRO_DATA.filter(f => f.cobrancas.some(c => c.status === 'atrasado')).length})` },
    { key: 'aguardando' as const, label: `Aguardando (${FINANCEIRO_DATA.filter(f => !f.entradaPaga).length})` },
  ]

  return (
    <div style={{ padding: '36px 44px', maxWidth: 1200 }} className="animate-fade-in-up">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <h1 style={{ fontSize: 28, fontWeight: 800, color: '#0F172A', fontFamily: "'Bricolage Grotesque', sans-serif", margin: 0 }}>
              Financeiro
            </h1>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600, color: '#4F46E5', background: 'rgba(99,102,241,0.08)', borderRadius: 20, padding: '3px 10px' }}>
              <IcoBarChart /> PagBank
            </span>
          </div>
          <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>Cobranças, boletos e controle de pagamentos</p>
        </div>
        <button className="btn-primary">
          <IcoPlus /> Nova Cobrança
        </button>
      </div>

      {/* Stat cards */}
      <div className="stagger-children" style={{ display: 'flex', gap: 16, marginBottom: 28 }}>
        <StatCard label="Total Recebido" value={fmtCurrency(totalRecebido)} sub="entradas + parcelas pagas" color="#059669" gradient="linear-gradient(135deg, #10B981, #059669)" />
        <StatCard label="A Receber" value={fmtCurrency(totalAReceber)} sub="parcelas em aberto" color="#4F46E5" gradient="linear-gradient(135deg, #6366F1, #4F46E5)" />
        <StatCard label="Inadimplentes" value={totalAtrasado} sub={`cobrança${totalAtrasado !== 1 ? 's' : ''} em atraso`} color="#E11D48" gradient="linear-gradient(135deg, #F43F5E, #E11D48)" />
        <StatCard label="Em Dia" value={clientesEmDia} sub="clientes sem pendência" color="#0D9488" gradient="linear-gradient(135deg, #14B8A6, #0D9488)" />
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: 340 }}>
          <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8', pointerEvents: 'none' }}>
            <IcoSearch />
          </span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar cliente…" className="input-search" />
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {tabs.map(t => (
            <button key={t.key} onClick={() => setFilter(t.key)} className={`filter-pill ${filter === t.key ? 'active' : ''}`}>{t.label}</button>
          ))}
        </div>
      </div>

      {/* Client finance table */}
      <div className="glass-card" style={{ padding: '22px 26px' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #E2E8F0' }}>
                {['Cliente', 'Contrato', 'Entrada', 'Pago', 'Saldo', 'Situação', ''].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 12px', fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {finDataWithClient.map(f => {
                const totalPago = f.cobrancas.filter(c => c.status === 'pago').reduce((s, c) => s + c.valor, 0)
                const statusBadge = f.statusGeral === 'atrasado'
                  ? { cls: 'badge-error', label: 'Inadimplente' }
                  : f.statusGeral === 'aguardando'
                  ? { cls: 'badge-warning', label: 'Aguard. entrada' }
                  : { cls: 'badge-success', label: 'Em dia' }

                return (
                  <tr key={f.clientId}
                    onClick={() => setSelectedFinClient(f.clientId)}
                    style={{ borderBottom: '1px solid #F1F5F9', cursor: 'pointer', transition: 'background 0.1s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLTableRowElement).style.background = '#F8FAFC' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLTableRowElement).style.background = 'transparent' }}
                  >
                    <td style={{ padding: '14px 12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Avatar client={f.client} size={36} />
                        <div>
                          <div style={{ fontWeight: 500, color: '#0F172A' }}>{f.client.name}</div>
                          <div style={{ fontSize: 11, color: '#94A3B8', fontFamily: "'Geist Mono', monospace" }}>CPF {f.client.cpf}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 12px', fontFamily: "'Geist Mono', monospace", fontWeight: 600, color: '#1E293B' }}>
                      {fmtCurrency(f.valorTotal)}
                    </td>
                    <td style={{ padding: '14px 12px' }}>
                      <span className={`badge badge-sm ${f.entradaPaga ? 'badge-success' : 'badge-warning'}`}>
                        {f.entradaPaga ? '✓ Paga' : 'Pendente'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 12px', fontFamily: "'Geist Mono', monospace", color: '#059669', fontWeight: 500 }}>
                      {fmtCurrency(totalPago)}
                    </td>
                    <td style={{ padding: '14px 12px', fontFamily: "'Geist Mono', monospace", color: '#64748B' }}>
                      {fmtCurrency(f.valorTotal - totalPago)}
                    </td>
                    <td style={{ padding: '14px 12px' }}>
                      <span className={`badge badge-sm ${statusBadge.cls}`}>{statusBadge.label}</span>
                    </td>
                    <td style={{ padding: '14px 12px', textAlign: 'right' }}>
                      <span style={{ fontSize: 12, color: '#94A3B8' }}>Ver detalhes →</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {finDataWithClient.length === 0 && (
          <div style={{ textAlign: 'center', padding: '48px 20px', color: '#94A3B8' }}>
            <div style={{ fontSize: 30, marginBottom: 8, opacity: 0.5 }}>∅</div>
            <div style={{ fontSize: 14 }}>Nenhum cliente encontrado para este filtro.</div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [nav, setNav]                       = useState<NavSection>('painel')
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)

  const handleClientSelect = (client: Client) => {
    setSelectedClient(client)
    setNav('clientes')
  }

  const navItems: { key: NavSection; label: string; icon: React.ReactNode }[] = [
    { key: 'painel',      label: 'Painel',      icon: <IcoHome /> },
    { key: 'clientes',    label: 'Clientes',    icon: <IcoUsers /> },
    { key: 'comunicacao', label: 'Comunicação', icon: <IcoMail /> },
    { key: 'financeiro',  label: 'Financeiro',  icon: <IcoFinance /> },
  ]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F0F2F8', fontFamily: "'DM Sans', sans-serif" }}>
      {/* ── Sidebar ────────────────────────────── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div style={{
            width: 34, height: 34,
            background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
            borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.35)',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            </svg>
          </div>
          <span style={{ fontSize: 17, fontWeight: 800, color: '#fff', fontFamily: "'Bricolage Grotesque', sans-serif", letterSpacing: '-0.4px' }}>
            Nexus CRM
          </span>
        </div>

        <div style={{ padding: '0 0 8px', marginBottom: 6 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase', letterSpacing: '0.1em', padding: '0 22px', marginBottom: 8 }}>
            Menu
          </div>
          {navItems.map(item => (
            <button
              key={item.key}
              onClick={() => { setNav(item.key); if (item.key !== 'clientes') setSelectedClient(null) }}
              className={`sidebar-nav-item ${nav === item.key ? 'active' : ''}`}
            >
              {item.icon} {item.label}
            </button>
          ))}


        </div>

        {/* Sidebar footer: User */}
        <div style={{ marginTop: 'auto', padding: '16px 18px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 700, color: '#fff', fontFamily: "'Bricolage Grotesque', sans-serif",
            }}>
              MA
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>M. Admin</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>Administrador</div>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Page Content ───────────────────────── */}
      <main className="page-content">
        {nav === 'painel' && (
          <PainelView clients={CLIENTS} onClientSelect={handleClientSelect} />
        )}
        {nav === 'clientes' && !selectedClient && (
          <ClientesView clients={CLIENTS} onClientSelect={c => setSelectedClient(c)} />
        )}
        {nav === 'clientes' && selectedClient && (
          <ClientProfile client={selectedClient} onBack={() => setSelectedClient(null)} />
        )}
        {nav === 'comunicacao' && (
          <ComunicacaoView clients={CLIENTS} />
        )}
        {nav === 'financeiro' && (
          <FinanceiroView clients={CLIENTS} />
        )}
      </main>
    </div>
  )
}
