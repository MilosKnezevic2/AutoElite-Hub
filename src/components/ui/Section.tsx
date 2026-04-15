import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Container } from "./Container";

type SectionProps = {
	children: ReactNode;
	className?: string;
	id?: string;
	containerClassName?: string;
};

export function Section({
	children,
	className,
	id,
	containerClassName,
}: SectionProps) {
	const { ref, isInView } = useScrollReveal();

	return (
		<section
			id={id}
			className={cn("py-(--spacing-section)", className)}
		>
			<Container className={containerClassName}>
				<motion.div
					ref={ref}
					initial={{ opacity: 0, y: 30 }}
					animate={isInView ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.6, ease: "easeOut" }}
				>
					{children}
				</motion.div>
			</Container>
		</section>
	);
}
