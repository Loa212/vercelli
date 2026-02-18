import { createFileRoute } from "@tanstack/react-router";
import { TEAMS } from "~/lib/data";

export const Route = createFileRoute("/_authed/$teamId/$projectId")({
	component: RouteComponent,
});

function RouteComponent() {
	const { teamId, projectId } = Route.useParams();
	const team = TEAMS.find((t) => t.id === teamId);
	const project = team?.projects.find((p) => p.id === projectId);
	return (
		<div>
			<h1 className="text-2xl font-bold">
				{project?.name ?? "Project not found"}
			</h1>
			<p className="text-muted-foreground">{team?.name}</p>
		</div>
	);
}
