import { useState } from 'react'
import {
  Checkbox,
  Switch,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
} from '@/shared/components/ui'

export function SelectionSection() {
  const [checked, setChecked] = useState<boolean | 'indeterminate'>('indeterminate')
  const [on, setOn] = useState(true)

  return (
    <section id="selection" className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Seleção</h2>
        <p className="mt-1 text-sm text-slate-500">
          Checkbox, Switch e Select, com foco por teclado e estados intermediários.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-8">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <Checkbox checked={checked} onCheckedChange={setChecked} />
          Selecionar todos {checked === 'indeterminate' && '(parcial)'}
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <Checkbox defaultChecked />
          Documento recebido
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-400">
          <Checkbox disabled />
          Desabilitado
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-8">
        <label className="flex items-center gap-3 text-sm text-slate-700">
          <Switch checked={on} onCheckedChange={setOn} />
          Notificações por e-mail {on ? '(ativado)' : '(desativado)'}
        </label>
        <label className="flex items-center gap-3 text-sm text-slate-400">
          <Switch disabled />
          Desabilitado
        </label>
      </div>

      <div className="max-w-xs">
        <Select defaultValue="pendente">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Status do documento</SelectLabel>
              <SelectItem value="pendente">Pendente</SelectItem>
              <SelectItem value="recebido">Recebido</SelectItem>
              <SelectItem value="incorreto">Incorreto</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </section>
  )
}
