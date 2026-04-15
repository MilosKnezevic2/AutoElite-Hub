import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Menu, X, Car } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { MobileNav } from "./MobileNav";

export function Header() {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMobileOpen, setIsMobileOpen] = useState(false);
	const location = useLocation();

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 20);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		setIsMobileOpen(false);
	}, [location.pathname]);

	return (
		<>
			<header
				className={cn(
					"fixed top-0 left-0 right-0 z-(--z-sticky) transition-all duration-300",
					isScrolled
						? "bg-background/90 backdrop-blur-md border-b border-border shadow-lg"
						: "bg-transparent",
				)}
			>
				<Container>
					<nav
						className="flex h-20 items-center justify-between"
						aria-label="Main navigation"
					>
						<Link
							to="/"
							className="flex items-center gap-2.5 text-xl font-bold font-heading"
						>
							<Car className="h-7 w-7 text-accent" aria-hidden="true" />
							<span>
								Auto<span className="text-accent">Elite</span>
							</span>
						</Link>

						<ul className="hidden items-center gap-8 lg:flex">
							{NAV_LINKS.map((link) => (
								<li key={link.href}>
									<Link
										to={link.href}
										className={cn(
											"text-sm font-medium transition-colors duration-[var(--transition-fast)]",
											location.pathname === link.href
												? "text-accent"
												: "text-text-muted hover:text-white",
										)}
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>

						<div className="hidden lg:block">
							<Button href="/book-service" size="sm">
								Book Service
							</Button>
						</div>

						<button
							type="button"
							className="flex items-center justify-center p-2 text-text-muted hover:text-white lg:hidden"
							onClick={() => setIsMobileOpen(!isMobileOpen)}
							aria-expanded={isMobileOpen}
							aria-controls="mobile-nav"
							aria-label={isMobileOpen ? "Close menu" : "Open menu"}
						>
							{isMobileOpen ? (
								<X className="h-6 w-6" aria-hidden="true" />
							) : (
								<Menu className="h-6 w-6" aria-hidden="true" />
							)}
						</button>
					</nav>
				</Container>
			</header>

			<MobileNav isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
		</>
	);
}
