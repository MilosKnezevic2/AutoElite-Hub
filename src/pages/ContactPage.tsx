import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { SITE_CONFIG } from "@/lib/constants";
import { Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { ContactFormData } from "@/types";

export function ContactPage() {
	const [submitted, setSubmitted] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<ContactFormData>();

	const onSubmit = (_data: ContactFormData) => {
		setSubmitted(true);
	};

	return (
		<>
			<section className="border-b border-border bg-surface/30 py-12">
				<Container>
					<h1 className="font-heading text-3xl font-bold sm:text-4xl">
						Contact Us
					</h1>
					<p className="mt-2 text-text-muted">
						We'd love to hear from you. Reach out anytime.
					</p>
				</Container>
			</section>

			<Section>
				<div className="grid gap-12 lg:grid-cols-[1fr_400px]">
					<div>
						<h2 className="mb-6 font-heading text-2xl font-semibold">
							Send Us a Message
						</h2>

						{submitted ? (
							<div className="rounded-xl border border-success/30 bg-success/5 p-8 text-center">
								<Check className="mx-auto mb-4 h-12 w-12 text-success" aria-hidden="true" />
								<h3 className="font-heading text-xl font-semibold text-success">
									Message Sent!
								</h3>
								<p className="mt-2 text-text-muted">
									Thank you for reaching out. We'll respond within 24
									hours.
								</p>
							</div>
						) : (
							<form
								onSubmit={handleSubmit(onSubmit)}
								className="space-y-5"
								noValidate
							>
								<div className="grid gap-5 sm:grid-cols-2">
									<Input
										label="Full Name"
										placeholder="Your name"
										required
										autoComplete="name"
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
												message: "Invalid email",
											},
										})}
										error={errors.email?.message}
									/>
								</div>
								<div className="grid gap-5 sm:grid-cols-2">
									<Input
										label="Phone"
										type="tel"
										placeholder="+43 ..."
										inputMode="tel"
										autoComplete="tel"
										{...register("phone")}
									/>
									<Input
										label="Subject"
										placeholder="How can we help?"
										required
										{...register("subject", {
											required: "Subject is required",
										})}
										error={errors.subject?.message}
									/>
								</div>
								<Textarea
									label="Message"
									placeholder="Tell us more about your inquiry..."
									required
									{...register("message", {
										required: "Message is required",
									})}
									error={errors.message?.message}
								/>
								<Button type="submit" size="lg">
									Send Message
								</Button>
							</form>
						)}
					</div>

					<div className="space-y-6">
						<div className="rounded-xl border border-border bg-surface p-6">
							<h3 className="mb-4 font-heading text-lg font-semibold">
								Get in Touch
							</h3>
							<ul className="space-y-4">
								<li>
									<a
										href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
										className="flex items-center gap-3 text-text-muted transition-colors hover:text-white"
									>
										<Phone className="h-5 w-5 text-accent" aria-hidden="true" />
										{SITE_CONFIG.phone}
									</a>
								</li>
								<li>
									<a
										href={`mailto:${SITE_CONFIG.email}`}
										className="flex items-center gap-3 text-text-muted transition-colors hover:text-white"
									>
										<Mail className="h-5 w-5 text-accent" aria-hidden="true" />
										{SITE_CONFIG.email}
									</a>
								</li>
								<li className="flex items-start gap-3 text-text-muted">
									<MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
									{SITE_CONFIG.address}
								</li>
							</ul>
						</div>

						<div className="rounded-xl border border-border bg-surface p-6">
							<h3 className="mb-4 font-heading text-lg font-semibold">
								<Clock className="mr-2 inline-block h-5 w-5 text-accent" aria-hidden="true" />
								Opening Hours
							</h3>
							<ul className="space-y-2 text-sm text-text-muted">
								<li className="flex justify-between">
									<span>Monday – Friday</span>
									<span className="font-medium text-white">
										8:00 – 18:00
									</span>
								</li>
								<li className="flex justify-between">
									<span>Saturday</span>
									<span className="font-medium text-white">
										9:00 – 14:00
									</span>
								</li>
								<li className="flex justify-between">
									<span>Sunday</span>
									<span className="font-medium text-accent">
										Closed
									</span>
								</li>
							</ul>
						</div>

						<div className="overflow-hidden rounded-xl border border-border">
							<div className="flex h-52 items-center justify-center bg-surface text-text-dim">
								<MapPin className="mr-2 h-5 w-5" aria-hidden="true" />
								<span className="text-sm">Map — Perfektastraße 22, 1230 Wien</span>
							</div>
						</div>
					</div>
				</div>
			</Section>
		</>
	);
}
