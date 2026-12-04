import { cn } from "cn"
import { forwardRef, type HTMLAttributes } from "react"
import { TitleMain } from "./titleMain"

export const HeroContact = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({children, className, ...props}, ref) => {
	return (
		<div ref={ref} className={cn("", className)} {...props}>
			<TitleMain className="text-center">
				Contato
			</TitleMain>
		</div>		
	)
})