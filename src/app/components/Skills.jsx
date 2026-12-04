import React from 'react';
import SectionTitle from './SectionTitle';
import SkillCategory from './SkillCategory';

const Skills = ({ skills }) => (
	<section id="skills" className="py-20 md:py-28 border-t border-line fade-in-section">
		<div className="max-w-6xl mx-auto px-6">
			<SectionTitle title="My Arsenal of Skills" index="05" />
			<div className="grid grid-cols-1 md:grid-cols-2 border border-line divide-y md:divide-y-0 md:divide-x divide-line">
				{skills.map(skill => <SkillCategory key={skill.category} skill={skill} />)}
			</div>
		</div>
	</section>
);

export default Skills;
