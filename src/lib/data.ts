export interface Project {
	id: string;
	name: string;
	teamId: string;
	icon: React.ReactNode;
}

export interface Team {
	id: string;
	name: string;
	color: string;
	projects: Project[];
}

export const projectsA: Project[] = [
	{ id: "p3", name: "dashboard", teamId: "1", icon: "D" },
	{ id: "p4", name: "analytics", teamId: "1", icon: "A" },
	{ id: "p8", name: "portfolio", teamId: "1", icon: "P" },
];

export const projectsB: Project[] = [
	{ id: "p5", name: "trend-api", teamId: "2", icon: "T" },
	{ id: "p6", name: "web-scraper", teamId: "2", icon: "W" },
	{ id: "p9", name: "data-pipeline", teamId: "2", icon: "D" },
	{ id: "p10", name: "insights-ui", teamId: "2", icon: "I" },
];

export const projectsC: Project[] = [
	{ id: "p1", name: "ftm-app", teamId: "3", icon: "F" },
	{ id: "p2", name: "opti", teamId: "3", icon: "O" },
];

export const projectsD: Project[] = [
	{ id: "p7", name: "main-site", teamId: "4", icon: "M" },
	{ id: "p11", name: "docs", teamId: "4", icon: "D" },
	{ id: "p12", name: "design-system", teamId: "4", icon: "S" },
];

export const TEAMS: Team[] = [
	{
		id: "1",
		name: "loa212's projects",
		color: "linear-gradient(135deg, #6ee7b7, #3b82f6, #a78bfa)",
		projects: projectsA,
	},
	{
		id: "2",
		name: "ALLTRENDS",
		color: "linear-gradient(135deg, #f97316, #eab308, #22c55e)",
		projects: projectsB,
	},
	{
		id: "3",
		name: "LoaTeam",
		color: "linear-gradient(135deg, #8b5cf6, #ec4899, #6366f1)",
		projects: projectsC,
	},
	{
		id: "4",
		name: "Main",
		color: "linear-gradient(135deg, #a855f7, #ec4899)",
		projects: projectsD,
	},
];

export const PROJECTS = [
	...projectsA,
	...projectsB,
	...projectsC,
	...projectsD,
];
