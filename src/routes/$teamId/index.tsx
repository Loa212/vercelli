import {
	IconFolder,
	IconUsers,
	IconChecklist,
	IconArrowRight,
	IconSettings,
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

export const Route = createFileRoute("/$teamId/")({
	component: RouteComponent,
});

function RouteComponent() {
	const { team } = parentRoute.useLoaderData();
	const totalTodos = team.projects.reduce(
		(sum, p) => sum + (p.todos?.length ?? 0),
		0,
	);

	return (
		<div className="space-y-8">
			<div className="flex items-center justify-between">
				<div className="space-y-1">
					<h1 className="text-2xl font-bold tracking-tight">{team.name}</h1>
					<p className="text-muted-foreground text-sm">
						Team overview and quick actions
					</p>
				</div>
				<div
					className="size-10 rounded-lg"
					style={{ background: team.color }}
				/>
			</div>

			<div className="grid gap-4 sm:grid-cols-3">
				<Card>
					<CardHeader className="pb-2">
						<CardDescription>Projects</CardDescription>
						<CardTitle className="text-3xl tabular-nums">
							{team.projects.length}
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="flex items-center gap-1 text-muted-foreground text-xs">
							<IconFolder className="size-3.5" />
							Active projects
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="pb-2">
						<CardDescription>Members</CardDescription>
						<CardTitle className="text-3xl tabular-nums">
							{team.projects.length + 1}
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="flex items-center gap-1 text-muted-foreground text-xs">
							<IconUsers className="size-3.5" />
							Team members
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="pb-2">
						<CardDescription>Open todos</CardDescription>
						<CardTitle className="text-3xl tabular-nums">
							{totalTodos}
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="flex items-center gap-1 text-muted-foreground text-xs">
							<IconChecklist className="size-3.5" />
							Across all projects
						</div>
					</CardContent>
				</Card>
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				<Card>
					<CardHeader>
						<CardTitle>Projects</CardTitle>
						<CardDescription>
							Recent projects in this team
						</CardDescription>
					</CardHeader>
					<CardContent className="space-y-3">
						{team.projects.map((project) => (
							<Link
								key={project.id}
								to="/$teamId/$projectId"
								params={{ teamId: team.id, projectId: project.id }}
								className="flex items-center justify-between rounded-md border p-3 hover:bg-muted/50 transition-colors"
							>
								<div className="flex items-center gap-3">
									<div className="flex size-8 items-center justify-center rounded-md bg-muted font-medium text-sm">
										{project.iconName}
									</div>
									<span className="font-medium text-sm">
										{project.name}
									</span>
								</div>
								<div className="flex items-center gap-2">
									{project.todos && project.todos.length > 0 && (
										<Badge variant="secondary">
											{project.todos.length} todo{project.todos.length > 1 ? "s" : ""}
										</Badge>
									)}
									<IconArrowRight className="size-4 text-muted-foreground" />
								</div>
							</Link>
						))}
					</CardContent>
				</Card>

				<div className="space-y-4">
					<Card>
						<CardHeader>
							<CardTitle>Quick actions</CardTitle>
						</CardHeader>
						<CardContent className="grid gap-2">
							<Button variant="outline" className="justify-start" asChild>
								<Link
									to="/$teamId/projects"
									params={{ teamId: team.id }}
								>
									<IconFolder className="size-4" />
									View all projects
								</Link>
							</Button>
							<Button variant="outline" className="justify-start" asChild>
								<Link
									to="/$teamId/team"
									params={{ teamId: team.id }}
								>
									<IconUsers className="size-4" />
									Manage team
								</Link>
							</Button>
							<Button variant="outline" className="justify-start">
								<IconPlus className="size-4" />
								New project
							</Button>
							<Button variant="outline" className="justify-start">
								<IconSettings className="size-4" />
								Team settings
							</Button>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
