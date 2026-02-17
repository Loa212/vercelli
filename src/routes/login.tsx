import { createFileRoute } from "@tanstack/react-router";
import { LoginForm } from "~/components/login-form";
import { loggedInMiddleware } from "~/middleware/auth";

export const Route = createFileRoute("/login")({
	server: {
		middleware: [loggedInMiddleware],
	},
	component: RouteComponent,
});

function RouteComponent() {
	return <LoginForm />;
}
