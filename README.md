# 🔷 Nexus CRM

Sistema interno de gerenciamento de clientes, documentos e cobranças. Desenvolvido para uso exclusivo da equipe administrativa — sem portal externo.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

---

## 📸 Screenshots

<details>
<summary>Painel Geral</summary>

Dashboard com visão consolidada: stat cards, clientes com pendências e atividade recente.
</details>

<details>
<summary>Clientes</summary>

Listagem com busca, filtros por status e cards interativos. Perfil completo com dados pessoais, cofre de documentos e histórico.
</details>

<details>
<summary>Financeiro</summary>

Controle de cobranças por cliente: entrada, parcelas, boletos (PagBank), cálculo automático de encargos (juros 1%/dia + multa 2%).
</details>

<details>
<summary>Comunicação</summary>

Mala direta com seleção de destinatários por status, templates personalizados e preview em tempo real.
</details>

---

## ✨ Funcionalidades

### MVP (implementado)
- **Painel Geral** — stat cards, lista de pendências, timeline de atividades
- **Cadastro de Clientes** — dados pessoais, CPF, RG/CIN, endereço, título de eleitor, cert. reservista
- **Gestão de Documentos** — upload, status (pendente / recebido / incorreto), download, substituição
- **Comunicação (Mala Direta)** — seleção em lote, filtro por pendências/incorretos, preview de e-mail
- **Financeiro** — condições do contrato, parcelas, boletos, 2ª via, recibo, cálculo de encargos

### Etapa Futura
- [ ] Integração real com PagBank (boletos e confirmação de pagamento)
- [ ] Emissão de nota fiscal
- [ ] Geração de ficha cadastral em PDF
- [ ] Envio de documentos pelo cliente via link + validação com IA
- [ ] Autenticação e controle de permissões (admin / operador)

---

## 🚀 Quick Start

### Pré-requisitos

- [Node.js](https://nodejs.org/) >= 18
- npm ou pnpm

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/nexus-crm.git
cd nexus-crm

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O app estará disponível em **http://localhost:5173**

### Build de produção

```bash
npm run build
npm run preview
```

---

## 🛠️ Tech Stack

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| **React** | 19 | UI framework |
| **TypeScript** | 5.7 | Tipagem estática |
| **Vite** | 8 | Build tool + HMR |
| **Tailwind CSS** | 4 | Design system e utilidades |

### Fontes
- [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) — títulos e destaques
- [DM Sans](https://fonts.google.com/specimen/DM+Sans) — corpo de texto
- [Geist Mono](https://fonts.google.com/specimen/Geist+Mono) — dados numéricos (CPF, valores, datas)

---

## 📁 Estrutura do Projeto (Feature-Sliced Design)

```
src/
├── app/                          # Shell da aplicação
│   ├── App.tsx                   # Root: providers + router
│   └── router.tsx                # Definição de rotas (react-router-dom)
│
├── layouts/
│   └── DashboardLayout.tsx       # Sidebar + Outlet (wrapper global)
│
├── features/                     # Módulos de negócio
│   ├── auth/                     # 🔐 Autenticação
│   │   ├── guards/               # AuthGuard, RoleGuard
│   │   ├── store/                # Zustand store
│   │   └── types/
│   ├── clients/                  # 👤 Cadastro de clientes
│   │   ├── data/                 # Mock data
│   │   ├── pages/                # ClientsListPage, ClientDetailPage
│   │   ├── services/             # API service stub
│   │   └── types/
│   ├── communication/            # 📧 Mala direta
│   │   ├── pages/
│   │   ├── services/
│   │   └── templates/            # Modelos de e-mail
│   ├── dashboard/                # 📊 Painel geral
│   │   └── pages/
│   ├── financial/                # 💰 Financeiro
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/             # PagBank integration stub
│   │   └── utils/                # Cálculo de encargos
│   └── reports/                  # 📑 Relatórios & PDF (placeholder)
│       └── services/
│
├── shared/                       # Código compartilhado
│   ├── components/
│   │   ├── icons/Icons.tsx       # Biblioteca SVG centralizada
│   │   └── ui/                   # StatCard, StatusBadge
│   ├── constants/                # routes.ts, roles.ts
│   └── utils/                    # format.ts, validators.ts, permissions.ts
│
├── App.tsx                       # Componentes visuais (legado, sendo migrado)
├── index.css                     # Design system global
└── main.tsx                      # Entry point React
```

---

## 📋 Módulos de Negócio

### 1. Painel Geral
Visão consolidada com métricas (clientes, docs pendentes, incorretos, regulares), lista de clientes com problemas e timeline de atividade recente.

### 2. Clientes
Cadastro completo com dados pessoais e documentação. Inclui busca por nome/CPF/e-mail, filtros por status, e perfil detalhado com abas (Resumo, Cofre de Documentos, Histórico).

### 3. Gestão de Documentos
Cada cliente possui um cofre com status por documento: CPF, RG/CIN, Título de Eleitor, Cert. Reservista, Certidão de Nascimento, Comprovante de Endereço. Suporte a upload por drag-and-drop.

### 4. Comunicação
Disparo de e-mails em lote (mala direta). Seleção de destinatários por filtro (pendentes/incorretos/todos), template com dados dinâmicos do cliente, preview personalizado e confirmação de envio.

### 5. Financeiro
Controle de cobranças vinculadas ao contrato: taxa de entrada (R$ 1.000), parcelamento após objetivo atingido, emissão de boletos (PagBank), 2ª via, recibos, e cálculo automático de encargos por atraso (juros 1%/dia + multa 2%).

---

## 🔒 Considerações de Segurança (LGPD)

O sistema lida com dados pessoais sensíveis (CPF, RG, certidões, fotos). Para produção:

- [ ] Autenticação individual por usuário (sem acesso compartilhado)
- [ ] Controle de permissões por perfil (admin / operador)
- [ ] Registro de ações (auditoria de consultas, alterações e downloads)
- [ ] Criptografia em trânsito (HTTPS) e armazenamento
- [ ] Política de retenção e descarte conforme LGPD
- [ ] Validação de formato/tamanho de arquivos no upload

---

## 📜 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento com HMR |
| `npm run build` | Gera build de produção em `dist/` |
| `npm run preview` | Serve o build de produção localmente |

---

## 📄 Licença

Projeto privado — uso interno.
