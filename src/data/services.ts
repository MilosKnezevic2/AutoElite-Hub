import type { Service } from "@/types";

export const services: Service[] = [
	{
		id: 1,
		title: "Oil Change & Filter",
		description:
			"Full synthetic oil change with premium filter replacement. Includes multi-point vehicle inspection and fluid level check.",
		icon: "Droplets",
		price: "from €89",
		duration: "30–45 min",
	},
	{
		id: 2,
		title: "Vehicle Diagnostics",
		description:
			"Comprehensive computer diagnostics to identify any issues. We read error codes, check sensors, and provide a detailed report.",
		icon: "ScanLine",
		price: "from €59",
		duration: "45–60 min",
	},
	{
		id: 3,
		title: "Tire Service",
		description:
			"Seasonal tire change, balancing, and alignment check. We store your off-season tires and inspect tread depth and condition.",
		icon: "CircleDot",
		price: "from €49",
		duration: "30–45 min",
	},
	{
		id: 4,
		title: "Brake Service",
		description:
			"Brake pad and disc replacement, brake fluid flush, and full brake system inspection. Safety is our top priority.",
		icon: "ShieldCheck",
		price: "from €149",
		duration: "1–2 hours",
	},
	{
		id: 5,
		title: "Full Inspection",
		description:
			"Complete vehicle inspection covering all major systems. Ideal before purchase or for annual safety checks. Detailed written report included.",
		icon: "ClipboardCheck",
		price: "from €129",
		duration: "1.5–2 hours",
	},
	{
		id: 6,
		title: "AC Service",
		description:
			"Air conditioning system check, refrigerant recharge, and cabin filter replacement. Stay comfortable in any weather.",
		icon: "Snowflake",
		price: "from €79",
		duration: "45–60 min",
	},
];
