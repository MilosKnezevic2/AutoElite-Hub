import { cn } from "@/lib/utils";

type SectionHeaderProps = {
	tag?: string;
	title: string;
	description?: string;
	centered?: boolean;
	className?: string;
};

export function SectionHeader({
	tag,
	title,
	description,
	centered = true,
	className,
}: SectionHeaderProps) {
	return (
		<div
			className={cn(
				"mb-12",
				centered && "text-center",
				className,
			)}
		>
			{tag && (
				<span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-accent">
					{tag}
				</span>
			)}
			<h2 className="font-heading text-3xl font-bold sm:text-4xl lg:text-5xl">
				{title}
			</h2>
			{description && (
				<p className="mt-4 max-w-2xl text-lg text-text-muted mx-auto">
					{description}
				</p>
			)}
		</div>
	);
}
