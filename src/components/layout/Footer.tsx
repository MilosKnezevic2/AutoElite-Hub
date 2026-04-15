import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { Car, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router";

export function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="border-t border-border bg-surface/50">
			<Container>
				<div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
					<div className="space-y-4">
						<Link
							to="/"
							className="flex items-center gap-2.5 text-xl font-bold font-heading"
						>
							<Car className="h-7 w-7 text-accent" aria-hidden="true" />
							<span>
								Auto<span className="text-accent">Elite</span>
							</span>
						</Link>
						<p className="text-sm text-text-muted leading-relaxed">
							Premium used vehicles, expert service, and full support
							— all in one place. Your trusted partner in Vienna since
							2018.
						</p>
					</div>

					<div>
						<h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
							Navigation
						</h3>
						<ul className="space-y-3">
							{NAV_LINKS.map((link) => (
								<li key={link.href}>
									<Link
										to={link.href}
										className="text-sm text-text-muted transition-colors hover:text-white"
									>
										{link.label}
									</Link>
								</li>
							))}
							<li>
								<Link
									to="/book-service"
									className="text-sm text-accent transition-colors hover:text-accent-hover"
								>
									Book Service
								</Link>
							</li>
						</ul>
					</div>

					<div>
						<h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
							Contact
						</h3>
						<ul className="space-y-3">
							<li>
								<a
									href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
									className="flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-white"
								>
									<Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
									{SITE_CONFIG.phone}
								</a>
							</li>
							<li>
								<a
									href={`mailto:${SITE_CONFIG.email}`}
									className="flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-white"
								>
									<Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
									{SITE_CONFIG.email}
								</a>
							</li>
							<li>
								<div className="flex items-start gap-2 text-sm text-text-muted">
									<MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
									{SITE_CONFIG.address}
								</div>
							</li>
						</ul>
					</div>

					<div>
						<h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
							Opening Hours
						</h3>
						<ul className="space-y-3 text-sm text-text-muted">
							<li>{SITE_CONFIG.hours.weekdays}</li>
							<li>{SITE_CONFIG.hours.saturday}</li>
							<li>{SITE_CONFIG.hours.sunday}</li>
						</ul>
					</div>
				</div>

				<div className="border-t border-border py-6 text-center text-sm text-text-dim">
					&copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
				</div>
			</Container>
		</footer>
	);
}
