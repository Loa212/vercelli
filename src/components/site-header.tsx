import { IconTriangleFilled } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import React from "react";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import { type Team, TeamProjectSwitcher } from "./team-project-switcher";

const TEAMS: Team[] = [
	{
		id: "1",
		name: "loa212's projects",
		color: "linear-gradient(135deg, #6ee7b7, #3b82f6, #a78bfa)",
		projects: [
			{ id: "p3", name: "dashboard", icon: "D" },
			{ id: "p4", name: "analytics", icon: "A" },
			{ id: "p8", name: "portfolio", icon: "P" },
		],
	},
	{
		id: "2",
		name: "ALLTRENDS",
		color: "linear-gradient(135deg, #f97316, #eab308, #22c55e)",
		projects: [
			{ id: "p5", name: "trend-api", icon: "T" },
			{ id: "p6", name: "web-scraper", icon: "W" },
			{ id: "p9", name: "data-pipeline", icon: "D" },
			{ id: "p10", name: "insights-ui", icon: "I" },
		],
	},
	{
		id: "3",
		name: "LoaTeam",
		color: "linear-gradient(135deg, #8b5cf6, #ec4899, #6366f1)",
		projects: [
			{ id: "p1", name: "ftm-app", icon: "F" },
			{ id: "p2", name: "opti", icon: "O" },
		],
	},
	{
		id: "4",
		name: "Main",
		color: "linear-gradient(135deg, #a855f7, #ec4899)",
		projects: [
			{ id: "p7", name: "main-site", icon: "M" },
			{ id: "p11", name: "docs", icon: "D" },
			{ id: "p12", name: "design-system", icon: "S" },
		],
	},
];

export function SiteHeader() {
	const [selectedTeam, setSelectedTeam] = React.useState<Team>(TEAMS[2]);
	const [selectedProject, setSelectedProject] = React.useState(
		TEAMS[2].projects[0],
	);
	return (
		<header className="flex flex-col h-(--header-height) shrink-0 items-center gap-6 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
			<div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6 py-1">
				<IconTriangleFilled />
				<Separator
					orientation="vertical"
					className="mx-2 data-[orientation=vertical]:h-4 border rotate-25 border-foreground"
				/>
				<TeamProjectSwitcher
					teams={TEAMS}
					selectedTeam={selectedTeam}
					selectedProject={selectedProject}
					onTeamChange={setSelectedTeam}
					onProjectChange={setSelectedProject}
				/>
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
					<li>
						<Link
							to="/"
							activeProps={{ className: "*:border-b! *:border-white border-o" }}
						>
							<Button
								variant="link"
								className="rounded-none hover:no-underline hover:bg-muted"
							>
								Home
							</Button>
						</Link>
					</li>
					<li>
						<Link
							to="/projects"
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
							to="/team"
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
				</ul>
			</nav>
		</header>
	);
}
