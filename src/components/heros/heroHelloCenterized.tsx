import { cn } from "@/lib/utils";
import { forwardRef, type HTMLAttributes } from "react";

export const HeroHelloCenterized = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({children, className, ...props}, ref) => {
	return (
		<section className={cn("flex flex-col items-center justify-center self-center gap-4", className)} {...props}>
			{children}
		</section>
	)
})

export function HeroHelloCenterizedMainTitle({children, className, ...props}: HTMLAttributes<HTMLHeadingElement>) {
	return (
		<h1 className={cn("text-center text-6xl font-black", className)} {...props}>
			{children}
		</h1>
	)
}

export function HeroHelloCenterizedSecondTitle({children, className, ...props}: HTMLAttributes<HTMLHeadingElement>) {
	return (
		<h2 className={cn("text-center text-3xl font-bold text-ring", className)} {...props}>
			{children}
		</h2>
	)
}

export function HeroHelloCenterizedParagraph({children, className, ...props}: HTMLAttributes<HTMLParagraphElement>) {
	return (
		<p className={cn("text-base", className)} {...props}>
			{children}
		</p>
	)
}