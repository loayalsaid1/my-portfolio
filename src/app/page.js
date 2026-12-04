'use client';
import React from 'react';
import useSmoothScrollAndAnimation from '@/app/hooks/useSmoothScrollAndAnimation';
import Header from '@/app/components/Header';
import Hero from '@/app/components/Hero';
import About from '@/app/components/About';
import FeaturedProjects from '@/app/components/FeaturedProjects';
import Experience from '@/app/components/Experience';
import MoreProjects from '@/app/components/MoreProjects';
import Skills from '@/app/components/Skills';
import Education from '@/app/components/Education';
import Contact from '@/app/components/Contact';
import ScrollToTopButton from '@/app/components/ScrollToTopButton';
import Footer from '@/app/components/Footer';

import { portfolioData } from '@/app/data/portfolioData';

export default function Home() {
	useSmoothScrollAndAnimation();

	const navLinks = [
		{ href: "#about", label: "About Me" },
		{ href: "#featured-projects", label: "Projects" },
		{ href: "#experience", label: "Experience" },
		{ href: "#skills", label: "Skills" },
		{ href: "#education", label: "Education" },
		{ href: "#contact", label: "Contact" },
	];

	return (
		<>
			<Header navLinks={navLinks} />
			<main>
				<Hero data={portfolioData.hero} profileImage={portfolioData.profileImage} />
				<About data={portfolioData.about} />
				<FeaturedProjects projects={portfolioData.featuredProjects} />
				<Experience items={portfolioData.experience} />
				<MoreProjects projects={portfolioData.moreProjects} />
				<Skills skills={portfolioData.skills} />
				<Education items={portfolioData.education} />
				<Contact data={portfolioData.contact} />
			</main>
			<ScrollToTopButton />
			<Footer />
		</>
	);
}
