export interface Project {
	id: string;
	name: string;
	teamId: string;
	iconName: string;
	todos?: string[];
}

export interface Team {
	id: string;
	name: string;
	color: string;
	projects: Project[];
}

export const projectsA: Project[] = [
	{
		id: "p3",
		name: "dashboard",
		teamId: "1",
		iconName: "D",
		todos: [
			"Add dark mode toggle",
			"Optimize dashboard load time",
			"Update charts library",
		],
	},
	{
		id: "p4",
		name: "analytics",
		teamId: "1",
		iconName: "A",
		todos: ["Fix data aggregation bug"],
	},
	{
		id: "p8",
		name: "portfolio",
		teamId: "1",
		iconName: "P",
		todos: [
			"Update projects showcase",
			"Add case studies",
			"Improve mobile responsiveness",
			"Setup analytics tracking",
		],
	},
];

export const projectsB: Project[] = [
	{
		id: "p5",
		name: "trend-api",
		teamId: "2",
		iconName: "T",
		todos: [
			"Add rate limiting",
			"Implement caching layer",
			"Write API documentation",
		],
	},
	{
		id: "p6",
		name: "web-scraper",
		teamId: "2",
		iconName: "W",
		todos: [
			"Handle dynamic content with Puppeteer",
			"Add retry logic for failed requests",
		],
	},
	{
		id: "p9",
		name: "data-pipeline",
		teamId: "2",
		iconName: "D",
		todos: ["Setup monitoring alerts"],
	},
	{
		id: "p10",
		name: "insights-ui",
		teamId: "2",
		iconName: "I",
		todos: [
			"Refactor chart components",
			"Add export to CSV feature",
			"Implement custom date range filter",
			"Performance optimization for large datasets",
		],
	},
];

export const projectsC: Project[] = [
	{
		id: "p1",
		name: "ftm-app",
		teamId: "3",
		iconName: "F",
		todos: [
			"Integrate payment gateway",
			"Add user authentication",
			"Setup email notifications",
			"Create admin dashboard",
		],
	},
	{
		id: "p2",
		name: "opti",
		teamId: "3",
		iconName: "O",
		todos: ["Fix memory leak in optimization engine"],
	},
];

export const projectsD: Project[] = [
	{
		id: "p7",
		name: "main-site",
		teamId: "4",
		iconName: "M",
		todos: ["SEO optimization", "Setup CI/CD pipeline"],
	},
	{
		id: "p11",
		name: "docs",
		teamId: "4",
		iconName: "D",
		todos: [
			"Write getting started guide",
			"Document API endpoints",
			"Add troubleshooting section",
			"Create video tutorials",
		],
	},
	{
		id: "p12",
		name: "design-system",
		teamId: "4",
		iconName: "S",
		todos: ["Add component library to Storybook"],
	},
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
