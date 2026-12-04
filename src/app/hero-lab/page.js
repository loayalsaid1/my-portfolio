import { portfolioData } from '@/app/data/portfolioData';

/*
 * Hero meta-strip variants — preview playground.
 *
 *   A — Indexed spec row (signal 01/02/03 indices)   → LIVE in Hero.jsx
 *       (items come from portfolioData.hero.meta)
 *   B — Bottom status bar (absolute, full-width)    → mock only
 *   C — Marquee ticker (scrolling mono strip)       → mock only
 *       (requires .hero-marquee-track in globals.css)
 *   D — Original flat strip ("LABEL — VALUE")       → mock only
 *
 * TEXT_SETS are copy alternatives for the strip content.
 * Pick a winner, port it into Hero.jsx + portfolioData, then delete this page.
 */

const TEXT_SETS = {
	'Credentials / proof': [
		['AXONELIX', '300+ USERS'],
		['CART-BUNDLES', 'SALLA APP'],
		['ALX SE', "'23"],
		['FOCUS', 'SAAS & EDTECH'],
	],
	'Products shipped': [
		['PROLEARNINGHUB', 'EDTECH'],
		['REMINDME', 'PRODUCTIVITY'],
		['NOWTRACK', 'REALTIME'],
		['AXONELIX', '300+ USERS'],
	],
	'Numbers': [
		['PROJECTS', '8+ SHIPPED'],
		['USERS', '300+ ACTIVE'],
		['STACK', 'NODE · REACT · PG'],
		['FOCUS', 'PRODUCTION SAAS'],
	],
};

const MARQUEE_ITEMS = [
	'FULL-STACK ENGINEERING',
	'SAAS',
	'REAL-TIME SYSTEMS',
	'MULTI-TENANT',
	'OPEN TO WORK',
	'NODE · REACT · POSTGRES',
];

const MockHero = ({ children, bar }) => (
	<div className="relative overflow-hidden border border-line bg-blueprint">
		<div className={`relative px-6 pt-10 ${bar ? 'pb-16' : 'pb-10'}`}>
			<p className="font-mono text-sm text-signal mb-4">
				Full-Stack Software Engineer · Egypt
			</p>
			<p className="font-display text-4xl font-bold tracking-tight text-cream mb-3">
				{portfolioData.hero.name}
			</p>
			<p className="text-cream-dim max-w-md mb-6">{portfolioData.hero.title}</p>
			<div className="flex gap-3">
				<span className="bg-signal text-night font-semibold px-5 py-2.5 rounded-md text-sm">
					View My Work
				</span>
				<span className="border border-line-strong text-cream px-5 py-2.5 rounded-md text-sm">
					Get In Touch
				</span>
			</div>
			{children}
		</div>
		{bar}
	</div>
);

const StripA = ({ items }) => (
	<div className="mt-10 pt-5 border-t border-line flex flex-wrap gap-x-10 gap-y-3">
		{items.map(([label, value], i) => (
			<span key={label} className="font-mono text-xs flex items-baseline gap-2">
				<span className="text-signal">{String(i + 1).padStart(2, '0')}</span>
				<span className="text-muted">{label}</span>
				<span className="text-cream-dim">{value}</span>
			</span>
		))}
	</div>
);

const StripB = () => (
	<div className="absolute bottom-0 inset-x-0 border-t border-line bg-night/80 backdrop-blur-sm">
		<div className="flex justify-between items-center px-6 py-3 font-mono text-[11px] text-muted">
			<span className="flex items-center gap-2">
				<span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse" />
				STATUS: BUILDING AXONELIX
			</span>
			<span className="hidden sm:block">SCROLL ↓</span>
		</div>
	</div>
);

const StripC = () => (
	<div className="absolute bottom-0 inset-x-0 border-t border-line overflow-hidden">
		<div className="hero-marquee-track flex w-max whitespace-nowrap py-2.5">
			{[0, 1].map((copy) => (
				<div key={copy} className="flex shrink-0">
					{MARQUEE_ITEMS.map((item) => (
						<span key={item} className="font-mono text-[11px] text-muted px-6">
							{item}
							<span className="text-signal pl-6">◆</span>
						</span>
					))}
				</div>
			))}
		</div>
	</div>
);

const StripD = ({ items }) => (
	<div className="mt-10 pt-5 border-t border-line flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs text-muted">
		{items.map(([label, value]) => (
			<span key={label}>
				{label} <span className="text-cream-dim">·</span> {value}
			</span>
		))}
	</div>
);

const VariantSection = ({ id, title, note, children }) => (
	<section>
		<div className="mb-4">
			<p className="font-mono text-xs text-signal mb-1">{id}</p>
			<h2 className="font-display text-2xl font-bold text-cream">{title}</h2>
			{note && <p className="text-cream-dim text-sm mt-1">{note}</p>}
		</div>
		<div className="space-y-6">{children}</div>
	</section>
);

export default function HeroLab() {
	return (
		<main className="min-h-screen">
			<div className="max-w-5xl mx-auto px-6 py-16 space-y-20">
				<header className="border-b border-line pb-10">
					<p className="font-mono text-xs text-signal mb-2">DEV PREVIEW — DELETE WHEN DONE</p>
					<h1 className="font-display text-4xl font-bold text-cream">Hero meta-strip variants</h1>
					<p className="text-cream-dim mt-3 max-w-2xl">
						Variant A is live on the homepage. B–D are mocks for comparison.
						Text sets under A show copy alternatives — same layout, different content.
					</p>
				</header>

				<VariantSection
					id="A"
					title="Indexed spec row"
					note="Live in Hero.jsx. Signal-colored indices echo the section-heading and FIG. 01 motifs."
				>
					{Object.entries(TEXT_SETS).map(([setName, items]) => (
						<div key={setName}>
							<p className="font-mono text-[11px] text-muted mb-2 uppercase tracking-wider">
								Copy set — {setName}
							</p>
							<MockHero>
								<StripA items={items} />
							</MockHero>
						</div>
					))}
				</VariantSection>

				<VariantSection
					id="B"
					title="Bottom status bar"
					note="Pinned to the hero's bottom edge — instrument-panel feel."
				>
					<MockHero bar={<StripB />}>
						<p className="mt-10 pt-5 border-t border-line font-mono text-xs text-muted">
							(no in-flow strip — the bar replaces it)
						</p>
					</MockHero>
				</VariantSection>

				<VariantSection
					id="C"
					title="Marquee ticker"
					note="Slow-scrolling mono ticker. Highest energy; busiest option."
				>
					<MockHero bar={<StripC />}>
						<p className="mt-10 pt-5 border-t border-line font-mono text-xs text-muted">
							(no in-flow strip — the ticker replaces it)
						</p>
					</MockHero>
				</VariantSection>

				<VariantSection
					id="D"
					title="Original flat strip"
					note="The pre-restyle version, quietest option. Shown with two copy sets."
				>
					{['Credentials / proof', 'Products shipped'].map((setName) => (
						<div key={setName}>
							<p className="font-mono text-[11px] text-muted mb-2 uppercase tracking-wider">
								Copy set — {setName}
							</p>
							<MockHero>
								<StripD items={TEXT_SETS[setName]} />
							</MockHero>
						</div>
					))}
				</VariantSection>
			</div>
		</main>
	);
}
