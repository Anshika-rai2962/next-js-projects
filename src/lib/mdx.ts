import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

export type BlogFrontmatter = {
	/** The post title */
	title: string;
	/** Short description for list/SEO */
	description?: string;
	/** ISO date string */
	date: string;
	/** Optional cover image URL */
	cover?: string;
	/** Comma-separated or array of tags */
	tags?: string[] | string;
};

export type BlogPost = {
	slug: string;
	content: string;
	frontmatter: BlogFrontmatter;
	readingTimeMinutes: number;
};

const contentDir = path.join(process.cwd(), "content", "blog");

export function getAllPostSlugs(): string[] {
	if (!fs.existsSync(contentDir)) return [];
	return fs
		.readdirSync(contentDir)
		.filter((fileName) => fileName.endsWith(".mdx"))
		.map((fileName) => fileName.replace(/\.mdx$/, ""));
}

export function getPostBySlug(slug: string): BlogPost | null {
	const filePath = path.join(contentDir, `${slug}.mdx`);
	if (!fs.existsSync(filePath)) return null;
	const fileContent = fs.readFileSync(filePath, "utf8");
	const { data, content } = matter(fileContent);
	const fm = data as BlogFrontmatter;
	const rt = readingTime(content);
	return {
		slug,
		content,
		frontmatter: {
			title: fm.title ?? slug,
			description: fm.description ?? "",
			date: fm.date ?? new Date().toISOString(),
			cover: fm.cover,
			tags: Array.isArray(fm.tags)
				? fm.tags
				: typeof fm.tags === "string"
				? fm.tags.split(",").map((t) => t.trim()).filter(Boolean)
				: [],
		},
		readingTimeMinutes: Math.max(1, Math.round(rt.minutes)),
	};
}

export function getAllPosts(): BlogPost[] {
	return getAllPostSlugs()
		.map((slug) => getPostBySlug(slug))
		.filter((p): p is BlogPost => Boolean(p))
		.sort((a, b) => {
			return (
				new Date(b.frontmatter.date).getTime() -
				new Date(a.frontmatter.date).getTime()
			);
		});
}


