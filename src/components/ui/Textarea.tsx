import { cn } from "@/lib/utils";
import { forwardRef, type TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
	label: string;
	error?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
	({ label, error, className, id, ...props }, ref) => {
		const textareaId = id || label.toLowerCase().replace(/\s+/g, "-");

		return (
			<div className="space-y-1.5">
				<label
					htmlFor={textareaId}
					className="block text-sm font-medium text-text-muted"
				>
					{label}
					{props.required && (
						<span className="ml-1 text-accent" aria-hidden="true">
							*
						</span>
					)}
				</label>
				<textarea
					ref={ref}
					id={textareaId}
					className={cn(
						"w-full rounded-lg border border-border bg-surface px-4 py-3 text-white",
						"placeholder:text-text-dim",
						"transition-colors duration-[var(--transition-fast)]",
						"focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent",
						"disabled:cursor-not-allowed disabled:opacity-50",
						"min-h-[120px] resize-y",
						error && "border-error focus:border-error focus:ring-error",
						className,
					)}
					aria-invalid={error ? "true" : undefined}
					aria-describedby={error ? `${textareaId}-error` : undefined}
					{...props}
				/>
				{error && (
					<p
						id={`${textareaId}-error`}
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

Textarea.displayName = "Textarea";
