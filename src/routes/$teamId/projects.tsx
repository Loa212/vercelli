import {
	IconArrowRight,
	IconChecklist,
	IconPlus,
} from "@tabler/icons-react";
import { createFileRoute, getRouteApi, Link } from "@tanstack/react-router";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "~/components/ui/card";

const parentRoute = getRouteApi("/$teamId");

export const Route = createFileRoute("/$teamId/projects")({
	component: RouteComponent,
});

function RouteComponent() {
	const { team } = parentRoute.useLoaderData();

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<div className="space-y-1">
					<h1 className="text-2xl font-bold tracking-tight">Projects</h1>
					<p className="text-muted-foreground text-sm">
						{team.projects.length} project{team.projects.length !== 1 ? "s" : ""} in {team.name}
					</p>
				</div>
				<Button size="sm">
					<IconPlus className="size-4" />
					New project
				</Button>
			</div>

			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{team.projects.map((project) => {
					const todoCount = project.todos?.length ?? 0;
					return (
						<Link
							key={project.id}
							to="/$teamId/$projectId"
							params={{ teamId: team.id, projectId: project.id }}
							className="group"
						>
							<Card className="h-full transition-colors group-hover:border-foreground/20">
								<CardHeader>
									<div className="flex items-center justify-between">
										<div className="flex size-10 items-center justify-center rounded-lg bg-muted font-semibold">
											{project.iconName}
										</div>
										<IconArrowRight className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
									</div>
									<CardTitle className="pt-2">{project.name}</CardTitle>
									<CardDescription className="flex items-center gap-1">
										<IconChecklist className="size-3.5" />
										{todoCount} open todo{todoCount !== 1 ? "s" : ""}
									</CardDescription>
								</CardHeader>
								{todoCount > 0 && (
									<CardContent>
										<div className="flex flex-wrap gap-1.5">
											{project.todos!.slice(0, 3).map((todo) => (
												<Badge key={todo} variant="outline" className="font-normal text-xs">
													{todo}
												</Badge>
											))}
											{todoCount > 3 && (
												<Badge variant="secondary" className="text-xs">
													+{todoCount - 3} more
												</Badge>
											)}
										</div>
									</CardContent>
								)}
							</Card>
						</Link>
					);
				})}
			</div>
		</div>
	);
}
