import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function Layout() {
	const location = useLocation();

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [location.pathname]);

	return (
		<div className="flex min-h-dvh flex-col">
			<Header />
			<main className="flex-1 pt-20">
				<Outlet />
			</main>
			<Footer />
		</div>
	);
}
