import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { cars } from "@/data/cars";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { STATS, SITE_CONFIG } from "@/lib/constants";
import { formatPrice, formatMileage } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
	ArrowRight,
	Shield,
	Award,
	Wrench,
	Clock,
	Star,
	ChevronLeft,
	ChevronRight,
	Fuel,
	Gauge,
	Calendar,
} from "lucide-react";
import { Link } from "react-router";

function Hero() {
	return (
		<section className="relative flex min-h-[90vh] items-center overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-background/60 to-background" />
			<div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80')] bg-cover bg-center opacity-30" />

			<Container className="relative z-10">
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, ease: "easeOut" }}
					className="max-w-3xl"
				>
					<Badge variant="accent" className="mb-6">
						Trusted Since 2018
					</Badge>
					<h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl xl:text-7xl">
						Find your next car{" "}
						<span className="text-accent">with confidence.</span>
					</h1>
					<p className="mt-6 max-w-xl text-lg text-text-muted sm:text-xl">
						{SITE_CONFIG.description}
					</p>
					<div className="mt-10 flex flex-wrap gap-4">
						<Button href="/cars" size="lg">
							Browse Cars
							<ArrowRight className="h-5 w-5" aria-hidden="true" />
						</Button>
						<Button href="/book-service" variant="outline" size="lg">
							Book Service
						</Button>
					</div>
				</motion.div>
			</Container>
		</section>
	);
}

function FeaturedCars() {
	const featuredCars = cars.filter((car) => car.featured).slice(0, 4);

	return (
		<Section>
			<SectionHeader
				tag="Featured Vehicles"
				title="Handpicked for You"
				description="Explore our selection of premium used vehicles, each thoroughly inspected and certified."
			/>
			<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
				{featuredCars.map((car) => (
					<Link
						key={car.id}
						to={`/cars/${car.id}`}
						className="group overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:border-accent/30 hover:shadow-[var(--shadow-card)]"
					>
						<div className="relative aspect-[16/10] overflow-hidden">
							<img
								src={car.images[0]}
								alt={`${car.brand} ${car.model}`}
								className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
								loading="lazy"
								decoding="async"
							/>
							<div className="absolute bottom-3 left-3">
								<Badge variant="accent">{car.year}</Badge>
							</div>
						</div>
						<div className="p-4">
							<h3 className="font-heading text-lg font-semibold">
								{car.brand} {car.model}
							</h3>
							<div className="mt-2 flex flex-wrap gap-3 text-xs text-text-muted">
								<span className="flex items-center gap-1">
									<Fuel className="h-3.5 w-3.5" aria-hidden="true" />
									{car.fuel}
								</span>
								<span className="flex items-center gap-1">
									<Gauge className="h-3.5 w-3.5" aria-hidden="true" />
									{formatMileage(car.mileage)}
								</span>
								<span className="flex items-center gap-1">
									<Calendar className="h-3.5 w-3.5" aria-hidden="true" />
									{car.transmission}
								</span>
							</div>
							<div className="mt-3 flex items-center justify-between border-t border-border pt-3">
								<span className="text-xl font-bold text-accent">
									{formatPrice(car.price)}
								</span>
								<span className="text-sm text-text-muted group-hover:text-accent transition-colors">
									View Details &rarr;
								</span>
							</div>
						</div>
					</Link>
				))}
			</div>
			<div className="mt-10 text-center">
				<Button href="/cars" variant="outline">
					View All Cars
					<ArrowRight className="h-4 w-4" aria-hidden="true" />
				</Button>
			</div>
		</Section>
	);
}

function WhyChooseUs() {
	const reasons = [
		{
			icon: Shield,
			title: "Certified Quality",
			text: "Every vehicle undergoes a 150-point inspection before it reaches our showroom.",
		},
		{
			icon: Award,
			title: "12-Month Warranty",
			text: "Drive with confidence knowing your purchase is backed by our comprehensive warranty.",
		},
		{
			icon: Wrench,
			title: "Expert Service",
			text: "Our certified mechanics keep your vehicle running perfectly, long after purchase.",
		},
		{
			icon: Clock,
			title: "Fast & Transparent",
			text: "No hidden costs, no pressure. Clear pricing and honest advice from start to finish.",
		},
	];

	return (
		<Section className="bg-surface/30">
			<SectionHeader
				tag="Why Choose Us"
				title="The AutoElite Advantage"
				description="We go above and beyond to earn your trust and deliver an exceptional experience."
			/>
			<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
				{reasons.map((reason) => (
					<div
						key={reason.title}
						className="group rounded-xl border border-border bg-background p-6 transition-all duration-300 hover:border-accent/30"
					>
						<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
							<reason.icon className="h-6 w-6" aria-hidden="true" />
						</div>
						<h3 className="mb-2 font-heading text-lg font-semibold">
							{reason.title}
						</h3>
						<p className="text-sm leading-relaxed text-text-muted">
							{reason.text}
						</p>
					</div>
				))}
			</div>
		</Section>
	);
}

