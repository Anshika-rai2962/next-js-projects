import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import React from "react";

const components = {
	// Map common MDX elements to styled components
	h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
		<h1 {...props} className="mt-8 scroll-m-20 text-4xl font-bold tracking-tight lg:text-5xl" />
	),
	h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
		<h2 {...props} className="mt-10 scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0" />
	),
	h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
		<h3 {...props} className="mt-8 scroll-m-20 text-2xl font-semibold tracking-tight" />
	),
	p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
		<p {...props} className="leading-7 [&:not(:first-child)]:mt-6" />
	),
	a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
		<a {...props} className="text-primary underline underline-offset-4 hover:text-primary/80" />
	),
	ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
		<ul {...props} className="my-6 ml-6 list-disc" />
	),
	ol: (props: React.OlHTMLAttributes<HTMLOListElement>) => (
		<ol {...props} className="my-6 ml-6 list-decimal" />
	),
	pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
		<pre {...props} className="my-6 overflow-x-auto rounded-lg bg-muted p-4 text-sm" />
	),
	code: (props: React.HTMLAttributes<HTMLElement>) => (
		<code {...props} className="rounded bg-muted px-1 py-0.5 text-sm" />
	),
};

export function MDXRenderer({ source }: { source: string }) {
	return (
		<MDXRemote
			source={source}
			components={components}
			options={{
				mdxOptions: {
					remarkPlugins: [remarkGfm],
					rehypePlugins: [
						rehypeSlug,
						[
							rehypeAutolinkHeadings,
							{
								behavior: "wrap",
								properties: {
									className: [
										"subtle-link",
										"no-underline",
									],
								},
							},
						],
					],
				},
			}}
		/>
	);
}


