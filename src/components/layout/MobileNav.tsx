import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router";

type MobileNavProps = {
	isOpen: boolean;
	onClose: () => void;
};

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
	const location = useLocation();

	return (
		<AnimatePresence>
			{isOpen && (
				<>
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="fixed inset-0 z-(--z-overlay) bg-black/60 backdrop-blur-sm lg:hidden"
						onClick={onClose}
						aria-hidden="true"
					/>

					<motion.nav
						id="mobile-nav"
						initial={{ x: "100%" }}
						animate={{ x: 0 }}
						exit={{ x: "100%" }}
						transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
						className="fixed top-0 right-0 z-(--z-modal) h-full w-80 max-w-[85vw] bg-background border-l border-border lg:hidden"
						aria-label="Mobile navigation"
					>
						<div className="flex h-full flex-col px-6 pt-24 pb-8">
							<ul className="space-y-1">
								{NAV_LINKS.map((link) => (
									<li key={link.href}>
										<Link
											to={link.href}
											onClick={onClose}
											className={cn(
												"block rounded-lg px-4 py-3 text-lg font-medium transition-colors",
												location.pathname === link.href
													? "bg-accent/10 text-accent"
													: "text-text-muted hover:bg-surface hover:text-white",
											)}
										>
											{link.label}
										</Link>
									</li>
								))}
							</ul>

							<div className="mt-8">
								<Button href="/book-service" className="w-full">
									Book Service
								</Button>
							</div>
						</div>
					</motion.nav>
				</>
			)}
		</AnimatePresence>
	);
}
