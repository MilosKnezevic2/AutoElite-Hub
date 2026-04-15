import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type BadgeVariant = "default" | "accent" | "success" | "outline";

type BadgeProps = {
	children: ReactNode;
	variant?: BadgeVariant;
	className?: string;
};

const variantStyles: Record<BadgeVariant, string> = {
	default: "bg-surface text-text-muted",
	accent: "bg-accent/10 text-accent",
	success: "bg-success/10 text-success",
	outline: "border border-border text-text-muted",
};

export function Badge({
	children,
	variant = "default",
	className,
}: BadgeProps) {
	return (
		<span
			className={cn(
				"inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium",
				variantStyles[variant],
				className,
			)}
		>
			{children}
		</span>
	);
}
