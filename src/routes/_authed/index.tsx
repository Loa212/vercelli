import { createFileRoute, redirect } from "@tanstack/react-router";
import { TEAMS } from "~/lib/data";

export const Route = createFileRoute("/_authed/")({
	beforeLoad: () => {
		throw redirect({ to: "/$teamId", params: { teamId: TEAMS[0].id } });
	},
});
