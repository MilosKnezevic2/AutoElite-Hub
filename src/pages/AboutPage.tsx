import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { team } from "@/data/team";
import { STATS } from "@/lib/constants";
import { ArrowRight, Award, Shield, Users, Wrench } from "lucide-react";

export function AboutPage() {
	return (
		<>
			<section className="border-b border-border bg-surface/30 py-12">
				<Container>
					<h1 className="font-heading text-3xl font-bold sm:text-4xl">
						About AutoElite Hub
					</h1>
					<p className="mt-2 max-w-2xl text-text-muted">
						Your trusted automotive partner in Vienna since 2018.
					</p>
				</Container>
			</section>

			<Section>
				<div className="grid gap-12 lg:grid-cols-2 lg:items-center">
					<div>
						<h2 className="font-heading text-2xl font-bold sm:text-3xl">
							Our Story
						</h2>
						<p className="mt-4 text-text-muted leading-relaxed">
							AutoElite Hub was founded in 2018 by Markus Huber with a
							simple mission: make buying a used car as transparent and
							trustworthy as buying new. With over 15 years of
							automotive experience, Markus saw that customers deserved
							better — better quality, better service, and better
							honesty.
						</p>
						<p className="mt-4 text-text-muted leading-relaxed">
							Today, we're proud to be one of Vienna's most trusted used
							car dealerships. We combine a handpicked selection of
							premium vehicles with a full-service workshop, giving our
							customers everything they need under one roof.
						</p>
					</div>
					<div className="grid grid-cols-2 gap-4">
						{[
							{
								icon: Shield,
								title: "Certified",
								text: "Every car passes 150-point inspection",
							},
							{
								icon: Award,
								title: "Warranty",
								text: "12-month warranty on all vehicles",
							},
							{
								icon: Wrench,
								title: "Full Service",
								text: "In-house certified mechanics",
							},
							{
								icon: Users,
								title: "Trust",
								text: "1,200+ satisfied customers",
							},
						].map((item) => (
							<div
								key={item.title}
								className="rounded-xl border border-border bg-surface p-5"
							>
								<item.icon className="mb-3 h-8 w-8 text-accent" aria-hidden="true" />
								<h3 className="font-semibold">{item.title}</h3>
								<p className="mt-1 text-sm text-text-muted">
									{item.text}
								</p>
							</div>
						))}
					</div>
				</div>
			</Section>

			<Section className="bg-surface/30">
				<SectionHeader
					tag="Our Team"
					title="Meet the Experts"
					description="Dedicated professionals passionate about cars and customer service."
				/>
				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
					{team.map((member) => (
						<div
							key={member.id}
							className="rounded-xl border border-border bg-background p-6 text-center"
						>
							<div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-accent/10 text-2xl font-bold text-accent">
								{member.image}
							</div>
							<h3 className="font-heading text-lg font-semibold">
								{member.name}
							</h3>
							<p className="text-sm text-accent">{member.role}</p>
							<p className="mt-3 text-sm text-text-muted leading-relaxed">
								{member.bio}
							</p>
						</div>
					))}
				</div>
			</Section>

			<Section>
				<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
					{STATS.map((stat) => (
						<div key={stat.label} className="text-center">
							<p className="font-heading text-4xl font-bold text-accent">
								{stat.value.toLocaleString("de-AT")}
								{stat.suffix}
							</p>
							<p className="mt-2 text-sm text-text-muted">
								{stat.label}
							</p>
						</div>
					))}
				</div>
			</Section>

			<Section className="bg-gradient-to-r from-accent/10 via-surface to-accent/10">
				<div className="text-center">
					<h2 className="font-heading text-3xl font-bold">
						Have Questions?
					</h2>
					<p className="mt-4 text-text-muted">
						We'd love to hear from you. Visit us or get in touch.
					</p>
					<Button href="/contact" size="lg" className="mt-8">
						Contact Us
						<ArrowRight className="h-5 w-5" aria-hidden="true" />
					</Button>
				</div>
			</Section>
		</>
	);
}
