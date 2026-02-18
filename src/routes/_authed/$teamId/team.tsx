import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authed/$teamId/team')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/team"!</div>
}
