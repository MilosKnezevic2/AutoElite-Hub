import { create } from "zustand";
import type { FilterState } from "@/types";
import { PRICE_RANGE, YEAR_RANGE } from "@/lib/constants";

type FilterActions = {
	setSearch: (search: string) => void;
	toggleBrand: (brand: string) => void;
	toggleFuel: (fuel: string) => void;
	toggleTransmission: (transmission: string) => void;
	setPriceRange: (min: number, max: number) => void;
	setYearRange: (min: number, max: number) => void;
	setSortBy: (sortBy: FilterState["sortBy"]) => void;
	resetFilters: () => void;
	activeFilterCount: () => number;
};

const initialState: FilterState = {
	search: "",
	brands: [],
	fuelTypes: [],
	transmissions: [],
	priceMin: PRICE_RANGE.min,
	priceMax: PRICE_RANGE.max,
	yearMin: YEAR_RANGE.min,
	yearMax: YEAR_RANGE.max,
	sortBy: "price-asc",
};

export const useFilterStore = create<FilterState & FilterActions>(
	(set, get) => ({
		...initialState,

		setSearch: (search) => set({ search }),

		toggleBrand: (brand) =>
			set((state) => ({
				brands: state.brands.includes(brand)
					? state.brands.filter((b) => b !== brand)
					: [...state.brands, brand],
			})),

		toggleFuel: (fuel) =>
			set((state) => ({
				fuelTypes: state.fuelTypes.includes(fuel)
					? state.fuelTypes.filter((f) => f !== fuel)
					: [...state.fuelTypes, fuel],
			})),

		toggleTransmission: (transmission) =>
			set((state) => ({
				transmissions: state.transmissions.includes(transmission)
					? state.transmissions.filter((t) => t !== transmission)
					: [...state.transmissions, transmission],
			})),

		setPriceRange: (min, max) => set({ priceMin: min, priceMax: max }),

		setYearRange: (min, max) => set({ yearMin: min, yearMax: max }),

		setSortBy: (sortBy) => set({ sortBy }),

		resetFilters: () => set(initialState),

		activeFilterCount: () => {
			const state = get();
			let count = 0;
			if (state.search) count++;
			count += state.brands.length;
			count += state.fuelTypes.length;
			count += state.transmissions.length;
			if (
				state.priceMin !== PRICE_RANGE.min ||
				state.priceMax !== PRICE_RANGE.max
			)
				count++;
			if (
				state.yearMin !== YEAR_RANGE.min ||
				state.yearMax !== YEAR_RANGE.max
			)
				count++;
			return count;
		},
	}),
);
