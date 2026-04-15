import { useMemo } from "react";
import { cars } from "@/data/cars";
import { useFilterStore } from "@/stores/filterStore";
import type { Car } from "@/types";

export function useFilteredCars(): Car[] {
	const {
		search,
		brands,
		fuelTypes,
		transmissions,
		priceMin,
		priceMax,
		yearMin,
		yearMax,
		sortBy,
	} = useFilterStore();

	return useMemo(() => {
		let filtered = [...cars];

		if (search) {
			const query = search.toLowerCase();
			filtered = filtered.filter(
				(car) =>
					car.brand.toLowerCase().includes(query) ||
					car.model.toLowerCase().includes(query) ||
					car.bodyType.toLowerCase().includes(query),
			);
		}

		if (brands.length > 0) {
			filtered = filtered.filter((car) => brands.includes(car.brand));
		}

		if (fuelTypes.length > 0) {
			filtered = filtered.filter((car) =>
				fuelTypes.includes(car.fuel),
			);
		}

		if (transmissions.length > 0) {
			filtered = filtered.filter((car) =>
				transmissions.includes(car.transmission),
			);
		}

		filtered = filtered.filter(
			(car) => car.price >= priceMin && car.price <= priceMax,
		);

		filtered = filtered.filter(
			(car) => car.year >= yearMin && car.year <= yearMax,
		);

		switch (sortBy) {
			case "price-asc":
				filtered.sort((a, b) => a.price - b.price);
				break;
			case "price-desc":
				filtered.sort((a, b) => b.price - a.price);
				break;
			case "year-desc":
				filtered.sort((a, b) => b.year - a.year);
				break;
			case "mileage-asc":
				filtered.sort((a, b) => a.mileage - b.mileage);
				break;
		}

		return filtered;
	}, [
		search,
		brands,
		fuelTypes,
		transmissions,
		priceMin,
		priceMax,
		yearMin,
		yearMax,
		sortBy,
	]);
}
