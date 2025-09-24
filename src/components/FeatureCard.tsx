import { Music2, Radio, ListMusic } from "lucide-react";

export function FeatureCard({ icon, title, desc }: { icon: "music" | "radio" | "playlist"; title: string; desc: string }) {
	const Icon = icon === "music" ? Music2 : icon === "radio" ? Radio : ListMusic;
	return (
		<div className="group rounded-xl border p-6 transition hover:shadow-lg">
			<div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-black text-white">
				<Icon className="h-6 w-6" />
			</div>
			<h3 className="mb-2 text-lg font-semibold">{title}</h3>
			<p className="text-sm text-muted-foreground">{desc}</p>
		</div>
	);
}


