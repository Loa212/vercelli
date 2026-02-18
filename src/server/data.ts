import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { PROJECTS as projects, TEAMS as teams } from "~/lib/data";
import { authMiddleware } from "~/middleware/auth";

export const getProjectsFn = createServerFn({ method: "GET" }).handler(
	async () => {
		await new Promise((r) => setTimeout(r, 500));
		return projects;
	},
);

export const getTeamsFn = createServerFn({ method: "GET" }).handler(
	async () => {
		await new Promise((r) => setTimeout(r, 750));
		return teams;
	},
);

const getTeamByIdSchema = z.object({
	teamId: z.string(),
});

export const getTeamByIdFn = createServerFn({ method: "GET" })
	.middleware([authMiddleware])
	.inputValidator(getTeamByIdSchema)
	.handler(async ({ data: { teamId } }) => {
		await new Promise((r) => setTimeout(r, 350));

		const team = teams.find((t) => t.id === teamId);
		if (!team) throw new Error("Team not found");
		return team;
	});

const getProjectByIdSchema = z.object({
	projectId: z.string(),
});

export const getProjectByIdFn = createServerFn({ method: "GET" })
	.inputValidator(getProjectByIdSchema)
	.handler(async ({ data: { projectId } }) => {
		await new Promise((r) => setTimeout(r, 350));

		const project = projects.find((p) => p.id === projectId);
		if (!project) throw new Error("Project not found");
		return project;
	});
