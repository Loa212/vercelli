import { IconTriangleFilled } from "@tabler/icons-react";
import { getRouteApi, Link, useParams } from "@tanstack/react-router";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import { TeamProjectSwitcher } from "./team-project-switcher";

const route = getRouteApi("/$teamId");

export function SiteHeader() {
	const { projectId } = useParams({ strict: false });
	const { team } = route.useLoaderData();

	return (
		<header className="flex flex-col h-(--header-height) shrink-0 items-center gap-6 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
			<div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6 py-1">
				<IconTriangleFilled />
				<Separator
					orientation="vertical"
					className="mx-2 data-[orientation=vertical]:h-4 border rotate-25 border-foreground"
				/>
				<TeamProjectSwitcher display="team" />

				{projectId && (
					<>
						<Separator
							orientation="vertical"
							className="mx-2 data-[orientation=vertical]:h-4 border rotate-25 border-foreground"
						/>
						<TeamProjectSwitcher display="project" />
					</>
				)}

				<div className="ml-auto flex items-center gap-2">
					<Button variant="ghost" asChild size="sm" className="hidden sm:flex">
						<a
							href="https://github.com/shadcn-ui/ui/tree/main/apps/v4/app/(examples)/dashboard"
							rel="noopener noreferrer"
							target="_blank"
							className="dark:text-foreground"
						>
							GitHub
						</a>
					</Button>
				</div>
			</div>

			<nav className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
				<ul className="flex items-center gap-3">
					{projectId ? (
						<>
							<li>
								<Link
									to="/$teamId/$projectId"
									params={{ teamId: team.id, projectId }}
									activeProps={{ className: "*:border-b! *:border-white" }}
									activeOptions={{ exact: true }}
								>
									<Button
										variant="link"
										className="rounded-none hover:no-underline hover:bg-muted"
									>
										Todos
									</Button>
								</Link>
							</li>
							<li>
								<Link
									to="/$teamId/$projectId/settings"
									params={{ teamId: team.id, projectId }}
									activeProps={{ className: "*:border-b! *:border-white" }}
								>
									<Button
										variant="link"
										className="rounded-none hover:no-underline hover:bg-muted"
									>
										Settings
									</Button>
								</Link>
							</li>
						</>
					) : (
						<>
							<li>
								<Link
									to="/$teamId"
									params={{ teamId: team.id }}
									activeProps={{ className: "*:border-b! *:border-white" }}
									activeOptions={{ exact: true }}
								>
									<Button
										variant="link"
										className="rounded-none hover:no-underline hover:bg-muted"
									>
										Overview
									</Button>
								</Link>
							</li>
							<li>
								<Link
									to="/$teamId/projects"
									params={{ teamId: team.id }}
									activeProps={{ className: "*:border-b! *:border-white" }}
								>
									<Button
										variant="link"
										className="rounded-none hover:no-underline hover:bg-muted"
									>
										Projects
									</Button>
								</Link>
							</li>
							<li>
								<Link
									to="/$teamId/team"
									params={{ teamId: team.id }}
									activeProps={{ className: "*:border-b! *:border-white" }}
								>
									<Button
										variant="link"
										className="rounded-none hover:no-underline hover:bg-muted"
									>
										Team
									</Button>
								</Link>
							</li>
						</>
					)}
				</ul>
			</nav>
		</header>
	);
}
