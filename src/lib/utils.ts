export function formatPrice(price: number): string {
	return new Intl.NumberFormat("de-AT", {
		style: "currency",
		currency: "EUR",
		minimumFractionDigits: 0,
		maximumFractionDigits: 0,
	}).format(price);
}

export function formatMileage(km: number): string {
	return new Intl.NumberFormat("de-AT").format(km) + " km";
}

export function cn(
	...classes: (string | boolean | undefined | null)[]
): string {
	return classes.filter(Boolean).join(" ");
}

export function slugify(text: string): string {
	return text
		.toLowerCase()
		.replace(/\s+/g, "-")
		.replace(/[^\w-]+/g, "");
}
