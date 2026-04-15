import { cn } from "@/lib/utils";
import { forwardRef, type InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
	label: string;
	error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
	({ label, error, className, id, ...props }, ref) => {
		const inputId = id || label.toLowerCase().replace(/\s+/g, "-");

		return (
			<div className="space-y-1.5">
				<label
					htmlFor={inputId}
					className="block text-sm font-medium text-text-muted"
				>
					{label}
					{props.required && (
						<span className="ml-1 text-accent" aria-hidden="true">
							*
						</span>
					)}
				</label>
				<input
					ref={ref}
					id={inputId}
					className={cn(
						"w-full rounded-lg border border-border bg-surface px-4 py-3 text-white",
						"placeholder:text-text-dim",
						"transition-colors duration-[var(--transition-fast)]",
						"focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent",
						"disabled:cursor-not-allowed disabled:opacity-50",
						error && "border-error focus:border-error focus:ring-error",
						className,
					)}
					aria-invalid={error ? "true" : undefined}
					aria-describedby={error ? `${inputId}-error` : undefined}
					{...props}
				/>
				{error && (
					<p
						id={`${inputId}-error`}
						className="text-sm text-error"
						role="alert"
					>
						{error}
					</p>
				)}
			</div>
		);
	},
);

Input.displayName = "Input";
