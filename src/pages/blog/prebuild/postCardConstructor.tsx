import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useLink } from '@/hooks';
import { ExternalLink } from 'lucide-react';
import { useCallback } from 'react';
import { PlaceholderImage } from '@/components/placeholders';
import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";
import type { IPostData, tag } from './types';
import { Badge } from '@/components/ui/badge';

export function TitleWithHighlighterHover({children, className, ...props}: HTMLAttributes<HTMLHeadingElement>) {
	return (
		<h1 className={cn("relative text-2xl font-black w-fit pr-20", className)} {...props}>
			<span className="flex z-50 relative duration-300 ease-out group-hover:text-background">
				{children}
			</span>

			<span
				aria-hidden="true"
				className="
					pointer-events-none absolute inset-x-0 bottom-0.5 h-full
					origin-left scale-x-0 rounded-xs bg-foreground
					transition-transform duration-300 ease-out
					group-hover:scale-x-100
				"
			/>
		</h1>
	)
}

export function TagsConstructorConteiner({children, className, tags, ...props}: {tags: tag[]} & HTMLAttributes<HTMLDivElement>) {
	return (
		<div className={cn("flex flex-wrap gap-2", className)} {...props}>
			{
				tags.map(tag =>
					<Badge className="p-4 border-emphasis bg-transparent text-foreground">
						{tag}
					</Badge>
				)
			}
		</div>
	)
}

export function PostCardConstructor({children, className, postData, ...props}: {postData: IPostData} & HTMLAttributes<HTMLHeadingElement>) {
	const { navigateTo } = useLink()

	const toPost = useCallback(() => {
		navigateTo(`/blog/${postData.id}`)
	}, [navigateTo, postData])

	return (
			<Card className={cn("max-w-3xl group pt-0")} {...props}>
				<div className="relative h-75 w-full overflow-hidden rounded-t-xl">
					<PlaceholderImage onClick={toPost} x={1200} y={600}  className="h-full w-full object-cover transition-transform duration-300 ease-out hover:scale-110"/>
				</div>
				
				<CardContent className="flex flex-col p-4 gap-8">
					<div className="flex flex-col gap-2">
						<TitleWithHighlighterHover onClick={toPost}>
							{postData.title}
							<p className="text-ring">
								#{postData.id}
							</p>
						</TitleWithHighlighterHover>								

						<p>
							{postData.date} 
						</p>

						<TagsConstructorConteiner tags={postData.tags} />
					</div>

					<p>
						{postData.description}
					</p>

					<Button className="self-center" onClick={toPost}>
						<ExternalLink /> 
						Ler mais
					</Button>

				</CardContent>
			</Card>
		)
}
