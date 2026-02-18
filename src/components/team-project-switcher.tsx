"use client";

import { Check, ChevronsUpDown, PlusCircle, Search } from "lucide-react";
import * as React from "react";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "~/components/ui/popover";
import { ScrollArea } from "~/components/ui/scroll-area";
import { Separator } from "~/components/ui/separator";
import { cn } from "~/lib/utils";
import { Button } from "./ui/button";

// --- Types ---

export interface Project {
	id: string;
	name: string;
	icon: React.ReactNode;
}

export interface Team {
	id: string;
	name: string;
	color: string;
	projects: Project[];
}

interface TeamProjectSwitcherProps {
	teams: Team[];
	selectedTeam: Team;
	selectedProject?: Project;
	onTeamChange: (team: Team) => void;
	onProjectChange?: (project: Project) => void;
	onCreateTeam?: () => void;
	onCreateProject?: () => void;
}

// --- Helpers ---

function TeamAvatar({ color, size = 24 }: { color: string; size?: number }) {
	return (
		<div
			className="shrink-0 rounded-full"
			style={{
				width: size,
				height: size,
				background: color,
			}}
		/>
	);
}

// --- Component ---

export function TeamProjectSwitcher({
	teams,
	selectedTeam,
	selectedProject,
	onTeamChange,
	onProjectChange,
	onCreateTeam,
	onCreateProject,
}: TeamProjectSwitcherProps) {
	const [open, setOpen] = React.useState(false);
	const [teamSearch, setTeamSearch] = React.useState("");
	const [projectSearch, setProjectSearch] = React.useState("");
	const teamInputRef = React.useRef<HTMLInputElement>(null);

	const filteredTeams = teams.filter((team) =>
		team.name.toLowerCase().includes(teamSearch.toLowerCase()),
	);

	const filteredProjects = (selectedTeam.projects ?? []).filter((project) =>
		project.name.toLowerCase().includes(projectSearch.toLowerCase()),
	);

	React.useEffect(() => {
		if (open) {
			setTimeout(() => teamInputRef.current?.focus(), 0);
		} else {
			setTeamSearch("");
			setProjectSearch("");
		}
	}, [open]);

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<div className="flex items-center gap-2">
				<TeamAvatar color={selectedTeam.color} size={20} />
				<span className="max-w-30 truncate">{selectedTeam.name}</span>
			</div>
			<PopoverTrigger asChild>
				<Button
					role="combobox"
					aria-expanded={open}
					aria-label="Select team and project"
					variant="ghost"
				>
					<ChevronsUpDown className="ml-1 size-4 shrink-0 text-muted-foreground" />
				</Button>
			</PopoverTrigger>
			<PopoverContent
				className="w-135 p-0 overflow-hidden"
				align="start"
				sideOffset={8}
			>
				<div className="flex h-85">
					{/* Teams Panel */}
					<div className="flex w-1/2 flex-col border-r border-border">
						<div className="flex items-center gap-2 border-b border-border px-3">
							<Search className="size-4 shrink-0 text-muted-foreground" />
							<input
								ref={teamInputRef}
								value={teamSearch}
								onChange={(e) => setTeamSearch(e.target.value)}
								placeholder="Find Team..."
								className="h-10 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
							/>
						</div>
						<div className="px-3 pt-3 pb-1.5">
							<span className="text-xs font-medium text-muted-foreground">
								Teams
							</span>
						</div>
						<ScrollArea className="flex-1">
							<div className="px-1.5 pb-1.5">
								{filteredTeams.length === 0 ? (
									<div className="py-4 text-center text-sm text-muted-foreground">
										No teams found.
									</div>
								) : (
									filteredTeams.map((team) => {
										const isSelected = selectedTeam.id === team.id;
										return (
											<button
												key={team.id}
												type="button"
												onClick={() => {
													onTeamChange(team);
													setTeamSearch("");
												}}
												className={cn(
													"flex w-full items-center gap-3 rounded-md px-2 py-2.5 text-sm transition-colors",
													isSelected
														? "bg-accent text-accent-foreground"
														: "text-foreground hover:bg-accent/50",
												)}
											>
												<TeamAvatar color={team.color} size={24} />
												<span className="flex-1 truncate text-left">
													{team.name}
												</span>
												{isSelected && (
													<Check className="size-4 shrink-0 text-foreground" />
												)}
											</button>
										);
									})
								)}
								{onCreateTeam && (
									<>
										<Separator className="my-1.5" />
										<button
											type="button"
											onClick={() => {
												onCreateTeam();
												setOpen(false);
											}}
											className="flex w-full items-center gap-3 rounded-md px-2 py-2.5 text-sm text-foreground transition-colors hover:bg-accent/50"
										>
											<PlusCircle className="size-6 shrink-0 text-chart-1" />
											<span>Create Team</span>
										</button>
									</>
								)}
							</div>
						</ScrollArea>
					</div>

					{/* Projects Panel */}
					<div className="flex w-1/2 flex-col">
						<div className="flex items-center gap-2 border-b border-border px-3">
							<Search className="size-4 shrink-0 text-muted-foreground" />
							<input
								value={projectSearch}
								onChange={(e) => setProjectSearch(e.target.value)}
								placeholder="Find Project..."
								className="h-10 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
							/>
						</div>
						<div className="px-3 pt-3 pb-1.5">
							<span className="text-xs font-medium text-muted-foreground">
								Projects
							</span>
						</div>
						<ScrollArea className="flex-1">
							<div className="px-1.5 pb-1.5">
								{filteredProjects.length === 0 ? (
									<div className="py-4 text-center text-sm text-muted-foreground">
										No projects found.
									</div>
								) : (
									filteredProjects.map((project) => {
										const isSelected = selectedProject?.id === project.id;
										return (
											<button
												key={project.id}
												type="button"
												onClick={() => {
													onProjectChange?.(project);
													setOpen(false);
												}}
												className={cn(
													"flex w-full items-center gap-3 rounded-md px-2 py-2.5 text-sm transition-colors",
													isSelected
														? "bg-accent text-accent-foreground"
														: "text-foreground hover:bg-accent/50",
												)}
											>
												<span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-bold">
													{project.icon}
												</span>
												<span className="flex-1 truncate text-left">
													{project.name}
												</span>
												{isSelected && (
													<Check className="size-4 shrink-0 text-foreground" />
												)}
											</button>
										);
									})
								)}
								{onCreateProject && (
									<>
										<Separator className="my-1.5" />
										<button
											type="button"
											onClick={() => {
												onCreateProject();
												setOpen(false);
											}}
											className="flex w-full items-center gap-3 rounded-md px-2 py-2.5 text-sm text-foreground transition-colors hover:bg-accent/50"
										>
											<PlusCircle className="size-6 shrink-0 text-chart-1" />
											<span>Create Project</span>
										</button>
									</>
								)}
							</div>
						</ScrollArea>
					</div>
				</div>
			</PopoverContent>
		</Popover>
	);
}
