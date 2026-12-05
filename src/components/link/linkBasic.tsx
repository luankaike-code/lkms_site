import { cn } from "@/lib/utils";
import { useCallback, type PropsWithChildren } from "react";
import { Button } from "../ui/button";
import { useLink } from "@/hooks";
import { useLocation } from "react-router-dom";
import { cva, type VariantProps } from "class-variance-authority";

const LinkBasicVariants = cva(
	"",
	{
		variants: {
			hover: {
				default: "hover:text-emphasis text-foreground",
				invert: "hover:text-foreground text-emphasis",
			},
			currentPath: {
				default: "text-emphasis",
				invert: "text-foreground",
			}
		},
		defaultVariants: {
			hover: "default",
		},
	}
)

export function LinkBasic({ children, href, className, hover="default"}: PropsWithChildren & {href: string, className?: string, hover?: "default" | "invert"}) {
	const { navigateTo } = useLink()
	const location = useLocation()

	const handleClick = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
		event.preventDefault();		
		navigateTo(href);
	}, [navigateTo, href]);

 	return (
		<Button variant="link" className={cn(
				LinkBasicVariants({ hover }), 
				location.pathname == href? LinkBasicVariants({ currentPath: hover }) : "", 
				className
			)} 
			onClick={handleClick}>
 			{ children }
 		</Button>
 	)
}