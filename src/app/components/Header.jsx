'use client';

import React, { useState, useEffect } from 'react';

export default function Header({ navLinks }) {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
	const handleNavLinkClick = () => setIsMobileMenuOpen(false);

	return (
		<header
			className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
				scrolled
					? 'bg-night/85 backdrop-blur-md border-b border-line'
					: 'bg-transparent border-b border-transparent'
			}`}
		>
			<nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
				<a
					href="#"
					className="font-display font-bold text-lg tracking-tight text-cream"
					onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
				>
					Loay Al-Said<span className="text-signal">.</span>
				</a>
				<div className="hidden md:flex items-center gap-7">
					{navLinks.map(link => (
						<a
							key={link.href}
							href={link.href}
							className="font-mono text-[13px] text-muted hover:text-cream transition-colors duration-200"
							onClick={handleNavLinkClick}
						>
							{link.label}
						</a>
					))}
				</div>
				<button
					className="md:hidden text-cream p-2 -mr-2"
					onClick={toggleMobileMenu}
					aria-label="Toggle menu"
					aria-expanded={isMobileMenuOpen}
				>
					<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
						<path strokeLinecap="round" strokeLinejoin="round" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"} />
					</svg>
				</button>
			</nav>
			<div
				className={`md:hidden bg-night border-b border-line overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
			>
				{navLinks.map(link => (
					<a
						key={link.href}
						href={link.href}
						className="block py-3 px-6 font-mono text-sm text-muted hover:text-cream hover:bg-panel transition-colors duration-200"
						onClick={handleNavLinkClick}
					>
						{link.label}
					</a>
				))}
			</div>
		</header>
	);
};
