import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AppSidebar } from "~/components/app-sidebar";
import { SiteHeader } from "~/components/site-header";
import { SidebarInset, SidebarProvider } from "~/components/ui/sidebar";
import { authMiddleware } from "~/middleware/auth";

export const Route = createFileRoute("/_authed")({
	server: {
		middleware: [authMiddleware],
	},
	component: App,
});

export default function App() {
	return (
		<SidebarProvider>
			<AppSidebar />
			<SidebarInset>
				<SiteHeader />
				<div className="p-6">
					<Outlet />
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
