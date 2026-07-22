import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/shared/components/ui'

export function TabsSection() {
  return (
    <section id="tabs" className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Abas</h2>
        <p className="mt-1 text-sm text-slate-500">
          Navegação por abas com indicador animado e navegação por teclado (setas).
        </p>
      </div>

      <Tabs defaultValue="resumo" className="max-w-xl">
        <TabsList>
          <TabsTrigger value="resumo">Resumo</TabsTrigger>
          <TabsTrigger value="documentos">Cofre de Documentos</TabsTrigger>
          <TabsTrigger value="historico">Histórico</TabsTrigger>
        </TabsList>
        <TabsContent value="resumo" className="text-sm text-slate-600">
          Dados cadastrais e informações gerais do cliente.
        </TabsContent>
        <TabsContent value="documentos" className="text-sm text-slate-600">
          Lista de documentos enviados, pendentes e incorretos.
        </TabsContent>
        <TabsContent value="historico" className="text-sm text-slate-600">
          Linha do tempo de eventos e alterações do cliente.
        </TabsContent>
      </Tabs>
    </section>
  )
}
