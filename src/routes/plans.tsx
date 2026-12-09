import { createFileRoute, Navigate, useNavigate } from "@tanstack/react-router";
import {
	isPaygPlan,
	PlansSection,
	TransactionHistory,
	UsageCreditsCard,
	useAccountStore,
	useSubscription,
} from "@libertai/auth";

export const Route = createFileRoute("/plans")({
	component: Plans,
});

function Plans() {
	const navigate = useNavigate();
	const isAuthenticated = useAccountStore((state) => state.isAuthenticated);
	const { data: subscription, isPending } = useSubscription();

	// Pending only: a failed query still renders the page (PlansSection hides its cards on its own).
	if (isAuthenticated && isPending) return null;
	if (isPaygPlan(subscription?.tier)) return <Navigate to="/top-up" replace />;

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="flex flex-col space-y-10 max-w-5xl mx-auto">
				<div>
					<h1 className="text-3xl font-bold">Plans</h1>
					<p className="text-muted-foreground mt-1">
						Free includes a generous daily allowance. Upgrade for more usage and larger models.
					</p>
				</div>
				{/* Signed-out visitors can browse plans; any billing action bounces to login, returning here. */}
				<PlansSection onRequireAuth={() => navigate({ to: "/login", search: { redirect: "/plans" } })} />
				{/* Balance + transactions only make sense for a signed-in user; plans stay visible to all. */}
				{isAuthenticated && (
					<>
						<UsageCreditsCard
							balance={subscription?.prepaid_balance ?? 0}
							description="Used once your plan allowance runs out. Top up after you hit a limit."
							onBuyCredits={() => navigate({ to: "/top-up" })}
						/>
						<TransactionHistory />
					</>
				)}
			</div>
		</div>
	);
}
