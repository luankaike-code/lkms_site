import { cn } from "@/lib/utils";
import { forwardRef, type HTMLAttributes } from "react";

export const HeroWithAside = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({children, className, ...props}, ref) => {
	return (
		<section ref={ref} className={cn("flex flex-col gap-8 w-full", className)} {...props}>
			{children}
		</section>
	)
})

export const HeroWithAsideHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({children, className, ...props}, ref) => {
	return (
		<section ref={ref} className={cn("flex flex-col w-full", className)} {...props}>
			{children}
		</section>
	)
})

export const HeroWithAsideContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({children, className, ...props}, ref) => {
	return (
		<section ref={ref} className={cn("flex flex-col md:flex-row gap-8 w-full justify-between", className)} {...props}>
			{children}
		</section>
	)
})

export const HeroWithAsideContentMain = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({children, className, ...props}, ref) => {
	return (
		<article ref={ref} className={cn("self-center flex flex-col w-full max-w-lg", className)} {...props}>
			{children}
		</article>
	)
})

export const HeroWithAsideContentSecond = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({children, className, ...props}, ref) => {
	return (
		<aside ref={ref} className={cn("self-center flex flex-col", className)} {...props}>
			{children}
		</aside>
	)
})
