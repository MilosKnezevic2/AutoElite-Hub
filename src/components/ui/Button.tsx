import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonBaseProps = {
	variant?: ButtonVariant;
	size?: ButtonSize;
	children: ReactNode;
	className?: string;
};

type ButtonAsButton = ButtonBaseProps &
	ButtonHTMLAttributes<HTMLButtonElement> & {
		href?: never;
	};

type ButtonAsLink = ButtonBaseProps & {
	href: string;
	type?: never;
	disabled?: never;
	onClick?: never;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
	primary:
		"bg-accent text-white hover:bg-accent-hover shadow-md hover:shadow-lg",
	secondary:
		"bg-surface text-white hover:bg-surface-alt border border-border",
	outline:
		"border-2 border-accent text-accent hover:bg-accent hover:text-white",
	ghost: "text-text-muted hover:text-white hover:bg-surface",
};

const sizeStyles: Record<ButtonSize, string> = {
	sm: "px-4 py-2 text-sm",
	md: "px-6 py-3 text-base",
	lg: "px-8 py-4 text-lg",
};

export function Button({
	variant = "primary",
	size = "md",
	children,
	className,
	...props
}: ButtonProps) {
	const baseStyles = cn(
		"inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-[var(--transition-base)] cursor-pointer",
		"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
		"disabled:opacity-50 disabled:cursor-not-allowed",
		"active:scale-[0.97]",
		variantStyles[variant],
		sizeStyles[size],
		className,
	);

	if ("href" in props && props.href) {
		const { href, ...rest } = props;
		return (
			<Link to={href} className={baseStyles} {...rest}>
				{children}
			</Link>
		);
	}

	const { type = "button", ...buttonProps } = props as ButtonAsButton;
	return (
		<button type={type} className={baseStyles} {...buttonProps}>
			{children}
		</button>
	);
}
