import React from 'react';
import SectionTitle from './SectionTitle';

const Contact = ({ data }) => (
	<section id="contact" className="py-20 md:py-32 border-t border-line fade-in-section">
		<div className="max-w-6xl mx-auto px-6">
			<SectionTitle title="Let's Connect" index="07" />
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
				<div className="lg:col-span-7">
					<p className="text-cream-dim text-lg leading-relaxed max-w-md mb-10">
						{data.intro}
					</p>
					<a
						href={`mailto:${data.email}`}
						className="group inline-flex items-center gap-3 font-display text-2xl md:text-4xl font-bold text-cream hover:text-signal transition-colors duration-300 break-all"
					>
						{data.email}
						<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"><path d="M7 17L17 7M7 7h10v10"/></svg>
					</a>
				</div>
				<div className="lg:col-span-5 lg:pl-10 lg:border-l border-line">
					<p className="font-mono text-xs text-muted mb-5">Elsewhere</p>
					<div className="flex flex-wrap gap-x-6 gap-y-3 mb-10">
						{data.socialLinks.map(social => (
							<a
								key={social.name}
								href={social.url}
								target="_blank"
								rel="noopener noreferrer"
								className="social-link inline-flex items-center gap-2.5 font-mono text-sm text-cream-dim hover:text-signal transition-colors duration-200"
							>
								<span className="shrink-0 inline-flex">{social.icon}</span>
								{social.name}
							</a>
						))}
					</div>
					<a
						href={data.cvLink}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 border border-line-strong text-cream font-medium px-6 py-3 rounded-md hover:bg-cream hover:text-night hover:border-cream transition-all duration-300"
					>
						View Full CV
						<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
					</a>
				</div>
			</div>
		</div>
	</section>
);

export default Contact;
