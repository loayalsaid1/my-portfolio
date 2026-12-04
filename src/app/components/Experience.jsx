import React from 'react';
import SectionTitle from './SectionTitle';

const Experience = ({ items }) => (
	<section id="experience" className="py-20 md:py-28 border-t border-line fade-in-section">
		<div className="max-w-6xl mx-auto px-6">
			<SectionTitle title="Journey & Milestones" index="03" />
			<div className="border-t border-line">
				{items.map((item) => (
					<article key={item.title} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-b border-line">
						<div className="md:col-span-4">
							<h3 className="font-display text-lg font-bold text-cream leading-snug mb-2">
								{item.title}
							</h3>
							<p className="font-mono text-xs text-signal">{item.subtitle}</p>
						</div>
						<ul className="md:col-span-8 space-y-2.5">
							{item.points.map((point, j) => (
								<li key={j} className="flex gap-3 text-cream-dim text-[0.95rem] leading-relaxed">
									<span className="text-muted font-mono shrink-0 select-none">—</span>
									{/* <span className="text-muted font-mono shrink-0 select-none">›</span> */}
									<span>{point}</span>
								</li>
							))}
						</ul>
					</article>
				))}
			</div>
		</div>
	</section>
);

export default Experience;
