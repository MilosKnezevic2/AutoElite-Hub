import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { useFilteredCars } from "@/hooks/useFilteredCars";
import { useFilterStore } from "@/stores/filterStore";
import {
	BRANDS,
	FUEL_TYPES,
	TRANSMISSIONS,
	PRICE_RANGE,
	YEAR_RANGE,
} from "@/lib/constants";
import { formatPrice, formatMileage, cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
	Search,
	SlidersHorizontal,
	X,
	Fuel,
	Gauge,
	Calendar,
	ChevronDown,
	CarFront,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import type { FilterState } from "@/types";

const ITEMS_PER_PAGE = 8;

function FilterSidebar({
	isOpen,
	onClose,
}: { isOpen: boolean; onClose: () => void }) {
	const {
		brands,
		fuelTypes,
		transmissions,
		priceMin,
		priceMax,
		yearMin,
		yearMax,
		toggleBrand,
		toggleFuel,
		toggleTransmission,
		setPriceRange,
		setYearRange,
		resetFilters,
		activeFilterCount,
	} = useFilterStore();

	return (
		<>
			{isOpen && (
				<div
					className="fixed inset-0 z-(--z-overlay) bg-black/50 lg:hidden"
					onClick={onClose}
					aria-hidden="true"
				/>
			)}

			<aside
				className={cn(
					"fixed top-0 left-0 z-(--z-modal) h-full w-80 max-w-[85vw] overflow-y-auto bg-background border-r border-border p-6 transition-transform duration-300 lg:static lg:z-auto lg:block lg:h-auto lg:w-auto lg:translate-x-0 lg:border-r-0 lg:p-0",
					isOpen ? "translate-x-0" : "-translate-x-full",
				)}
			>
				<div className="mb-6 flex items-center justify-between lg:hidden">
					<h2 className="font-heading text-lg font-semibold">Filters</h2>
					<button
						type="button"
						onClick={onClose}
						className="text-text-muted hover:text-white"
						aria-label="Close filters"
					>
						<X className="h-5 w-5" aria-hidden="true" />
					</button>
				</div>

				<div className="space-y-6">
					<div>
						<h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-muted">
							Brand
						</h3>
						<div className="space-y-2">
							{BRANDS.map((brand) => (
								<label
									key={brand}
									className="flex cursor-pointer items-center gap-2.5 text-sm"
								>
									<input
										type="checkbox"
										checked={brands.includes(brand)}
										onChange={() => toggleBrand(brand)}
										className="h-4 w-4 rounded border-border bg-surface text-accent accent-accent"
									/>
									<span className="text-text-muted">{brand}</span>
								</label>
							))}
						</div>
					</div>

					<div>
						<h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-muted">
							Fuel Type
						</h3>
						<div className="space-y-2">
							{FUEL_TYPES.map((fuel) => (
								<label
									key={fuel}
									className="flex cursor-pointer items-center gap-2.5 text-sm"
								>
									<input
										type="checkbox"
										checked={fuelTypes.includes(fuel)}
										onChange={() => toggleFuel(fuel)}
										className="h-4 w-4 rounded border-border bg-surface text-accent accent-accent"
									/>
									<span className="text-text-muted">{fuel}</span>
								</label>
							))}
						</div>
					</div>

					<div>
						<h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-muted">
							Transmission
						</h3>
						<div className="space-y-2">
							{TRANSMISSIONS.map((trans) => (
								<label
									key={trans}
									className="flex cursor-pointer items-center gap-2.5 text-sm"
								>
									<input
										type="checkbox"
										checked={transmissions.includes(trans)}
										onChange={() => toggleTransmission(trans)}
										className="h-4 w-4 rounded border-border bg-surface text-accent accent-accent"
									/>
									<span className="text-text-muted">{trans}</span>
								</label>
							))}
						</div>
					</div>

					<div>
						<h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-muted">
							Price Range
						</h3>
						<div className="flex items-center gap-2">
							<input
								type="number"
								value={priceMin}
								onChange={(e) =>
									setPriceRange(Number(e.target.value), priceMax)
								}
								min={PRICE_RANGE.min}
								max={priceMax}
								className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-white"
								aria-label="Minimum price"
							/>
							<span className="text-text-dim">–</span>
							<input
								type="number"
								value={priceMax}
								onChange={(e) =>
									setPriceRange(priceMin, Number(e.target.value))
								}
								min={priceMin}
								max={PRICE_RANGE.max}
								className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-white"
								aria-label="Maximum price"
							/>
						</div>
					</div>

					<div>
						<h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-muted">
							Year
						</h3>
						<div className="flex items-center gap-2">
							<input
								type="number"
								value={yearMin}
								onChange={(e) =>
									setYearRange(Number(e.target.value), yearMax)
								}
								min={YEAR_RANGE.min}
								max={yearMax}
								className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-white"
								aria-label="Minimum year"
							/>
							<span className="text-text-dim">–</span>
							<input
								type="number"
								value={yearMax}
								onChange={(e) =>
									setYearRange(yearMin, Number(e.target.value))
								}
								min={yearMin}
								max={YEAR_RANGE.max}
								className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-white"
								aria-label="Maximum year"
							/>
						</div>
					</div>

					{activeFilterCount() > 0 && (
						<Button
							variant="ghost"
							size="sm"
							onClick={resetFilters}
							className="w-full"
						>
							Clear All Filters ({activeFilterCount()})
						</Button>
					)}
				</div>
			</aside>
		</>
	);
}

function ActiveFilters() {
	const {
		search,
		brands,
		fuelTypes,
		transmissions,
		priceMin,
		priceMax,
		yearMin,
		yearMax,
		setSearch,
		toggleBrand,
		toggleFuel,
		toggleTransmission,
		setPriceRange,
		setYearRange,
		activeFilterCount,
	} = useFilterStore();

	if (activeFilterCount() === 0) return null;

	const chips: { label: string; onRemove: () => void }[] = [];

	if (search) {
		chips.push({ label: `"${search}"`, onRemove: () => setSearch("") });
	}
	for (const brand of brands) {
		chips.push({ label: brand, onRemove: () => toggleBrand(brand) });
	}
	for (const fuel of fuelTypes) {
		chips.push({ label: fuel, onRemove: () => toggleFuel(fuel) });
	}
	for (const trans of transmissions) {
		chips.push({
			label: trans,
			onRemove: () => toggleTransmission(trans),
		});
	}
	if (priceMin !== PRICE_RANGE.min || priceMax !== PRICE_RANGE.max) {
		chips.push({
			label: `${formatPrice(priceMin)} – ${formatPrice(priceMax)}`,
			onRemove: () => setPriceRange(PRICE_RANGE.min, PRICE_RANGE.max),
		});
	}
	if (yearMin !== YEAR_RANGE.min || yearMax !== YEAR_RANGE.max) {
		chips.push({
			label: `${yearMin} – ${yearMax}`,
			onRemove: () => setYearRange(YEAR_RANGE.min, YEAR_RANGE.max),
		});
	}

	return (
		<div className="flex flex-wrap gap-2">
			{chips.map((chip) => (
				<button
					key={chip.label}
					type="button"
					onClick={chip.onRemove}
					className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent transition-colors hover:bg-accent/20"
				>
					{chip.label}
					<X className="h-3 w-3" aria-hidden="true" />
				</button>
			))}
		</div>
	);
}

export function CarsPage() {
	const filteredCars = useFilteredCars();
	const { search, setSearch, sortBy, setSortBy } = useFilterStore();
	const [filterOpen, setFilterOpen] = useState(false);
	const [page, setPage] = useState(1);

	const totalPages = Math.ceil(filteredCars.length / ITEMS_PER_PAGE);
	const paginatedCars = filteredCars.slice(
		(page - 1) * ITEMS_PER_PAGE,
		page * ITEMS_PER_PAGE,
	);

	return (
		<>
			<section className="border-b border-border bg-surface/30 py-12">
				<Container>
					<h1 className="font-heading text-3xl font-bold sm:text-4xl">
						Our Vehicles
					</h1>
					<p className="mt-2 text-text-muted">
						{filteredCars.length} vehicles available
					</p>
				</Container>
			</section>

			<Container className="py-8">
				<div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-center gap-3">
						<div className="relative flex-1 sm:w-80">
							<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-dim" aria-hidden="true" />
							<input
								type="search"
								placeholder="Search by brand, model..."
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								className="w-full rounded-lg border border-border bg-surface py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-text-dim focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
								aria-label="Search vehicles"
							/>
						</div>
						<button
							type="button"
							onClick={() => setFilterOpen(true)}
							className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-text-muted transition-colors hover:border-accent hover:text-white lg:hidden"
							aria-label="Open filters"
						>
							<SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
							Filters
						</button>
					</div>

					<div className="relative">
						<select
							value={sortBy}
							onChange={(e) =>
								setSortBy(e.target.value as FilterState["sortBy"])
							}
							className="appearance-none rounded-lg border border-border bg-surface py-2.5 pr-10 pl-4 text-sm text-white focus:border-accent focus:outline-none"
							aria-label="Sort vehicles"
						>
							<option value="price-asc">Price: Low to High</option>
							<option value="price-desc">Price: High to Low</option>
							<option value="year-desc">Year: Newest First</option>
							<option value="mileage-asc">Mileage: Lowest First</option>
						</select>
						<ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-dim" aria-hidden="true" />
					</div>
				</div>

				<ActiveFilters />

				<div className="mt-6 flex gap-8">
					<div className="w-64 shrink-0">
						<FilterSidebar
							isOpen={filterOpen}
							onClose={() => setFilterOpen(false)}
						/>
					</div>

					<div className="flex-1">
						{paginatedCars.length === 0 ? (
							<div className="flex flex-col items-center justify-center py-20 text-center">
								<CarFront className="mb-4 h-16 w-16 text-text-dim" aria-hidden="true" />
								<h3 className="font-heading text-xl font-semibold">
									No vehicles found
								</h3>
								<p className="mt-2 text-text-muted">
									Try adjusting your filters or search terms.
								</p>
							</div>
						) : (
							<>
								<div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
									<AnimatePresence mode="popLayout">
										{paginatedCars.map((car) => (
											<motion.div
												key={car.id}
												layout
												initial={{ opacity: 0, scale: 0.95 }}
												animate={{ opacity: 1, scale: 1 }}
												exit={{ opacity: 0, scale: 0.95 }}
												transition={{ duration: 0.3 }}
											>
												<Link
													to={`/cars/${car.id}`}
													className="group block overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:border-accent/30 hover:shadow-[var(--shadow-card)]"
												>
													<div className="relative aspect-[16/10] overflow-hidden">
														<img
															src={car.images[0]}
															alt={`${car.brand} ${car.model}`}
															className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
															loading="lazy"
															decoding="async"
														/>
														<div className="absolute top-3 right-3">
															<Badge variant="accent">
																{car.bodyType}
															</Badge>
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
																{car.year}
															</span>
														</div>
														<div className="mt-3 flex items-center justify-between border-t border-border pt-3">
															<span className="text-xl font-bold text-accent">
																{formatPrice(car.price)}
															</span>
															<span className="text-sm text-text-muted group-hover:text-accent transition-colors">
																Details &rarr;
															</span>
														</div>
													</div>
												</Link>
											</motion.div>
										))}
									</AnimatePresence>
								</div>

								{totalPages > 1 && (
									<div className="mt-8 flex items-center justify-center gap-2">
										{Array.from({ length: totalPages }).map((_, i) => (
											<button
												key={`page-${i + 1}`}
												type="button"
												onClick={() => setPage(i + 1)}
												className={cn(
													"flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium transition-colors",
													page === i + 1
														? "bg-accent text-white"
														: "border border-border text-text-muted hover:border-accent hover:text-white",
												)}
												aria-label={`Page ${i + 1}`}
												aria-current={page === i + 1 ? "page" : undefined}
											>
												{i + 1}
											</button>
										))}
									</div>
								)}
							</>
						)}
					</div>
				</div>
			</Container>
		</>
	);
}
