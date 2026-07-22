import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
  Badge,
} from '@/shared/components/ui'

export function CardsSection() {
  return (
    <section id="cards" className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Cartões</h2>
        <p className="mt-1 text-sm text-slate-500">
          Contêiner de vidro fosco com sombra suave — substitui divs cruas espalhadas pela tela.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Maria Fernanda Silva</CardTitle>
            <CardDescription>maria.silva@email.com</CardDescription>
          </CardHeader>
          <CardContent>3 documentos recebidos, 1 pendente.</CardContent>
          <CardFooter>
            <span className="text-xs text-slate-400">Desde 12/03/2025</span>
            <Badge variant="warning">1 pendente</Badge>
          </CardFooter>
        </Card>

        <Card interactive>
          <CardHeader>
            <CardTitle>Cartão interativo</CardTitle>
            <CardDescription>Passe o mouse para ver o efeito de elevação.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button size="sm" variant="secondary">
              Ver detalhes
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
