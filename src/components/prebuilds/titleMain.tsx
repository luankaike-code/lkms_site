import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";
import { LineBasic } from "../lines";



export function TitleMain({children, className, ...props}: HTMLAttributes<HTMLDivElement>) {

	return (
		<div className={cn("", className)}>
			<h1 className="text-6xl font-black" {...props}>
			{children}
			</h1>
			<LineBasic border="top" className="border-emphasis w-1/4" />
		</div>
	)
}