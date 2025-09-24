import { MDXRenderer } from "@/components/MDXRenderer";
import { getAllPostSlugs, getPostBySlug } from "@/lib/mdx";
import { notFound } from "next/navigation";

type Params = { params: { slug: string } };

export function generateStaticParams() {
	return getAllPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Params) {
	const post = getPostBySlug(params.slug);
	if (!post) return {};
	return {
		title: `${post.frontmatter.title} | MusicNext`,
		description: post.frontmatter.description,
	};
}

export default function BlogPostPage({ params }: Params) {
	const post = getPostBySlug(params.slug);
	if (!post) return notFound();
	return (
		<article className="prose prose-neutral max-w-none py-10">
			<h1 className="mb-2 text-3xl font-bold tracking-tight">
				{post.frontmatter.title}
			</h1>
			<p className="text-sm text-muted-foreground">
				{new Date(post.frontmatter.date).toLocaleDateString()} · {post.readingTimeMinutes} min read
			</p>
			<div className="mt-8">
				<MDXRenderer source={post.content} />
			</div>
		</article>
	);
}


