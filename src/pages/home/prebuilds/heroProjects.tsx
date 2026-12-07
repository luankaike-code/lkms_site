import { cn } from "@/lib/utils";
import { forwardRef, type HTMLAttributes } from "react";

import { Badge } from "@/components/ui/badge";
import { HeroWithProducts, HeroWithProductsContent, HeroWithProductsHeader } from "@/components/heros";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PlaceholderImage } from "@/components/placeholders";
import { TitleMain } from "@/components/prebuilds";

const ipsum = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean pulvinar mauris posuere dignissim consequat. Etiam imperdiet sed ante et laoreet. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Sed sodales turpis vel interdum viverra."

interface IProjectData {
	technologys: string[]
	title: string,
	summary: string
	img?: string
}

const data : IProjectData[] = [
	{
		technologys: ["html", "html", "html", "html",],
		title: "Lorem ipsum dolor sit amet",
		summary: ipsum
	},
	{
		technologys: ["html", "html", "html", "html",],
		title: "Lorem ipsum dolor sit amet",
		summary: ipsum
	},
	{
		technologys: ["html", "html", "html", "html",],
		title: "Lorem ipsum dolor sit amet",
		summary: ipsum
	},
	{
		technologys: ["html", "html", "html", "html",],
		title: "Lorem ipsum dolor sit amet",
		summary: ipsum
	},
	{
		technologys: ["html", "html", "html", "html",],
		title: "Lorem ipsum dolor sit amet",
		summary: ipsum
	},
	{
		technologys: ["html", "html", "html", "html",],
		title: "Lorem ipsum dolor sit amet",
		summary: ipsum
	},
]

export function CardProject({ technologys, title, summary, img, ...props }: IProjectData) {
	return (
		<Card className="pt-0" {...props}>
			<CardHeader className="px-0">
				<PlaceholderImage x={700} y={350}/>
			</CardHeader>
			<CardContent className="flex flex-col gap-4">

				<h1 className="text-xl font-bold">{title}</h1>
				<p className="text-ring text-sm">{summary}</p>

				<ul className="flex flex-wrap gap-4">
					{technologys.map((v, i) => 
						<li key={i}>
							<Badge variant="outline">{v}</Badge>
						</li>
					)}
				</ul>
				
			</CardContent>
		</Card>
	)
}

export const HeroProjects = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({children, className, ...props}, ref) => {
	return (
		<HeroWithProducts ref={ref} className={cn("", className)} {...props}>
			<HeroWithProductsHeader>
				<TitleMain className="text-right">Meus Projetos</TitleMain>
			</HeroWithProductsHeader>

			<HeroWithProductsContent>
				{data.map((v, i) => <CardProject key={i} {...v}/>)}
			</HeroWithProductsContent>

		</HeroWithProducts>		
	)
})