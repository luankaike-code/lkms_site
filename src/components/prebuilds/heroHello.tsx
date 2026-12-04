import { cn } from "@/lib/utils";
import { forwardRef, type HTMLAttributes } from "react";

import { HeroHelloCenterized, HeroHelloCenterizedMainTitle, HeroHelloCenterizedSecondTitle, HeroHelloCenterizedParagraph } from "@/components/heros";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cva, type VariantProps } from "class-variance-authority";

const heroHelloButtonVariants = cva(
	"p-6 rounded-full",
	{
		variants: {
			variant: {
				main: "hover:bg-emphasis -translate-y-2 hover:-translate-y-4",
				secondary: "hover:border-emphasis dark:hover:border-emphasis bg-background hover:-translate-y-2",
			},
		},
		defaultVariants: {
			variant: "secondary",
		},
	}
)

export function HeroHelloButton({children, variant="secondary", ...props}: HTMLAttributes<HTMLButtonElement> & VariantProps<typeof heroHelloButtonVariants>) {
	return (
		<Button className={heroHelloButtonVariants({ variant })} variant={variant === "main"? "default" : "outline"} {...props}>
			{children}
		</Button>
	)
}

export const HeroHello = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({children, className, ...props}, ref) => {
	return (
		<HeroHelloCenterized ref={ref} className={cn("", className)} {...props}>
			<Badge className="p-4 border-emphasis" variant="outline">
				Disponível para projetos
			</Badge>
			<HeroHelloCenterizedMainTitle>
				Olá, sou o <span className="text-emphasis">Luan Kaike!</span>
			</HeroHelloCenterizedMainTitle>
			<HeroHelloCenterizedSecondTitle className="mb-5">
				Desenvolvedor de Sistemas
			</HeroHelloCenterizedSecondTitle>
			<HeroHelloCenterizedParagraph className="text-justify mb-12">
				Técnico em Desenvolvimento de Sistemas com foco em C++, Python, Node.js, Git e SQL.  Busco oportunidade de atuação como Desenvolvedor Júnior / Estagiário para aplicar conhecimentos em desenvolvimento de software, banco de dados e versionamento, contribuindo para o desenvolvimento de soluções eficientes.
			</HeroHelloCenterizedParagraph>

			<div className="flex gap-12">
				{ children }
			</div>
		</HeroHelloCenterized>
	)
})