import React from 'react';

const EducationItem = ({ item }) => (
	<div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 py-6 border-b border-line items-baseline">
		<h3 className="md:col-span-7 font-display text-lg font-bold text-ink">{item.title}</h3>
		<p className="md:col-span-4 text-muted text-sm">{item.institution}</p>
		<div className="md:col-span-1 text-right">
			{item.link && (
				<a
					href={item.link}
					target="_blank"
					rel="noopener noreferrer"
					className="font-mono text-xs text-signal hover:text-signal-deep transition-colors"
				>
					{item.linkText || "View"} ↗
				</a>
			)}
		</div>
	</div>
);

export default EducationItem;
