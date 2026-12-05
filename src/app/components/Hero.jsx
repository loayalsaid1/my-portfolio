import React from 'react';

const Hero = ({ data, profileImage }) => (
	<section id="hero" className="min-h-screen flex items-center pt-28 pb-16 md:pt-32 relative overflow-hidden">
		{/* blueprint grid */}
		<div aria-hidden className="absolute inset-0 bg-blueprint pointer-events-none" />
		{/* signal glow */}
		<div
			aria-hidden
			className="absolute -top-40 right-[-10%] w-[600px] h-[600px] rounded-full pointer-events-none"
			style={{ background: 'radial-gradient(circle, rgba(255,106,61,0.14) 0%, transparent 65%)' }}
		/>
		<div className="max-w-6xl mx-auto px-6 w-full relative">
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
				<div className="lg:col-span-8">
					<p className="font-mono text-sm text-signal mb-6">
						Full-Stack Software Engineer · Egypt
					</p>
					<h1 className="font-display text-[13vw] sm:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[0.95] text-cream mb-8">
						{data.name}
					</h1>
					<p className="font-display text-xl md:text-2xl text-cream-dim max-w-xl leading-snug mb-6">
						{data.title}
					</p>
					<p className="text-cream-dim text-lg leading-relaxed max-w-2xl mb-10">
						{data.subtitle}
					</p>
					<div className="flex flex-col sm:flex-row gap-4">
						<a
							href="#featured-projects"
							className="inline-flex items-center justify-center gap-2 bg-signal text-night font-semibold px-7 py-3.5 rounded-md hover:bg-cream transition-colors duration-300"
						>
							View My Work
							<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
						</a>
						<a
							href="#contact"
							className="inline-flex items-center justify-center gap-2 border border-line-strong text-cream font-medium px-7 py-3.5 rounded-md hover:border-cream transition-colors duration-300"
						>
							Get In Touch
						</a>
					</div>
					{/* meta strip — parked for now, variants in /hero-lab
					{data.meta?.length > 0 && (
						<div className="mt-14 pt-5 border-t border-line flex flex-wrap gap-x-10 gap-y-3">
							{data.meta.map((item, i) => (
								<span key={item.label} className="font-mono text-xs flex items-baseline gap-2">
									<span className="text-signal">{String(i + 1).padStart(2, '0')}</span>
									<span className="text-muted">{item.label}</span>
									<span className="text-cream-dim">{item.value}</span>
								</span>
							))}
						</div>
					)}
					*/}
				</div>
				<div className="lg:col-span-4">
					<figure className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-none mx-auto lg:mx-0">
						<div aria-hidden className="absolute -bottom-3 -right-3 w-full h-full border border-line-strong/70 translate-x-2 translate-y-2" />
						<div className="dossier-card p-3 relative">
							<div className="aspect-[4/5] overflow-hidden bg-well relative">
								<img
									src={profileImage}
									alt="Loay Al-Said"
									className="w-full h-full object-cover object-center"
									onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x750/14161B/EDEBE3?text=Loay'; }}
								/>
								{/* corner ticks */}
								<span aria-hidden className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-signal" />
								<span aria-hidden className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-signal" />
								<span aria-hidden className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-signal" />
								<span aria-hidden className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-signal" />
							</div>
							<figcaption className="flex justify-between items-center px-2 pt-3 pb-1 font-mono text-xs text-muted">
								<span>FIG. 01</span>
								<span>ALX SE · '23</span>
							</figcaption>
						</div>
					</figure>
				</div>
			</div>
		</div>
	</section>
);

export default Hero;
