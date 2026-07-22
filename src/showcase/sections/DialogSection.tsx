import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  Button,
} from '@/shared/components/ui'

export function DialogSection() {
  return (
    <section id="dialog" className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Diálogo</h2>
        <p className="mt-1 text-sm text-slate-500">
          Modal acessível com trap de foco, fechamento por Esc/clique fora e retorno de foco ao
          gatilho.
        </p>
      </div>

      <Dialog>
        <DialogTrigger asChild>
          <Button>Abrir diálogo</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar exclusão</DialogTitle>
            <DialogDescription>
              Esta ação não pode ser desfeita. O cliente será removido permanentemente.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="secondary">Cancelar</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button variant="destructive">Excluir</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}
