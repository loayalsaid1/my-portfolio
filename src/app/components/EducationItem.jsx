import React from 'react';

const EducationItem = ({ item }) => (
	<div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-6 border-b border-line items-baseline">
		<h3 className="md:col-span-8 font-display text-lg font-bold text-cream">{item.title}</h3>
		{item.link ? (
			<div className="md:col-span-4 md:text-right">
				<a
					href={item.link}
					target="_blank"
					rel="noopener noreferrer"
					className="font-mono text-xs text-signal hover:text-cream transition-colors whitespace-nowrap"
				>
					{item.linkText || "View"} ↗
				</a>
			</div>
		) : (
			<div className="md:col-span-4" />
		)}
		<p className="md:col-span-12 text-muted text-sm -mt-1 md:-mt-2">{item.institution}</p>
	</div>
);

export default EducationItem;
