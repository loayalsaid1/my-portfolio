import React from 'react';
import SectionTitle from './SectionTitle';
import EducationItem from './EducationItem';

const Education = ({ items }) => (
	<section id="education" className="py-20 md:py-28 border-t border-line fade-in-section">
		<div className="max-w-6xl mx-auto px-6">
			<SectionTitle title="Foundations of Knowledge" index="06" />
			<div className="border-t border-line">
				{items.map(item => <EducationItem key={item.title} item={item} />)}
			</div>
		</div>
	</section>
);

export default Education;
