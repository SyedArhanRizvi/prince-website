import blogs, { type Blog, type Category } from "@/public/blogs/blogs";

// Record use kiya hai taaki Category type mein nayi value add ho aur yahan
// bhool jao, to TypeScript error de.
const categoryMap: Record<Category, true> = {
    "Sofa Repair": true,
    "New Sofa": true,
    "Bed Repair": true,
    "New Bed": true,
    "Recliner Repair": true,
    "New Recliner": true,
    "High-Back Chair": true,
    "Dining Chair": true,
    "Sofa Cum Bed": true,
    "Furniture Care Guide": true,
};

export const categories = Object.keys(categoryMap) as Category[];

export const POSTS_PER_PAGE = 9;

export const categoryToSlug = (category: Category) =>
    category.toLowerCase().replace(/\s+/g, "-");

export const slugToCategory = (slug?: string) =>
    categories.find((c) => categoryToSlug(c) === slug);

export function getPublishedBlogs(sort: "newest" | "oldest" = "newest"): Blog[] {
    const direction = sort === "oldest" ? -1 : 1;
    return blogs
        .filter((b) => b.status === "published")
        .sort((a, b) => direction * b.publishedAt.localeCompare(a.publishedAt));
}

export function searchBlogs(list: Blog[], query: string): Blog[] {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((b) =>
        [b.title, b.excerpt, b.category, ...b.tags]
            .join(" ")
            .toLowerCase()
            .includes(q),
    );
}

export function getReadingTime(blog: Blog): number {
    if (blog.readingTime) return blog.readingTime;
    const words = blog.content
        .replace(/<[^>]*>/g, " ")
        .split(/\s+/)
        .filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
}

export const formatDate = (date: string) =>
    new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    }).format(new Date(date));

export function blogsHref({
    category,
    q,
    page,
}: { category?: Category; q?: string; page?: number } = {}) {
    const params = new URLSearchParams();
    if (category) params.set("category", categoryToSlug(category));
    if (q) params.set("q", q);
    if (page && page > 1) params.set("page", String(page));
    const query = params.toString();
    return query ? `/blogs?${query}` : "/blogs";
}