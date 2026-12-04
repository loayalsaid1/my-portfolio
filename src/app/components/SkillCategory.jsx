import React from 'react';

const SkillCategory = ({ skill }) => (
	<div className="bg-surface p-6 md:p-7 group">
		<div className="flex items-center gap-3 mb-5">
			<span className="text-signal">{skill.icon}</span>
			<h3 className="font-display text-lg font-bold text-ink">{skill.category}</h3>
		</div>
		<div className="flex flex-wrap gap-x-2 gap-y-1.5">
			{skill.items.map((item, i) => (
				<span key={item} className="text-sm text-ink-soft">
					{item}
					{i < skill.items.length - 1 && (
						<span className="text-line-dark mx-2 select-none">·</span>
					)}
				</span>
			))}
		</div>
	</div>
);

export default SkillCategory;
