import { cn } from "@/lib/utils";
import { useCallback, type PropsWithChildren } from "react";
import { Button } from "../ui/button";
import { useLink } from "@/hooks";
import { useLocation } from "react-router-dom";


export function LinkBasic({ children, href, className}: PropsWithChildren & {href: string, className?: string}) {
	const { navigateTo } = useLink()
	const location = useLocation()

	const handleClick = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
		event.preventDefault();		
		navigateTo(href);
	}, [navigateTo, href]);

 	return (
		<Button variant="link" className={cn("hover:text-emphasis", location.pathname == href? "text-emphasis" : "", className)} onClick={handleClick}>
 			{ children }
 		</Button>
 	)
}