import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";
import { MainBase } from "../mains";


export function MainDefault({children, className, ...props}: HTMLAttributes<HTMLDivElement>) {
	return (
		<MainBase className={cn("min-h-0 gap-40 px-12 my-20 md:my-40 md:px-22", className)} {...props}>
			{children}
		</MainBase>
	)
}