import React from 'react';
import SectionTitle from './SectionTitle';
import ProjectCard from './ProjectCard';

const FeaturedProjects = ({ projects }) => (
	<section id="featured-projects" className="py-20 md:py-28 border-t border-line fade-in-section">
		<div className="max-w-6xl mx-auto px-6">
			<SectionTitle title="Featured Projects" index="02" />
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
				{projects.map((project, i) => (
					<div
						key={project.title}
						className="fade-in-section"
						style={{ transitionDelay: `${Math.min(i, 8) * 60}ms` }}
					>
						<ProjectCard project={project} featured={false} />
					</div>
				))}
			</div>
		</div>
	</section>
);

export default FeaturedProjects;
