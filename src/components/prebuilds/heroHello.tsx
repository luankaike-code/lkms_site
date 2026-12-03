import { cn } from "@/lib/utils";
import type { HTMLAttributes, PropsWithChildren } from "react";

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

function HeroHelloButton({children, variant="secondary"}: PropsWithChildren & VariantProps<typeof heroHelloButtonVariants>) {
	return (
		<Button className={heroHelloButtonVariants({ variant })} variant={variant === "main"? "default" : "outline"}>
			{children}
		</Button>
	)
}

export function HeroHello({children, className, ...props}: HTMLAttributes<HTMLDivElement>) {
	return (
		<HeroHelloCenterized className={cn("", className)} {...props}>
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
				<HeroHelloButton variant="secondary">
					Entre em contato
				</HeroHelloButton>

				<HeroHelloButton variant="main">
					Veja meus Projetos
				</HeroHelloButton>

				<HeroHelloButton variant="secondary">
					Entre em contato
				</HeroHelloButton>
			</div>
		</HeroHelloCenterized>
	)
}