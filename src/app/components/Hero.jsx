import React from 'react';

const Hero = ({ data, profileImage }) => (
	<section id="hero" className="min-h-screen flex items-center pt-28 pb-16 md:pt-32 relative overflow-hidden">
		{/* faint blueprint dot grid */}
		<div
			aria-hidden
			className="absolute inset-0 opacity-[0.5] pointer-events-none"
			style={{
				backgroundImage: 'radial-gradient(var(--color-line) 1px, transparent 1px)',
				backgroundSize: '28px 28px',
			}}
		/>
		<div className="max-w-6xl mx-auto px-6 w-full relative">
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
				<div className="lg:col-span-8">
					<p className="font-mono text-sm text-signal mb-6">
						Full-Stack Software Engineer — Egypt
					</p>
					<h1 className="font-display text-[13vw] sm:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[0.95] text-ink mb-8">
						{data.name}
					</h1>
					<p className="font-display text-xl md:text-2xl text-ink-soft max-w-xl leading-snug mb-6">
						{data.title}
					</p>
					<p className="text-muted text-lg leading-relaxed max-w-2xl mb-10">
						{data.subtitle}
					</p>
					<div className="flex flex-col sm:flex-row gap-4">
						<a
							href="#featured-projects"
							className="inline-flex items-center justify-center gap-2 bg-ink text-paper font-medium px-7 py-3.5 rounded-md hover:bg-signal transition-colors duration-300"
						>
							View My Work
							<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
						</a>
						<a
							href="#contact"
							className="inline-flex items-center justify-center gap-2 border border-line-dark text-ink font-medium px-7 py-3.5 rounded-md hover:border-ink transition-colors duration-300"
						>
							Get In Touch
						</a>
					</div>
				</div>
				<div className="lg:col-span-4">
					<figure className="dossier-card p-3">
						<div className="aspect-[4/5] overflow-hidden bg-paper-deep">
							<img
								src={profileImage}
								alt="Loay Al-Said"
								className="w-full h-full object-cover"
								onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x750/F4F2EC/17181C?text=Loay'; }}
							/>
						</div>
						<figcaption className="flex justify-between items-center px-2 pt-3 pb-1 font-mono text-xs text-muted">
							<span>Fig. 01</span>
							<span>ALX SE · '23</span>
						</figcaption>
					</figure>
				</div>
			</div>
		</div>
	</section>
);

export default Hero;
