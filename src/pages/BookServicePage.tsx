import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { BookingFormData } from "@/types";

const STEPS = [
	"Vehicle Info",
	"Service Type",
	"Date & Time",
	"Your Details",
	"Confirm",
];

export function BookServicePage() {
	const [step, setStep] = useState(0);
	const [submitted, setSubmitted] = useState(false);

	const {
		register,
		handleSubmit,
		watch,
		trigger,
		formState: { errors },
	} = useForm<BookingFormData>();

	const formValues = watch();

	const nextStep = async () => {
		const fieldsToValidate = getStepFields(step);
		const valid = await trigger(fieldsToValidate);
		if (valid) setStep((s) => Math.min(STEPS.length - 1, s + 1));
	};

	const prevStep = () => setStep((s) => Math.max(0, s - 1));

	const onSubmit = (_data: BookingFormData) => {
		setSubmitted(true);
	};

	if (submitted) {
		return (
			<Container className="py-20">
				<motion.div
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					className="mx-auto max-w-lg text-center"
				>
					<div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
						<Check className="h-10 w-10 text-success" aria-hidden="true" />
					</div>
					<h1 className="font-heading text-3xl font-bold">
						Booking Confirmed!
					</h1>
					<p className="mt-4 text-text-muted">
						We've received your service booking. You'll receive a
						confirmation email shortly with all the details.
					</p>
					<Button href="/" className="mt-8">
						Back to Home
					</Button>
				</motion.div>
			</Container>
		);
	}

	return (
		<>
			<section className="border-b border-border bg-surface/30 py-12">
				<Container>
					<h1 className="font-heading text-3xl font-bold sm:text-4xl">
						Book a Service
					</h1>
					<p className="mt-2 text-text-muted">
						Schedule your appointment in just a few steps.
					</p>
				</Container>
			</section>

			<Container className="py-8">
				<div className="mx-auto max-w-2xl">
					<div className="mb-8 flex items-center justify-between">
						{STEPS.map((label, i) => (
							<div key={label} className="flex items-center">
								<div
									className={cn(
										"flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors",
										i < step
											? "bg-success text-white"
											: i === step
												? "bg-accent text-white"
												: "bg-surface text-text-dim border border-border",
									)}
								>
									{i < step ? (
										<Check className="h-4 w-4" aria-hidden="true" />
									) : (
										i + 1
									)}
								</div>
								{i < STEPS.length - 1 && (
									<div
										className={cn(
											"mx-2 hidden h-px w-8 sm:block lg:w-16",
											i < step ? "bg-success" : "bg-border",
										)}
									/>
								)}
							</div>
						))}
					</div>

					<p className="mb-6 text-center text-sm font-medium text-text-muted">
						Step {step + 1} of {STEPS.length}: {STEPS[step]}
					</p>

					<form onSubmit={handleSubmit(onSubmit)} noValidate>
						<AnimatePresence mode="wait">
							<motion.div
								key={step}
								initial={{ opacity: 0, x: 20 }}
								animate={{ opacity: 1, x: 0 }}
								exit={{ opacity: 0, x: -20 }}
								transition={{ duration: 0.2 }}
								className="rounded-xl border border-border bg-surface p-6"
							>
								{step === 0 && (
									<div className="space-y-4">
										<Input
											label="Vehicle Brand"
											placeholder="e.g. BMW, Audi, Mercedes..."
											required
											{...register("vehicleBrand", {
												required: "Brand is required",
											})}
											error={errors.vehicleBrand?.message}
										/>
										<Input
											label="Model"
											placeholder="e.g. 320d, A4, C-Class..."
											required
											{...register("vehicleModel", {
												required: "Model is required",
											})}
											error={errors.vehicleModel?.message}
										/>
										<Input
											label="Year"
											type="number"
											placeholder="e.g. 2021"
											inputMode="numeric"
											{...register("vehicleYear")}
										/>
										<Input
											label="License Plate"
											placeholder="e.g. W 12345 X"
											{...register("licensePlate")}
										/>
									</div>
								)}

								{step === 1 && (
									<div className="space-y-3">
										{services.map((service) => (
											<label
												key={service.id}
												className={cn(
													"flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition-colors",
													formValues.serviceType === service.title
														? "border-accent bg-accent/5"
														: "border-border hover:border-accent/30",
												)}
											>
												<input
													type="radio"
													value={service.title}
													{...register("serviceType", {
														required: "Please select a service",
													})}
													className="h-4 w-4 accent-accent"
												/>
												<div className="flex-1">
													<p className="font-semibold">
														{service.title}
													</p>
													<p className="text-sm text-text-muted">
														{service.price} &middot; {service.duration}
													</p>
												</div>
											</label>
										))}
										{errors.serviceType && (
											<p className="text-sm text-error" role="alert">
												{errors.serviceType.message}
											</p>
										)}
									</div>
								)}

								{step === 2 && (
									<div className="space-y-4">
										<Input
											label="Preferred Date"
											type="date"
											required
											{...register("preferredDate", {
												required: "Date is required",
											})}
											error={errors.preferredDate?.message}
										/>
										<Input
											label="Preferred Time"
											type="time"
											required
											{...register("preferredTime", {
												required: "Time is required",
											})}
											error={errors.preferredTime?.message}
										/>
									</div>
								)}

								{step === 3 && (
									<div className="space-y-4">
										<div className="grid gap-4 sm:grid-cols-2">
											<Input
												label="First Name"
												placeholder="Your first name"
												required
												autoComplete="given-name"
												{...register("firstName", {
													required: "First name is required",
												})}
												error={errors.firstName?.message}
											/>
											<Input
												label="Last Name"
												placeholder="Your last name"
												required
												autoComplete="family-name"
												{...register("lastName", {
													required: "Last name is required",
												})}
												error={errors.lastName?.message}
											/>
										</div>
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
										<Input
											label="Phone"
											type="tel"
											placeholder="+43 ..."
											required
											inputMode="tel"
											autoComplete="tel"
											{...register("phone", {
												required: "Phone is required",
											})}
											error={errors.phone?.message}
										/>
										<Textarea
											label="Additional Notes"
											placeholder="Any specific issues or requests..."
											{...register("notes")}
										/>
									</div>
								)}

								{step === 4 && (
									<div className="space-y-4">
										<h3 className="font-heading text-lg font-semibold">
											Booking Summary
										</h3>
										<div className="space-y-3 text-sm">
											<div className="flex justify-between border-b border-border pb-2">
												<span className="text-text-muted">Vehicle</span>
												<span className="font-medium">
													{formValues.vehicleBrand}{" "}
													{formValues.vehicleModel}{" "}
													{formValues.vehicleYear}
												</span>
											</div>
											<div className="flex justify-between border-b border-border pb-2">
												<span className="text-text-muted">Service</span>
												<span className="font-medium">
													{formValues.serviceType}
												</span>
											</div>
											<div className="flex justify-between border-b border-border pb-2">
												<span className="text-text-muted">Date</span>
												<span className="font-medium">
													{formValues.preferredDate} at{" "}
													{formValues.preferredTime}
												</span>
											</div>
											<div className="flex justify-between border-b border-border pb-2">
												<span className="text-text-muted">Name</span>
												<span className="font-medium">
													{formValues.firstName} {formValues.lastName}
												</span>
											</div>
											<div className="flex justify-between border-b border-border pb-2">
												<span className="text-text-muted">Contact</span>
												<span className="font-medium">
													{formValues.email}
												</span>
											</div>
											{formValues.notes && (
												<div className="flex justify-between">
													<span className="text-text-muted">Notes</span>
													<span className="max-w-[60%] text-right font-medium">
														{formValues.notes}
													</span>
												</div>
											)}
										</div>
									</div>
								)}
							</motion.div>
						</AnimatePresence>

						<div className="mt-6 flex items-center justify-between">
							<Button
								variant="ghost"
								onClick={prevStep}
								disabled={step === 0}
							>
								<ChevronLeft className="h-4 w-4" aria-hidden="true" />
								Back
							</Button>

							{step < STEPS.length - 1 ? (
								<Button onClick={nextStep}>
									Next
									<ChevronRight className="h-4 w-4" aria-hidden="true" />
								</Button>
							) : (
								<Button type="submit">
									Confirm Booking
									<Check className="h-4 w-4" aria-hidden="true" />
								</Button>
							)}
						</div>
					</form>
				</div>
			</Container>
		</>
	);
}

function getStepFields(
	step: number,
): (keyof BookingFormData)[] {
	switch (step) {
		case 0:
			return ["vehicleBrand", "vehicleModel"];
		case 1:
			return ["serviceType"];
		case 2:
			return ["preferredDate", "preferredTime"];
		case 3:
			return ["firstName", "lastName", "email", "phone"];
		default:
			return [];
	}
}
