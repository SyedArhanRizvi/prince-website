import Link from "next/link";
import type { Category } from "@/public/blogs/blogs";
import {
    blogsHref,
    categories,
    sortOptions,
    toggleCategory,
    type SortOrder,
} from "@/lib/blog-filters";

type Props = {
    selected: Category[];
    sort: SortOrder;
    q: string;
    counts: Partial<Record<Category, number>>;
};

function Box({ checked, round = false }: { checked: boolean; round?: boolean }) {
    return (
        <span
            aria-hidden
            className={`flex size-4 shrink-0 items-center justify-center border text-[10px] ${
                round ? "rounded-full" : "rounded"
            } ${
                checked
                    ? "border-(--color-button) bg-(--color-button) text-(--color-button-text)"
                    : "border-(--color-muted)"
            }`}
        >
            {checked ? "✓" : ""}
        </span>
    );
}

export default function BlogSidebar({ selected, sort, q, counts }: Props) {
    const row =
        "flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm transition hover:bg-(--color-surface)";

    return (
        <aside
            aria-label="Blog filters"
            className="hidden max-h-[calc(100vh-3rem)] overflow-y-auto rounded-2xl border border-(--color-border) p-4 lg:sticky lg:top-6 lg:block lg:self-start"
        >
            <div className="flex items-center justify-between">
                <h2 className="text-2xl">Filters</h2>
                {(selected.length > 0 || sort !== "newest") && (
                    <Link href={blogsHref({ q })} scroll={false} className="text-sm text-(--color-bronze) underline">
                        Clear all
                    </Link>
                )}
            </div>

            <h3 className="mt-4 border-t border-(--color-border) pt-4 text-lg">Sort by date</h3>
            <ul className="mt-2">
                {sortOptions.map((o) => (
                    <li key={o.value}>
                        <Link
                            href={blogsHref({ selected, q, sort: o.value })}
                            scroll={false}
                            aria-current={sort === o.value ? "true" : undefined}
                            className={row}
                        >
                            <Box checked={sort === o.value} round />
                            {o.label}
                        </Link>
                    </li>
                ))}
            </ul>

            <h3 className="mt-4 border-t border-(--color-border) pt-4 text-lg">Categories</h3>
            <ul className="mt-2">
                {categories.map((c) => (
                    <li key={c}>
                        <Link
                            href={blogsHref({ selected: toggleCategory(selected, c), q, sort })}
                            scroll={false}
                            aria-current={selected.includes(c) ? "true" : undefined}
                            className={row}
                        >
                            <Box checked={selected.includes(c)} />
                            <span className="flex-1">{c}</span>
                            <span className="text-xs text-(--color-muted)">{counts[c] ?? 0}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </aside>
    );
}