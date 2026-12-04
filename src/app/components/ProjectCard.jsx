import React from 'react';

const TechList = ({ tech }) => {
	const parts = tech.split(',').map(s => s.trim()).filter(Boolean);
	const useChips = parts.length > 1 && parts.every(p => p.length <= 48);

	if (!useChips) {
		return <p className="font-mono text-xs text-muted/80 leading-relaxed border-t border-line pt-4 mb-5">{tech}</p>;
	}

	return (
		<div className="border-t border-line pt-4 mb-5">
			<div className="flex flex-wrap gap-1.5">
				{parts.map(part => (
					<span
						key={part}
						className="font-mono text-[11px] leading-none text-ink-soft bg-paper-deep border border-line rounded-full px-2.5 py-1.5"
					>
						{part}
					</span>
				))}
			</div>
		</div>
	);
};

const ProjectCard = ({ project, featured }) => {
	const [imgFailed, setImgFailed] = React.useState(false);
	const showImage = project.imageUrl && !imgFailed;

	return (
		<article className="dossier-card group flex flex-col h-full transition-all duration-300 hover:-translate-y-1.5 hover:border-line-dark hover:shadow-[0_2px_4px_rgba(23,24,28,0.05),0_24px_56px_-20px_rgba(23,24,28,0.28)]">
			<div className="aspect-[16/10] bg-paper-deep overflow-hidden border-b border-line relative flex items-center justify-center">
				{showImage ? (
					<img
						src={project.imageUrl}
						alt={`${project.title} screenshot`}
						className="w-full h-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
						onError={() => setImgFailed(true)}
					/>
				) : (
					<div className="w-full h-full flex items-center justify-center p-8">
						<span className="font-display text-2xl md:text-3xl font-bold text-line-dark text-center leading-tight">
							{project.title}
						</span>
					</div>
				)}
			</div>
			<div className="p-6 md:p-7 flex flex-col flex-grow">
				<h3 className="font-display text-xl md:text-2xl font-bold text-ink mb-3 leading-snug">
					{project.title}
				</h3>
				<p className="text-muted text-[0.95rem] leading-relaxed mb-5 flex-grow">
					{project.description}
				</p>
				<TechList tech={project.tech} />
				<a
					href={project.link}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-2 font-mono text-sm text-signal hover:text-signal-deep transition-colors duration-200"
				>
					{featured ? "View Project" : "View Demo"}
					<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><path d="M7 17L17 7M7 7h10v10"/></svg>
				</a>
			</div>
		</article>
	);
};

export default ProjectCard;
