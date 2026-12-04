import React from 'react';

const ProjectCard = ({ project, index }) => {
	const [imgFailed, setImgFailed] = React.useState(false);
	const showImage = project.imageUrl && !imgFailed;

	return (
		<article className="dossier-card group flex flex-col h-full transition-all duration-300 hover:-translate-y-1.5 hover:border-line-strong hover:shadow-[0_2px_4px_rgba(0,0,0,0.4),0_32px_64px_-24px_rgba(0,0,0,0.9)]">
			<div className="aspect-[16/10] bg-well overflow-hidden border-b border-line relative flex items-center justify-center">
				{typeof index === 'number' && (
					<span className="absolute top-3 left-3 z-10 font-mono text-[10px] tracking-wider text-cream/50 bg-night/70 backdrop-blur-sm border border-line rounded-sm px-2 py-1">
						{String(index + 1).padStart(2, '0')}
					</span>
				)}
				{showImage ? (
					<img
						src={project.imageUrl}
						alt={`${project.title} screenshot`}
						className="w-full h-full object-fill object-center"
						onError={() => setImgFailed(true)}
					/>
				) : (
					<div className="w-full h-full flex items-center justify-center p-8">
						<span className="font-display text-2xl md:text-3xl font-bold text-line-strong text-center leading-tight">
							{project.title}
						</span>
					</div>
				)}
			</div>
			<div className="p-6 md:p-7 flex flex-col flex-grow">
				<h3 className="font-display text-xl md:text-2xl font-bold text-cream mb-3 leading-snug">
					{project.title}
				</h3>
				<p className="text-cream-dim text-[0.95rem] leading-relaxed mb-5 flex-grow">
					{project.description}
				</p>
				<a
					href={project.link}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-2 font-mono text-sm text-signal hover:text-cream transition-colors duration-200"
				>
					View Project
					<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><path d="M7 17L17 7M7 7h10v10"/></svg>
				</a>
				<p className="font-mono text-[11px] text-muted leading-relaxed mt-4 line-clamp-2">
					{project.tech}
				</p>
			</div>
		</article>
	);
};

export default ProjectCard;
