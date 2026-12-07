import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HeaderBase, HeaderBaseContent, HeaderBaseIcon } from './components/headers';
import { Home } from './pages';
import { Outlet } from "react-router";
import { PlaceholderImage } from './components/placeholders';
import { LinkBasic } from './components/link';
import { FooterBase, FooterBaseCopyright } from './components/footers';
import { FileText, House, Lightbulb, MessageSquareText, Phone } from 'lucide-react';

function Wrapper() {
	return (
		<>
			<HeaderBase>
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
}

export function RoutesApp() {
	return (
		<BrowserRouter>
      <Routes>
        <Route element={<Wrapper />}>
					<Route path="/" element={<Home />} />
					<Route path="/blog" element={<h1>blog</h1>} />
					<Route path="/experiencias" element={<h1>experiencias</h1>} />
					<Route path="/contact" element={<h1>contact</h1>} />
				</Route>
      </Routes>
    </BrowserRouter>
	)
}