function ServicesPreview() {
	const previewServices = services.slice(0, 4);

	return (
		<Section>
			<SectionHeader
				tag="Our Services"
				title="Complete Auto Care"
				description="From routine maintenance to complex repairs, our expert team has you covered."
			/>
			<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
				{previewServices.map((service) => (
					<div
						key={service.id}
						className="rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:border-accent/30"
					>
						<h3 className="mb-2 font-heading text-lg font-semibold">
							{service.title}
						</h3>
						<p className="mb-4 text-sm text-text-muted leading-relaxed">
							{service.description}
						</p>
						<div className="flex items-center justify-between text-sm">
							<span className="font-semibold text-accent">
								{service.price}
							</span>
							<span className="text-text-dim">{service.duration}</span>
						</div>
					</div>
				))}
			</div>
			<div className="mt-10 text-center">
				<Button href="/services" variant="outline">
					All Services
					<ArrowRight className="h-4 w-4" aria-hidden="true" />
				</Button>
			</div>
		</Section>
	);
}

function Testimonials() {
	const [current, setCurrent] = useState(0);
	const visibleCount = 3;
	const maxIndex = testimonials.length - visibleCount;

	const prev = () => setCurrent((c) => Math.max(0, c - 1));
	const next = () => setCurrent((c) => Math.min(maxIndex, c + 1));

	return (
		<Section className="bg-surface/30">
			<SectionHeader
				tag="Testimonials"
				title="What Our Clients Say"
				description="Don't just take our word for it — hear from our satisfied customers."
			/>
			<div className="relative">
				<div className="overflow-hidden">
					<div
						className="flex gap-6 transition-transform duration-500 ease-out"
						style={{
							transform: `translateX(-${current * (100 / visibleCount)}%)`,
						}}
					>
						{testimonials.map((t) => (
							<div
								key={t.id}
								className="w-full shrink-0 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] rounded-xl border border-border bg-background p-6"
							>
								<div className="mb-4 flex gap-1">
									{Array.from({ length: 5 }).map((_, i) => (
										<Star
											key={`star-${t.id}-${i}`}
											className={`h-4 w-4 ${i < t.rating ? "fill-warning text-warning" : "text-border"}`}
											aria-hidden="true"
										/>
									))}
								</div>
								<p className="mb-4 text-sm text-text-muted leading-relaxed">
									&ldquo;{t.text}&rdquo;
								</p>
								<div className="flex items-center gap-3">
									<div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
										{t.avatar}
									</div>
									<div>
										<p className="text-sm font-semibold">{t.name}</p>
										<p className="text-xs text-text-dim">{t.role}</p>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
				<div className="mt-8 flex items-center justify-center gap-4">
					<button
						type="button"
						onClick={prev}
						disabled={current === 0}
						className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-muted transition-colors hover:border-accent hover:text-accent disabled:opacity-30 disabled:cursor-not-allowed"
						aria-label="Previous testimonials"
					>
						<ChevronLeft className="h-5 w-5" aria-hidden="true" />
					</button>
					<button
						type="button"
						onClick={next}
						disabled={current >= maxIndex}
						className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-muted transition-colors hover:border-accent hover:text-accent disabled:opacity-30 disabled:cursor-not-allowed"
						aria-label="Next testimonials"
					>
						<ChevronRight className="h-5 w-5" aria-hidden="true" />
					</button>
				</div>
			</div>
		</Section>
	);
}

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true });
	const [count, setCount] = useState(0);

	useEffect(() => {
		if (!isInView) return;
		const duration = 2000;
		const steps = 60;
		const increment = value / steps;
		let current = 0;
		const interval = setInterval(() => {
			current += increment;
			if (current >= value) {
				setCount(value);
				clearInterval(interval);
			} else {
				setCount(Math.floor(current));
			}
		}, duration / steps);
		return () => clearInterval(interval);
	}, [isInView, value]);

	return (
		<span ref={ref}>
			{count.toLocaleString("de-AT")}
			{suffix}
		</span>
	);
}

function Stats() {
	return (
		<Section>
			<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
				{STATS.map((stat) => (
					<div key={stat.label} className="text-center">
						<p className="font-heading text-4xl font-bold text-accent lg:text-5xl">
							<AnimatedCounter
								value={stat.value}
								suffix={stat.suffix}
							/>
						</p>
						<p className="mt-2 text-sm text-text-muted">{stat.label}</p>
					</div>
				))}
			</div>
		</Section>
	);
}

function CTABanner() {
	return (
		<Section className="bg-gradient-to-r from-accent/10 via-surface to-accent/10">
			<div className="text-center">
				<h2 className="font-heading text-3xl font-bold sm:text-4xl">
					Ready to Find Your Next Car?
				</h2>
				<p className="mt-4 text-lg text-text-muted">
					Browse our collection or schedule a visit to our showroom in
					Vienna.
				</p>
				<div className="mt-8 flex flex-wrap justify-center gap-4">
					<Button href="/cars" size="lg">
						Browse Cars
						<ArrowRight className="h-5 w-5" aria-hidden="true" />
					</Button>
					<Button href="/contact" variant="secondary" size="lg">
						Contact Us
					</Button>
				</div>
			</div>
		</Section>
	);
}

export function HomePage() {
	return (
		<>
			<Hero />
			<FeaturedCars />
			<WhyChooseUs />
			<ServicesPreview />
			<Stats />
			<Testimonials />
			<CTABanner />
		</>
	);
}
