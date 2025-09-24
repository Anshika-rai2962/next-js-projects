import { FeatureCard } from "@/components/FeatureCard";

export const metadata = {
	title: "Features | MusicNext",
	description: "Explore the features of MusicNext",
};

export default function FeaturesPage() {
	return (
		<div className="py-10">
			<h1 className="text-3xl font-bold tracking-tight">Features</h1>
			<p className="mt-2 text-muted-foreground">
				What makes MusicNext a delightful music experience.
			</p>
			<div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				<FeatureCard icon="music" title="Curated Playlists" desc="Hand-picked by music lovers and DJs." />
				<FeatureCard icon="radio" title="Radio Flow" desc="Endless mixes and genre stations." />
				<FeatureCard icon="playlist" title="Create & Share" desc="Build playlists and share instantly." />
			</div>
		</div>
	);
}


