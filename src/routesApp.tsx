import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Blog, Contact, Home } from './pages';
import { Wrapper } from './components/prebuilds';

export function RoutesApp() {
	return (
		<BrowserRouter>
      <Routes>
        <Route element={<Wrapper />}>
					<Route path="/" element={<Home />} />
					<Route path="/blog" element={<Blog />} />
					<Route path="/experiencias" element={<h1>experiencias</h1>} />
					<Route path="/contact" element={<Contact />} />
				</Route>
      </Routes>
    </BrowserRouter>
	)
}