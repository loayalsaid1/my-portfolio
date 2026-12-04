import React from 'react';

const Footer = () => {
	const currentYear = new Date().getFullYear();
	return (
		<footer className="border-t border-line py-10">
			<div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
				<p className="font-mono text-xs text-muted">
					© {currentYear} Loay Al-Said
				</p>
				<p className="font-mono text-xs text-muted">
					Crafted with <span className="text-signal">code</span> &amp; intent.
				</p>
			</div>
		</footer>
	);
};

export default Footer;
