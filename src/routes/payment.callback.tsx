import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { isPaygPlan, PaymentCallback, useSubscription } from "@libertai/auth";

export const Route = createFileRoute("/payment/callback")({
	component: PaymentCallbackPage,
});

function PaymentCallbackPage() {
	const navigate = useNavigate();
	const { data: subscription } = useSubscription();
	return (
		<div className="container mx-auto px-4 py-8">
			<PaymentCallback
				backTo={isPaygPlan(subscription?.tier) ? "/usage" : "/plans"}
				navigate={(to) => void navigate({ to })}
			/>
		</div>
	);
}
