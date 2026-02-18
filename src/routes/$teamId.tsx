import { createFileRoute, Outlet } from "@tanstack/react-router";
import { SiteHeader } from "~/components/site-header";
import { authMiddleware } from "~/middleware/auth";
import { getProjectsFn, getTeamByIdFn, getTeamsFn } from "~/server/data";

export const Route = createFileRoute("/$teamId")({
	server: {
		middleware: [authMiddleware],
	},
	async loader({ params }) {
		const { teamId } = params;
		const projects = await getProjectsFn();
		const teams = await getTeamsFn();
		const team = await getTeamByIdFn({ data: { teamId } });

		return { projects, teams, team };
	},
	component: App,
});

export default function App() {
	// const getArchivedCases = useServerFn(loadArchivedKycCasesFn);
	// const initCases = Route.useLoaderData();

	// const { data: archivedCases = [] } = useQuery({
	// 	queryKey: ["archivedCases"],
	// 	queryFn: () => getArchivedCases(),
	// 	initialData: initCases,
	// });
	return (
		<div>
			<SiteHeader />
			<div className="p-6 ring max-w-7xl mx-auto m-9">
				<Outlet />
			</div>
		</div>
	);
}
