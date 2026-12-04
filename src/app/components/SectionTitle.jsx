import React from 'react';

const SectionTitle = ({ title, index }) => (
	<div className="section-heading">
		{index && <span className="section-heading__index">{index}</span>}
		<h2 className="section-heading__title">{title}</h2>
		<span className="section-heading__rule" aria-hidden="true" />
	</div>
);

export default SectionTitle;
