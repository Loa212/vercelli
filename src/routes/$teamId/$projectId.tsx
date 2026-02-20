import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/$teamId/$projectId")({
	component: RouteComponent,
});

function RouteComponent() {
	return <Outlet />;
}
