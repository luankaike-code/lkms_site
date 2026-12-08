import { cn } from "cn"
import { forwardRef, type HTMLAttributes } from "react"
import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"

import { TitleMain, CurrentStatusBadge } from "@/components/prebuilds"
import { HeroWithAside, HeroWithAsideContent, HeroWithAsideContentMain, HeroWithAsideContentSecond, HeroWithAsideHeader } from "@/components/heros"
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupTextarea } from "@/components/ui/input-group"
import { Button } from "@/components/ui/button"
import { Mail, Send } from "lucide-react"
import { LinkBasic } from "@/components/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"


const formSchema = z.object({
  name: z
    .string()
		.trim()
		.nonempty({ error: "Campo obrigatório, o preencha" })
		.min(3, { error: "Insira um nome com, no mínimo, 3 caracteres" }),
  email: z
		.email({ error: "Email inválido" }),
	message: z
		.string()
		.trim()
		.nonempty({ error: "Campo obrigatório, o preencha" }),
})

export const HeroContact = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({children, className, ...props}, ref) => {
	const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
			message: "",
    },
  })

	function onSubmit(data: z.infer<typeof formSchema>) {
		console.log(data)
	}

	return (
		<HeroWithAside ref={ref} className={cn("", className)} {...props}>
			<HeroWithAsideHeader className="items-center gap-2">
				<TitleMain className="text-center">
					Contato
				</TitleMain>
			</HeroWithAsideHeader>

			<HeroWithAsideContent>
				<HeroWithAsideContentMain className="md:w-1/2">
					<Card>
						<CardHeader>
							<h1 className="font-bold text-xl">
								Me envie uma mensagem
							</h1>
						</CardHeader>
						
						<CardContent className="flex flex-col gap-4">
							<form id="form-contact" onSubmit={form.handleSubmit(onSubmit)}>
								<FieldGroup>
									<Controller
										name="name"
										control={form.control}
										render={({ field, fieldState }) => (
											<Field data-invalid={fieldState.invalid}>
												<FieldLabel htmlFor="form-contact-name">
													Nome
												</FieldLabel>
												<Input
													{...field}
													id="form-contact-name"
													aria-invalid={fieldState.invalid}
													placeholder="meu nome"
												/>
												{fieldState.invalid && (
													<FieldError errors={[fieldState.error]} />
												)}
											</Field>
										)}
									/>
									<Controller
										name="email"
										control={form.control}
										render={({ field, fieldState }) => (
											<Field data-invalid={fieldState.invalid}>
												<FieldLabel htmlFor="form-contact-email">
													Email
												</FieldLabel>
												<Input
													{...field}
													id="form-contact-email"
													aria-invalid={fieldState.invalid}
													placeholder="contato@meuemail.com"
												/>
												{fieldState.invalid && (
													<FieldError errors={[fieldState.error]} />
												)}
											</Field>
										)}
									/>
									<Controller
										name="message"
										control={form.control}
										render={({ field, fieldState }) => (
											<Field data-invalid={fieldState.invalid}>
												<FieldLabel htmlFor="form-contact-message">
													Mensagem
												</FieldLabel>
												<InputGroup>
													<InputGroupTextarea
														{...field}
														id="form-contact-message"
														placeholder="Tenho interesse em chamá-lo para participar de um projeto..."
														className="min-h-24 resize-none"
														aria-invalid={fieldState.invalid}
													/>
												</InputGroup>
												{fieldState.invalid && (
													<FieldError errors={[fieldState.error]} />
												)}
											</Field>
										)}
									/>
								</FieldGroup>
							</form>

							<Button className="font-bold bg-emphasis hover:bg-foreground w-full" type="submit" form="form-contact">
								Enviar <Send />
							</Button>
						</CardContent>
					</Card>
				</HeroWithAsideContentMain>

				<HeroWithAsideContentSecond className="px-6 md:px-12 md:w-1/2 justify-between">
					<section className="flex flex-col gap-4">
						<CurrentStatusBadge className="self-center" />
						<p className="text-justify">
							Estou sempre aberto a novas oportunidades e desafios na área de desenvolvimento. Seja para construir uma aplicação do zero, otimizar um sistema existente ou integrar sua equipe, será um prazer conversar sobre como posso ajudar no seu projeto.
						</p>
					</section>
					
					<section className="flex flex-col gap-2 justify-self-end">
						<h1 className="font-bold">
							Outros meios de contato
						</h1>

						<ul className="flex flex-col h-fit gap-4">
							<li className="flex h-fit">
								<LinkBasic hover="invert" href="https://github.com/luankaike-code">
									<FaGithub className="size-8" /> luankaike-code
								</LinkBasic>
							</li>
							<li className="flex h-fit">
								<LinkBasic hover="invert" href="https://github.com/luankaike-code">
									<Mail className="size-8" /> contato@luankaikecode.com.br
								</LinkBasic>
							</li>
							<li className="flex h-fit">
								<LinkBasic hover="invert" href="https://github.com/luankaike-code">
									<FaLinkedin className="size-8" /> Luan Kaike
								</LinkBasic>
							</li>
						</ul>
					</section>
				</HeroWithAsideContentSecond>
			</HeroWithAsideContent>
		</HeroWithAside>
	)
})
