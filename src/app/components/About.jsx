import React from 'react';
import SectionTitle from './SectionTitle';

const About = ({ data }) => (
	<section id="about" className="py-20 md:py-28 border-t border-line fade-in-section">
		<div className="max-w-6xl mx-auto px-6">
			<SectionTitle title="About Me" index="01" />
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
				<div className="lg:col-span-5">
					<p className="font-mono text-sm text-muted leading-relaxed lg:sticky lg:top-28">
						Engineering with intent — bridging business goals and technical
						execution, one purposeful product at a time.
					</p>
				</div>
				<div className="lg:col-span-7 max-w-2xl">
					<div className="space-y-6 text-cream-dim text-[1.05rem] leading-[1.8]">
						{data.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
					</div>

					<div className="dossier-card mt-10 p-6 md:p-8">
						<h3 className="font-display text-xl font-bold text-cream mb-4">
							{data.whatMakesMeTick.title}
						</h3>
						<ul className="space-y-3">
							{data.whatMakesMeTick.points.map((point, i) => (
								<li key={i} className="flex gap-3 text-cream-dim leading-relaxed">
									<span className="text-signal font-mono mt-1 shrink-0">→</span>
									{point}
								</li>
							))}
						</ul>
					</div>

					<div className="space-y-6 text-cream-dim text-[1.05rem] leading-[1.8] mt-10">
						{data.conclusion.map((p, i) => <p key={i}>{p}</p>)}
					</div>
				</div>
			</div>
		</div>
	</section>
);

export default About;
