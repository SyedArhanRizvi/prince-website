// Client components bhi ise import karte hain, isliye yahan blog data import mat karna.
import type { Category } from "@/public/blogs/blogs";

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

export type SortOrder = "newest" | "oldest";

export const sortOptions: { value: SortOrder; label: string }[] = [
    { value: "newest", label: "Newest first" },
    { value: "oldest", label: "Oldest first" },
];

export const categoryToSlug = (category: Category) =>
    category.toLowerCase().replace(/\s+/g, "-");

/** "sofa-repair,new-bed" -> ["Sofa Repair", "New Bed"] */
export function parseCategories(value?: string): Category[] {
    const slugs = typeof value === "string" ? value.split(",") : [];
    return categories.filter((c) => slugs.includes(categoryToSlug(c)));
}

export const toggleCategory = (list: Category[], category: Category) =>
    list.includes(category)
        ? list.filter((c) => c !== category)
        : [...list, category];

export function blogsHref({
    selected = [],
    q,
    sort,
    page,
}: { selected?: Category[]; q?: string; sort?: SortOrder; page?: number } = {}) {
    const params = new URLSearchParams();
    if (selected.length) params.set("category", selected.map(categoryToSlug).join(","));
    if (q) params.set("q", q);
    if (sort === "oldest") params.set("sort", sort);
    if (page && page > 1) params.set("page", String(page));
    const query = params.toString();
    return query ? `/blogs?${query}` : "/blogs";
}