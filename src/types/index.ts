export type Car = {
	id: number;
	brand: string;
	model: string;
	year: number;
	price: number;
	mileage: number;
	fuel: "Diesel" | "Petrol" | "Hybrid" | "Electric";
	transmission: "Automatic" | "Manual";
	power: number;
	color: string;
	bodyType: string;
	doors: number;
	description: string;
	features: string[];
	images: string[];
	featured: boolean;
};

export type Service = {
	id: number;
	title: string;
	description: string;
	icon: string;
	price?: string;
	duration: string;
};

export type Testimonial = {
	id: number;
	name: string;
	role: string;
	text: string;
	rating: number;
	avatar: string;
};

export type TeamMember = {
	id: number;
	name: string;
	role: string;
	bio: string;
	image: string;
};

export type FilterState = {
	search: string;
	brands: string[];
	fuelTypes: string[];
	transmissions: string[];
	priceMin: number;
	priceMax: number;
	yearMin: number;
	yearMax: number;
	sortBy: "price-asc" | "price-desc" | "year-desc" | "mileage-asc";
};

export type BookingFormData = {
	vehicleBrand: string;
	vehicleModel: string;
	vehicleYear: string;
	licensePlate: string;
	serviceType: string;
	preferredDate: string;
	preferredTime: string;
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	notes: string;
};

export type ContactFormData = {
	name: string;
	email: string;
	phone: string;
	subject: string;
	message: string;
};

export type InquiryFormData = {
	name: string;
	email: string;
	phone: string;
	message: string;
};
