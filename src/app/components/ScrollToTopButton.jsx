import React from 'react';

const ScrollToTopButton = () => (
	<button
		id="scrollTopButton"
		className="fixed bottom-6 right-6 bg-cream text-night p-3 rounded-md shadow-lg hover:bg-signal transition-colors duration-300 opacity-0 invisible z-50"
		title="Scroll to top"
		aria-label="Scroll to top"
	>
		<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<path d="M12 19V5M5 12l7-7 7 7"/>
		</svg>
	</button>
);

export default ScrollToTopButton;
