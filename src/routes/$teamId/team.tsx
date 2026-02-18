import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/$teamId/team')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/team"!</div>
}
