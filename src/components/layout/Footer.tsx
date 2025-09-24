export function Footer() {
	return (
		<footer className="mt-16 border-t">
			<div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground">
				<div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
					<p>
						© {new Date().getFullYear()} MusicNext. All rights reserved.
					</p>
					<div className="flex items-center gap-4">
						<a href="/blog" className="hover:underline">
							Blog
						</a>
						<a href="/features" className="hover:underline">
							Features
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
}


