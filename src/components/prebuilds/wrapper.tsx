import { House, Phone, MessageSquareText, Lightbulb, FileText } from "lucide-react"
import { forwardRef, type HTMLAttributes } from "react"
import { Outlet } from "react-router-dom"
import { FooterBase, FooterBaseCopyright } from "../footers"
import { HeaderBase, HeaderBaseIcon, HeaderBaseContent } from "../headers"
import { LinkBasic } from "../link"
import { PlaceholderImage } from "../placeholders"

export const Wrapper = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({children, className, ...props}, ref) => {
	return (
		<>
			<HeaderBase ref={ref} {...props}>
				<HeaderBaseIcon>
					<PlaceholderImage x={32} y={32} />
				</HeaderBaseIcon>
				<HeaderBaseContent>
					<LinkBasic href="/" hover="invert"> <House /> Home</LinkBasic>
					<LinkBasic href="/contact" hover="invert"> <Phone /> Contato</LinkBasic>
					<LinkBasic href="/blog" hover="invert"> <MessageSquareText /> Blog</LinkBasic>
					<LinkBasic href="/experiencias" hover="invert"> <Lightbulb /> Experiencias</LinkBasic>
					<LinkBasic href="" hover="invert"> <FileText /> CV</LinkBasic>
				</HeaderBaseContent>
			</HeaderBase>
			<Outlet />
			<FooterBase className="border-0">
				<FooterBaseCopyright>
					© 2026 Luan Mack. All rights reserved.
				</FooterBaseCopyright>
			</FooterBase>
		</>
	)
})