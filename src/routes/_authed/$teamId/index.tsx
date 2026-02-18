import { createFileRoute } from "@tanstack/react-router";
import { TEAMS } from "~/lib/data";

export const Route = createFileRoute("/_authed/$teamId/")({
	component: RouteComponent,
});

function RouteComponent() {
	const { teamId } = Route.useParams();
	const team = TEAMS.find((t) => t.id === teamId);
	return (
		<div>
			<h1 className="text-2xl font-bold">{team?.name ?? "Team not found"}</h1>
		</div>
	);
}
