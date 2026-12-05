import { cn } from "cn"
import { forwardRef, type HTMLAttributes } from "react"
import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"

import { TitleMain } from "./titleMain"
import { HeroWithAside, HeroWithAsideContent, HeroWithAsideContentMain, HeroWithAsideContentSecond, HeroWithAsideHeader } from "../heros"
import { PlaceholderImage } from "../placeholders"
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field"
import { Input } from "../ui/input"
import { InputGroup, InputGroupTextarea } from "../ui/input-group"
import { Button } from "../ui/button"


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

	}

	return (
		<HeroWithAside ref={ref} className={cn("", className)} {...props}>
			<HeroWithAsideHeader>
				<TitleMain className="text-center">
					Contato
				</TitleMain>
			</HeroWithAsideHeader>

			<HeroWithAsideContent>
				<HeroWithAsideContentMain className="gap-4">
					<h1 className="font-bold text-xl">
						Me envie uma mensagem
					</h1>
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
												placeholder="Tenho interesse em chamar-lo para participar de um projeto..."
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
					<Button type="submit" form="form-contact">
            Enviar
          </Button>
				</HeroWithAsideContentMain>

				<HeroWithAsideContentSecond>
					<PlaceholderImage x={400} y={400} />
				</HeroWithAsideContentSecond>
			</HeroWithAsideContent>
		</HeroWithAside>
	)
})
