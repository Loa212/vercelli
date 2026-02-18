import { createServerFn } from "@tanstack/react-start";
import { PROJECTS, TEAMS } from "~/lib/data";

export const getProjectsFn = createServerFn({ method: "GET" })
	.handler(async () => {
		// Simulate a delay
		await new Promise((resolve) => setTimeout(resolve, 500));

		return JSON.stringify(PROJECTS)
	});

export const getTeamsFn = createServerFn({ method: "GET" })
	.handler(async () => {
		// Simulate a delay
		await new Promise((resolve) => setTimeout(resolve, 500));

		return JSON.stringify(TEAMS);
	});