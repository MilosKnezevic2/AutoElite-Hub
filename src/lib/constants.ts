export const SITE_CONFIG = {
	name: "AutoElite Hub",
	tagline: "Find your next car with confidence.",
	description:
		"Premium used vehicles, expert service, and full support — all in one place.",
	phone: "+43 660 912 4482",
	email: "info@autoelitehub.at",
	address: "Perfektastraße 22, 1230 Wien, Austria",
	hours: {
		weekdays: "Mon–Fri: 8:00 – 18:00",
		saturday: "Sat: 9:00 – 14:00",
		sunday: "Sun: Closed",
	},
	socials: {
		facebook: "https://facebook.com/autoelitehub",
		instagram: "https://instagram.com/autoelitehub",
	},
} as const;

export const NAV_LINKS = [
	{ label: "Home", href: "/" },
	{ label: "Cars", href: "/cars" },
	{ label: "Services", href: "/services" },
	{ label: "About", href: "/about" },
	{ label: "Contact", href: "/contact" },
] as const;

export const STATS = [
	{ value: 1200, label: "Cars Sold", suffix: "+" },
	{ value: 8, label: "Years Experience", suffix: "" },
	{ value: 980, label: "Happy Clients", suffix: "+" },
	{ value: 15, label: "Expert Mechanics", suffix: "" },
] as const;

export const BRANDS = [
	"Audi",
	"BMW",
	"Mercedes-Benz",
	"Volkswagen",
	"Toyota",
	"Skoda",
	"Opel",
	"Ford",
] as const;

export const FUEL_TYPES = [
	"Petrol",
	"Diesel",
	"Hybrid",
	"Electric",
] as const;

export const TRANSMISSIONS = ["Automatic", "Manual"] as const;

export const PRICE_RANGE = { min: 0, max: 60000 } as const;
export const YEAR_RANGE = { min: 2015, max: 2025 } as const;
