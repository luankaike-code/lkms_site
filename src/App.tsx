import { MainBase } from '@/components/mains';
import { HeroExperiences, HeroHello, HeroProjects } from '@/components/prebuilds';

export function App() {

  return (
		<MainBase className="gap-32 px-20 md:px-20">
			<HeroHello />
			<HeroExperiences />
			<HeroProjects />
		</MainBase>
  )
}

export default App
