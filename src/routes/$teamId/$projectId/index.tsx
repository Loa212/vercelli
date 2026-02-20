import {
	IconCircle,
	IconCircleCheck,
	IconChecklist,
} from "@tabler/icons-react";
import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import { Badge } from "~/components/ui/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "~/components/ui/card";

const parentRoute = getRouteApi("/$teamId");

export const Route = createFileRoute("/$teamId/$projectId/")({
	component: RouteComponent,
});

function RouteComponent() {
	const { projectId } = Route.useParams();
	const { team } = parentRoute.useLoaderData();
	const project = team.projects.find((p) => p.id === projectId);

	if (!project) {
		return (
			<div className="py-12 text-center text-muted-foreground">
				Project not found
			</div>
		);
	}

	const todos = project.todos ?? [];

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<div className="space-y-1">
					<h1 className="text-2xl font-bold tracking-tight">
						{project.name}
					</h1>
					<p className="text-muted-foreground text-sm">
						{team.name}
					</p>
				</div>
				<div className="flex size-10 items-center justify-center rounded-lg bg-muted font-semibold text-lg">
					{project.iconName}
				</div>
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				<Card>
					<CardHeader className="pb-2">
						<CardDescription>Open</CardDescription>
						<CardTitle className="text-3xl tabular-nums">
							{todos.length}
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="flex items-center gap-1 text-muted-foreground text-xs">
							<IconChecklist className="size-3.5" />
							Todos remaining
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="pb-2">
						<CardDescription>Completed</CardDescription>
						<CardTitle className="text-3xl tabular-nums">0</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="flex items-center gap-1 text-muted-foreground text-xs">
							<IconCircleCheck className="size-3.5" />
							Tasks done
						</div>
					</CardContent>
				</Card>
			</div>

			<Card>
				<CardHeader>
					<CardTitle>Todos</CardTitle>
					<CardDescription>
						{todos.length} item{todos.length !== 1 ? "s" : ""} to do
					</CardDescription>
				</CardHeader>
				<CardContent>
					{todos.length === 0 ? (
						<p className="text-sm text-muted-foreground py-4 text-center">
							No todos yet
						</p>
					) : (
						<div className="space-y-2">
							{todos.map((todo, i) => (
								<div
									key={i}
									className="flex items-center gap-3 rounded-md border p-3"
								>
									<IconCircle className="size-4 text-muted-foreground shrink-0" />
									<span className="text-sm">{todo}</span>
									<Badge variant="outline" className="ml-auto shrink-0 text-xs">
										open
									</Badge>
								</div>
							))}
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
