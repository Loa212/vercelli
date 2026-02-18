import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authed/$teamId/projects')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/projects"!</div>
}
