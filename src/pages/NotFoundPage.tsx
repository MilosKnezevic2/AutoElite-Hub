import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Home, ArrowLeft } from "lucide-react";

export function NotFoundPage() {
	return (
		<Container className="flex min-h-[60vh] flex-col items-center justify-center text-center">
			<p className="font-heading text-8xl font-bold text-accent">404</p>
			<h1 className="mt-4 font-heading text-2xl font-bold sm:text-3xl">
				Page Not Found
			</h1>
			<p className="mt-2 text-text-muted">
				The page you're looking for doesn't exist or has been moved.
			</p>
			<div className="mt-8 flex gap-4">
				<Button href="/">
					<Home className="h-4 w-4" aria-hidden="true" />
					Home
				</Button>
				<Button href="/cars" variant="outline">
					<ArrowLeft className="h-4 w-4" aria-hidden="true" />
					Browse Cars
				</Button>
			</div>
		</Container>
	);
}
