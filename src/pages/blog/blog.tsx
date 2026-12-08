import { MainDefault } from '@/components/prebuilds';
import { PostCardConstructor } from './prebuild';
import { type tag } from './prebuild/types';

const data: {
	tags: tag[]
	title: string
	description: string
	id: number
	date: string
}[] = [
	{
		tags: ["estudo", "web", "estudo", "web", "estudo"],
		title: "teste",
		description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. In, fugiat blanditiis labore nostrum illum sunt, voluptas reprehenderit animi nam numquam maiores unde error quo sequi omnis repellat placeat cupiditate. Iusto?",
		id: 2357,
		date: "12-03-2026"
	},
	{
		tags: ["estudo", "web", "estudo", "web", "estudo"],
		title: "teste",
		description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. In, fugiat blanditiis labore nostrum illum sunt, voluptas reprehenderit animi nam numquam maiores unde error quo sequi omnis repellat placeat cupiditate. Iusto?",
		id: 2357,
		date: "12-03-2026"
	},
	{
		tags: ["estudo", "web", "estudo", "web", "estudo"],
		title: "teste",
		description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. In, fugiat blanditiis labore nostrum illum sunt, voluptas reprehenderit animi nam numquam maiores unde error quo sequi omnis repellat placeat cupiditate. Iusto?",
		id: 2357,
		date: "12-03-2026"
	},
	{
		tags: ["estudo", "web", "estudo", "web", "estudo"],
		title: "teste",
		description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. In, fugiat blanditiis labore nostrum illum sunt, voluptas reprehenderit animi nam numquam maiores unde error quo sequi omnis repellat placeat cupiditate. Iusto?",
		id: 2357,
		date: "12-03-2026"
	},
	{
		tags: ["estudo", "web", "estudo", "web", "estudo"],
		title: "teste",
		description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. In, fugiat blanditiis labore nostrum illum sunt, voluptas reprehenderit animi nam numquam maiores unde error quo sequi omnis repellat placeat cupiditate. Iusto?",
		id: 2357,
		date: "12-03-2026"
	},
]

export function Blog() {

	return (
		<MainDefault className="gap-20 items-center">
			{
				data.map((postData) => 
					<PostCardConstructor postData={postData} />
				)
			}
		</MainDefault>
	)
}
