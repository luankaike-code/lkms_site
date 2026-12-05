import { forwardRef, type HTMLAttributes } from "react"
import { Badge } from "../ui/badge"
import { cn } from "cn"


export const CurrentStatusBadge = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({children, className, ...props}, ref) => {
	return (
		<Badge ref={ref} className={cn("p-4 border-emphasis", className)} variant="outline" {...props}>
			Disponível para projetos
		</Badge>
	)
})