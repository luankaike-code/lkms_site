import { HeroContact, MainDefault } from '@/components/prebuilds';
import { HeroHello, HeroHelloButton, HeroProjects } from './prebuilds';

import { useRef } from 'react';
import { useScroll } from '@/hooks';

export function Home() {
	const heroProjects = useRef<HTMLDivElement>(null)
	const heroContact = useRef<HTMLDivElement>(null)

	const { scrollToElement } = useScroll()

	return (
		<MainDefault>
			<HeroHello>
				<HeroHelloButton variant="secondary" onClick={() => console.log("DOWNLOAD CV")}>
					Baixe o CV
				</HeroHelloButton>
			
				<HeroHelloButton variant="main" onClick={() => {console.log(heroProjects);scrollToElement(heroProjects)}}>
					Veja meus Projetos
				</HeroHelloButton>
			
				<HeroHelloButton variant="secondary" onClick={() => scrollToElement(heroContact)}>
					Entre em contato
				</HeroHelloButton>
			</HeroHello>

			<HeroProjects ref={heroProjects} />

			<HeroContact ref={heroContact} id="contact" />
		</MainDefault>
	)
}
