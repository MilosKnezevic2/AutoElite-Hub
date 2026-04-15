import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { cars } from "@/data/cars";
import { formatPrice, formatMileage, cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
	ArrowLeft,
	Fuel,
	Gauge,
	Calendar,
	Cog,
	Palette,
	DoorOpen,
	Zap,
	Check,
	Phone,
} from "lucide-react";
import { useState } from "react";
import { useParams, Link, Navigate } from "react-router";
import { useForm } from "react-hook-form";
import type { InquiryFormData } from "@/types";

export function CarDetailPage() {
	const { id } = useParams();
	const car = cars.find((c) => c.id === Number(id));
	const [activeImage, setActiveImage] = useState(0);
	const [submitted, setSubmitted] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<InquiryFormData>();

	if (!car) {
		return <Navigate to="/cars" replace />;
	}

	const relatedCars = cars
		.filter((c) => c.id !== car.id && c.brand === car.brand)
		.slice(0, 3);

	const specs = [
		{ icon: Calendar, label: "Year", value: String(car.year) },
		{ icon: Fuel, label: "Fuel", value: car.fuel },
		{
			icon: Gauge,
			label: "Mileage",
			value: formatMileage(car.mileage),
		},
		{ icon: Cog, label: "Transmission", value: car.transmission },
		{ icon: Zap, label: "Power", value: `${car.power} HP` },
		{ icon: Palette, label: "Color", value: car.color },
		{ icon: DoorOpen, label: "Doors", value: String(car.doors) },
	];

	const onSubmit = (_data: InquiryFormData) => {
		setSubmitted(true);
	};

	return (
		<>
			<section className="border-b border-border bg-surface/30 py-6">
				<Container>
					<Link
						to="/cars"
						className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-white"
					>
						<ArrowLeft className="h-4 w-4" aria-hidden="true" />
						Back to All Cars
					</Link>
				</Container>
			</section>

			<Container className="py-8">
				<div className="grid gap-10 lg:grid-cols-[1fr_400px]">
					<div>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							className="overflow-hidden rounded-xl border border-border"
						>
							<img
								src={car.images[activeImage]}
								alt={`${car.brand} ${car.model}`}
								className="aspect-[16/10] w-full object-cover"
							/>
						</motion.div>

						{car.images.length > 1 && (
							<div className="mt-4 flex gap-3">
								{car.images.map((img, i) => (
									<button
										key={img}
										type="button"
										onClick={() => setActiveImage(i)}
										className={cn(
											"h-20 w-28 overflow-hidden rounded-lg border-2 transition-all",
											activeImage === i
												? "border-accent"
												: "border-border opacity-60 hover:opacity-100",
										)}
										aria-label={`View image ${i + 1}`}
									>
										<img
											src={img}
											alt=""
											className="h-full w-full object-cover"
										/>
									</button>
								))}
							</div>
						)}

						<div className="mt-8">
							<h1 className="font-heading text-3xl font-bold sm:text-4xl">
								{car.brand} {car.model}
							</h1>
							<div className="mt-3 flex flex-wrap gap-2">
								<Badge variant="accent">{car.year}</Badge>
								<Badge variant="outline">{car.fuel}</Badge>
								<Badge variant="outline">{car.transmission}</Badge>
								<Badge variant="outline">{car.bodyType}</Badge>
							</div>

							<p className="mt-6 text-text-muted leading-relaxed">
								{car.description}
							</p>

							<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
								{specs.map((spec) => (
									<div
										key={spec.label}
										className="flex items-center gap-3 rounded-lg border border-border bg-surface p-4"
									>
										<spec.icon className="h-5 w-5 text-accent" aria-hidden="true" />
										<div>
											<p className="text-xs text-text-dim">
												{spec.label}
											</p>
											<p className="text-sm font-semibold">
												{spec.value}
											</p>
										</div>
									</div>
								))}
							</div>

							{car.features.length > 0 && (
								<div className="mt-8">
									<h2 className="mb-4 font-heading text-xl font-semibold">
										Features & Equipment
									</h2>
									<div className="grid gap-2 sm:grid-cols-2">
										{car.features.map((feature) => (
											<div
												key={feature}
												className="flex items-center gap-2 text-sm text-text-muted"
											>
												<Check className="h-4 w-4 text-success" aria-hidden="true" />
												{feature}
											</div>
										))}
									</div>
								</div>
							)}
						</div>
					</div>

					<div className="space-y-6">
						<div className="sticky top-24 space-y-6">
							<div className="rounded-xl border border-border bg-surface p-6">
								<p className="text-sm text-text-muted">Price</p>
								<p className="font-heading text-4xl font-bold text-accent">
									{formatPrice(car.price)}
								</p>
								<p className="mt-1 text-xs text-text-dim">
									incl. all taxes &amp; fees
								</p>

								<div className="mt-6 space-y-3">
									<Button href="/contact" className="w-full">
										<Phone className="h-4 w-4" aria-hidden="true" />
										Call Us
									</Button>
								</div>
							</div>

							<div className="rounded-xl border border-border bg-surface p-6">
								<h2 className="mb-4 font-heading text-lg font-semibold">
									Interested in this car?
								</h2>

								{submitted ? (
									<div className="rounded-lg bg-success/10 p-4 text-center">
										<Check className="mx-auto mb-2 h-8 w-8 text-success" aria-hidden="true" />
										<p className="font-semibold text-success">
											Inquiry Sent!
										</p>
										<p className="mt-1 text-sm text-text-muted">
											We'll get back to you within 24 hours.
										</p>
									</div>
								) : (
									<form
										onSubmit={handleSubmit(onSubmit)}
										className="space-y-4"
										noValidate
									>
										<Input
											label="Full Name"
											placeholder="Your name"
											required
											{...register("name", {
												required: "Name is required",
											})}
											error={errors.name?.message}
										/>
										<Input
											label="Email"
											type="email"
											placeholder="your@email.com"
											required
											inputMode="email"
											autoComplete="email"
											{...register("email", {
												required: "Email is required",
												pattern: {
													value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
													message: "Invalid email address",
												},
											})}
											error={errors.email?.message}
										/>
										<Input
											label="Phone"
											type="tel"
											placeholder="+43 ..."
											inputMode="tel"
											autoComplete="tel"
											{...register("phone")}
											error={errors.phone?.message}
										/>
										<Textarea
											label="Message"
											placeholder={`I'm interested in the ${car.brand} ${car.model}...`}
											{...register("message")}
										/>
										<Button type="submit" className="w-full">
											Send Inquiry
										</Button>
									</form>
								)}
							</div>
						</div>
					</div>
				</div>

				{relatedCars.length > 0 && (
					<div className="mt-16 border-t border-border pt-12">
						<h2 className="mb-8 font-heading text-2xl font-bold">
							More from {car.brand}
						</h2>
						<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
							{relatedCars.map((rc) => (
								<Link
									key={rc.id}
									to={`/cars/${rc.id}`}
									className="group overflow-hidden rounded-xl border border-border bg-surface transition-all hover:border-accent/30"
								>
									<div className="aspect-[16/10] overflow-hidden">
										<img
											src={rc.images[0]}
											alt={`${rc.brand} ${rc.model}`}
											className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
											loading="lazy"
											decoding="async"
										/>
									</div>
									<div className="p-4">
										<h3 className="font-heading font-semibold">
											{rc.brand} {rc.model}
										</h3>
										<p className="mt-1 text-lg font-bold text-accent">
											{formatPrice(rc.price)}
										</p>
									</div>
								</Link>
							))}
						</div>
					</div>
				)}
			</Container>
		</>
	);
}
