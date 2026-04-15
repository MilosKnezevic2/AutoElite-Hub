import { useRef } from "react";
import {
	useInView,
	type UseInViewOptions,
} from "framer-motion";

export function useScrollReveal(options?: UseInViewOptions) {
	const ref = useRef(null);
	const isInView = useInView(ref, {
		once: true,
		margin: "-80px",
		...options,
	});

	return { ref, isInView };
}
