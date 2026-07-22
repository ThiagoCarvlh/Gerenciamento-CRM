import { useState } from 'react'
import { Input, Textarea } from '@/shared/components/ui'
import { Search, Mail } from 'lucide-react'

export function FormsSection() {
  const [value, setValue] = useState('')

  return (
    <section id="forms" className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Campos de Formulário</h2>
        <p className="mt-1 text-sm text-slate-500">
          Input e Textarea com rótulo, texto de ajuda, erro e ícones.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Input label="Nome completo" placeholder="Maria Silva" />
        <Input
          label="E-mail"
          placeholder="maria@email.com"
          leftIcon={<Mail size={16} />}
          helperText="Usaremos para enviar comunicados."
        />
        <Input label="CPF" placeholder="000.000.000-00" error="CPF inválido." />
        <Input
          label="Buscar"
          placeholder="Buscar cliente…"
          leftIcon={<Search size={16} />}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Input label="Campo desabilitado" placeholder="—" disabled />
        <div className="flex flex-col gap-3">
          <Input size="sm" placeholder="Pequeno" />
          <Input size="md" placeholder="Médio" />
          <Input size="lg" placeholder="Grande" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Textarea
          label="Observações"
          placeholder="Escreva uma observação…"
          helperText="Máximo de 500 caracteres."
        />
        <Textarea
          label="Motivo da pendência"
          placeholder="Descreva o motivo…"
          error="Este campo é obrigatório."
        />
      </div>
    </section>
  )
}
