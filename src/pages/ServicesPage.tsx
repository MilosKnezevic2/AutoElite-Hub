import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";
import {
	Droplets,
	ScanLine,
	CircleDot,
	ShieldCheck,
	ClipboardCheck,
	Snowflake,
	ArrowRight,
	type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
	Droplets,
	ScanLine,
	CircleDot,
	ShieldCheck,
	ClipboardCheck,
	Snowflake,
};

export function ServicesPage() {
	return (
		<>
			<section className="border-b border-border bg-surface/30 py-12">
				<Container>
					<h1 className="font-heading text-3xl font-bold sm:text-4xl">
						Our Services
					</h1>
					<p className="mt-2 text-text-muted">
						Expert auto care from certified mechanics.
					</p>
				</Container>
			</section>

			<Section>
				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{services.map((service) => {
						const Icon = iconMap[service.icon] || ShieldCheck;
						return (
							<div
								key={service.id}
								className="group rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-[var(--shadow-card)]"
							>
								<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
									<Icon className="h-6 w-6" aria-hidden="true" />
								</div>
								<h2 className="mb-2 font-heading text-xl font-semibold">
									{service.title}
								</h2>
								<p className="mb-4 text-sm text-text-muted leading-relaxed">
									{service.description}
								</p>
								<div className="flex items-center justify-between border-t border-border pt-4">
									<span className="text-lg font-semibold text-accent">
										{service.price}
									</span>
									<span className="text-sm text-text-dim">
										{service.duration}
									</span>
								</div>
							</div>
						);
					})}
				</div>
			</Section>

			<Section className="bg-gradient-to-r from-accent/10 via-surface to-accent/10">
				<div className="text-center">
					<SectionHeader
						tag="Ready to Book?"
						title="Schedule Your Service Today"
						description="Book an appointment online and let our experts take care of your vehicle."
					/>
					<Button href="/book-service" size="lg">
						Book Service
						<ArrowRight className="h-5 w-5" aria-hidden="true" />
					</Button>
				</div>
			</Section>
		</>
	);
}
