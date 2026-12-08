export type tag = "web" | "nativo" | "linux" | "mobile" | "projeto em desenvolvimento" | "projeto em finalizado" | "estudo"

export interface IPostData {
	tags: tag[]
	title: string
	description: string
	id: number
	date: string
}