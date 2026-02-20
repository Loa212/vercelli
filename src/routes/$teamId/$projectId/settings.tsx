import {
	IconAlertTriangle,
	IconPencil,
} from "@tabler/icons-react";
import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import { Button } from "~/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Separator } from "~/components/ui/separator";

const parentRoute = getRouteApi("/$teamId");

export const Route = createFileRoute("/$teamId/$projectId/settings")({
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

	return (
		<div className="space-y-6">
			<div className="space-y-1">
				<h1 className="text-2xl font-bold tracking-tight">Settings</h1>
				<p className="text-muted-foreground text-sm">
					Manage settings for {project.name}
				</p>
			</div>

			<Card>
				<CardHeader>
					<CardTitle>General</CardTitle>
					<CardDescription>
						Project name and identifier
					</CardDescription>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="grid gap-2">
						<Label htmlFor="project-name">Project name</Label>
						<div className="flex gap-2">
							<Input
								id="project-name"
								defaultValue={project.name}
								className="max-w-sm"
							/>
							<Button variant="outline" size="icon">
								<IconPencil className="size-4" />
							</Button>
						</div>
					</div>
					<div className="grid gap-2">
						<Label htmlFor="project-icon">Icon</Label>
						<div className="flex gap-2">
							<Input
								id="project-icon"
								defaultValue={project.iconName}
								className="max-w-20"
							/>
							<Button variant="outline" size="icon">
								<IconPencil className="size-4" />
							</Button>
						</div>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Danger zone</CardTitle>
					<CardDescription>
						Irreversible and destructive actions
					</CardDescription>
				</CardHeader>
				<CardContent className="space-y-4">
					<Separator />
					<div className="flex items-center justify-between">
						<div className="space-y-0.5">
							<p className="text-sm font-medium">Delete project</p>
							<p className="text-xs text-muted-foreground">
								Permanently delete {project.name} and all its data
							</p>
						</div>
						<Button variant="destructive" size="sm">
							<IconAlertTriangle className="size-4" />
							Delete
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
