import {
	IconCrown,
	IconMail,
	IconUserPlus,
} from "@tabler/icons-react";
import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import { Avatar, AvatarFallback } from "~/components/ui/avatar";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "~/components/ui/card";
import { Separator } from "~/components/ui/separator";

const parentRoute = getRouteApi("/$teamId");

export const Route = createFileRoute("/$teamId/team")({
	component: RouteComponent,
});

const MOCK_MEMBERS = [
	{ name: "Andrea L.", email: "andrea@example.com", role: "Owner" as const, initials: "AL" },
	{ name: "Marco R.", email: "marco@example.com", role: "Admin" as const, initials: "MR" },
	{ name: "Sofia B.", email: "sofia@example.com", role: "Member" as const, initials: "SB" },
	{ name: "Luca T.", email: "luca@example.com", role: "Member" as const, initials: "LT" },
];

function RouteComponent() {
	const { team } = parentRoute.useLoaderData();

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<div className="space-y-1">
					<h1 className="text-2xl font-bold tracking-tight">Team</h1>
					<p className="text-muted-foreground text-sm">
						Manage members of {team.name}
					</p>
				</div>
				<Button size="sm">
					<IconUserPlus className="size-4" />
					Invite
				</Button>
			</div>

			<Card>
				<CardHeader>
					<CardTitle>Members</CardTitle>
					<CardDescription>
						{MOCK_MEMBERS.length} members in this team
					</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="space-y-0">
						{MOCK_MEMBERS.map((member, i) => (
							<div key={member.email}>
								<div className="flex items-center justify-between py-3">
									<div className="flex items-center gap-3">
										<Avatar className="size-9">
											<AvatarFallback className="text-xs">
												{member.initials}
											</AvatarFallback>
										</Avatar>
										<div>
											<div className="flex items-center gap-2">
												<span className="text-sm font-medium">
													{member.name}
												</span>
												{member.role === "Owner" && (
													<IconCrown className="size-3.5 text-amber-500" />
												)}
											</div>
											<div className="flex items-center gap-1 text-muted-foreground text-xs">
												<IconMail className="size-3" />
												{member.email}
											</div>
										</div>
									</div>
									<Badge
										variant={member.role === "Owner" ? "default" : member.role === "Admin" ? "secondary" : "outline"}
									>
										{member.role}
									</Badge>
								</div>
								{i < MOCK_MEMBERS.length - 1 && <Separator />}
							</div>
						))}
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
