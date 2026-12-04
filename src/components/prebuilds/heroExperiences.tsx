import { cn } from "@/lib/utils";
import { forwardRef, useRef, type HTMLAttributes } from "react";

import { HeroRoadmapBullet, HeroRoadmapBulletContent, HeroRoadmapBulletHeader, HeroRoadmapBulletContentItem, HeroRoadmapBulletContentItemArticle, HeroRoadmapBulletContentItemBullet } from "../heros";
import { Card, CardContent } from "../ui/card";
import { LineBasic } from "../lines";
import { TitleMain } from ".";

const ipsum = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean pulvinar mauris posuere dignissim consequat. Etiam imperdiet sed ante et laoreet. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Sed sodales turpis vel interdum viverra. In hac habitasse platea dictumst. Integer in varius augue, congue lacinia turpis. Nam sit amet ex at lorem sodales pharetra ullamcorper ut lorem. In vestibulum dui eget ligula rhoncus, ultrices viverra turpis condimentum."

interface IExperiencesData {
	year: number,
	description: string
}

interface IHeroExperiencesItemProps extends IExperiencesData {
	ref: React.Ref<HTMLDivElement> | undefined
}

const data: IExperiencesData[] = [
	{
		year: 2025,
		description: ipsum
	},
	{
		year: 2025,
		description: ipsum
	},
	{
		year: 2025,
		description: ipsum
	},
	{
		year: 2025,
		description: ipsum
	},
]

export function HeroExperiencesItem({year, description, ref}: IHeroExperiencesItemProps) {
	return (
		<HeroRoadmapBulletContentItem>
			<HeroRoadmapBulletContentItemBullet ref={ref}>
				{year}
			</HeroRoadmapBulletContentItemBullet>
			<HeroRoadmapBulletContentItemArticle className="w-full">
				<Card>
					<CardContent>
						{description}
					</CardContent>
				</Card>
			</HeroRoadmapBulletContentItemArticle>
		</HeroRoadmapBulletContentItem>
	)
}

export const HeroExperiences = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({children, className, ...props}, ref) => {
	const fistHeroRoadmapBulletContentItem = useRef<HTMLDivElement>(null)
	const lastHeroRoadmapBulletContentItem = useRef<HTMLDivElement>(null)

	return (
		<HeroRoadmapBullet ref={ref} className={cn("", className)} {...props}>

			<LineBasic border="right" className="border-emphasis" to={fistHeroRoadmapBulletContentItem} from={lastHeroRoadmapBulletContentItem}/>

			<HeroRoadmapBulletHeader>
				<TitleMain>Minhas Experiências</TitleMain>
			</HeroRoadmapBulletHeader>

			<HeroRoadmapBulletContent>
				{data.map((v, i) => 
					<HeroExperiencesItem key={i} {...v} ref={
						i === 0? fistHeroRoadmapBulletContentItem : 
							i === data.length-1? lastHeroRoadmapBulletContentItem : 
								undefined}/>
				)}
			</HeroRoadmapBulletContent>
		</HeroRoadmapBullet>		
	)
})