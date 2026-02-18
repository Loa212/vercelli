import { createFileRoute, Outlet } from "@tanstack/react-router";
import { SiteHeader } from "~/components/site-header";
import { authMiddleware } from "~/middleware/auth";

export const Route = createFileRoute("/$teamId")({
	server: {
		middleware: [authMiddleware],
	},
	component: App,
});

export default function App() {
	return (
		<div>
			<SiteHeader />
			<div className="p-6 ring max-w-7xl mx-auto m-9">
				<Outlet />
			</div>
		</div>
	);
}
