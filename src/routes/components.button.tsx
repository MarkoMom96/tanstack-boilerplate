import { Button } from '@/components/button'
import { createFileRoute } from '@tanstack/react-router'
import { Share, Check, Plus, Trash } from 'lucide-react'

export const Route = createFileRoute('/components/button')({
  component: RouteComponent
})

function RouteComponent() {
  return (
    <div className="p-2">
      <div className="mb-2 flex items-center gap-2">
        <Button>Primary</Button>
        <Button color="secondary">Secondary</Button>
        <Button variant="default" size="sm">
          Small
        </Button>
        <Button size="icon">
          <Share />
        </Button>
      </div>
      <div className="mb-2 flex items-center gap-2">
        <Button variant="outline">Primary</Button>
        <Button variant="outline" color="secondary" size="sm">
          Secondary
        </Button>
        <Button variant="outline" color="secondary" size="icon">
          <Check />
        </Button>
      </div>
      <div className="mb-2 flex items-center gap-2">
        <Button variant="ghost">Primary</Button>
        <Button variant="ghost" color="secondary">
          Secondary
        </Button>
        <Button variant="ghost" size="icon">
          <Plus />
        </Button>
      </div>
      <div className="mb-2 flex items-center gap-2">
        <Button color="destructive">Primary</Button>
        <Button color="destructive" variant="outline">
          Outlined
        </Button>
        <Button color="destructive" size="icon" variant="ghost">
          <Trash />
        </Button>
      </div>
    </div>
  )
}
