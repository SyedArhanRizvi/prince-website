import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import BlogCard from "@/components/blog/BlogCard";
import BlogSidebar from "@/components/blog/BlogSidebar";
import MobileFilters from "@/components/blog/MobileFilters";
import { POSTS_PER_PAGE, getPublishedBlogs, searchBlogs } from "@/lib/blog-utils";
import {
  blogsHref,
  categoryToSlug,
  parseCategories,
  type SortOrder,
} from "@/lib/blog-filters";
import type { Category } from "@/public/blogs/blogs";

type Props = {
  searchParams: Promise<{ category?: string; q?: string; sort?: string; page?: string }>;
};

async function readParams(searchParams: Props["searchParams"]) {
  const params = await searchParams;
  const sort: SortOrder = params.sort === "oldest" ? "oldest" : "newest";
  return {
    selected: parseCategories(params.category),
    sort,
    q: typeof params.q === "string" ? params.q.trim() : "",
    page: Math.max(1, Math.floor(Number(params.page)) || 1),
  };
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { selected, sort, q, page } = await readParams(searchParams);
  const category = selected.length === 1 ? selected[0] : undefined;
  const base = category
    ? `${category} Blogs & Guides`
    : "Furniture Repair & Care Blogs";

  return {
    title: page > 1 ? `${base} - Page ${page}` : base,
    description: category
      ? `Tips, cost guides and expert advice on ${category.toLowerCase()}.`
      : "Tips, cost guides and care advice for sofa, bed, recliner and chair repair.",
    alternates: { canonical: blogsHref({ selected: category ? [category] : [], page }) },
    // keep search, multi-filter and re-sorted pages out of Google's index
    robots:
      q || selected.length > 1 || sort === "oldest"
        ? { index: false, follow: true }
        : undefined,
  };
}

export default function BlogsPage({ searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-(--color-background) py-20">
          <div className="mx-auto max-w-7xl px-4 py-12">
            <p className="text-sm">Loading blogs...</p>
          </div>
        </main>
      }
    >
      <BlogsContent searchParams={searchParams} />
    </Suspense>
  );
}

async function BlogsContent({ searchParams }: Props) {
  const { selected, sort, q, page: requestedPage } = await readParams(searchParams);
  const category = selected.length === 1 ? selected[0] : undefined;
  const isFiltered = selected.length > 0 || q !== "";

  const searched = searchBlogs(getPublishedBlogs(sort), q);
  const results = selected.length
    ? searched.filter((b) => selected.includes(b.category))
    : searched;

  const counts: Partial<Record<Category, number>> = {};
  for (const b of searched) counts[b.category] = (counts[b.category] ?? 0) + 1;

  // show the featured post only on the default view
  const featured =
    !isFiltered && sort === "newest" ? results.find((b) => b.featured) : undefined;
  const list = featured ? results.filter((b) => b !== featured) : results;

  const totalPages = Math.max(1, Math.ceil(list.length / POSTS_PER_PAGE));
  const page = Math.min(requestedPage, totalPages);
  const posts = list.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  const pageLink =
    "rounded-full border border-(--color-border) px-4 py-2 text-(--color-heading) transition hover:border-(--color-bronze)";

  return (
    <main className="min-h-screen bg-(--color-background) py-20">
      <header className="bg-linear-to-br from-(--color-heading) via-(--color-heading) to-(--color-bronze)">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-(--color-surface)">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            {" / "}
            <span aria-current="page">Blogs</span>
          </nav>

          <h1 className="mt-4 text-4xl text-(--color-background)! md:text-6xl">
            {category ? `${category} Blogs` : "Furniture Repair & Care Blogs"}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-(--color-surface)">
            Repair or replace? What will it cost? How do you care for your
            furniture? Find the answers here.
          </p>

          <form
            action="/blogs"
            role="search"
            className="mt-6 flex max-w-md gap-2"
          >
            {selected.length > 0 && (
              <input
                type="hidden"
                name="category"
                value={selected.map(categoryToSlug).join(",")}
              />
            )}
            {sort === "oldest" && <input type="hidden" name="sort" value={sort} />}
            <input
              key={q}
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Search blogs..."
              aria-label="Search blogs"
              className="w-full min-w-0 rounded-full border border-(--color-border) bg-(--color-background) px-4 py-2 text-(--color-heading) outline-none placeholder:text-(--color-muted) focus:border-(--color-bronze)"
            />
            <button className="rounded-full bg-(--color-bronze) px-5 py-2 text-sm font-medium text-(--color-button-text) transition hover:bg-(--color-olive)">
              Search
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-8">
        <BlogSidebar selected={selected} sort={sort} q={q} counts={counts} />

        <div className="space-y-8">
        <p className="text-sm">
          {results.length} {results.length === 1 ? "article" : "articles"}
        </p>

        {featured && page === 1 && (
          <section aria-label="Featured blog">
            <BlogCard blog={featured} featured />
          </section>
        )}

        {posts.length > 0 && (
          <section
            aria-label="Blog list"
            className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
          >
            {posts.map((blog) => (
              <BlogCard key={blog.slug} blog={blog} />
            ))}
          </section>
        )}

        {results.length === 0 && (
          <div className="rounded-2xl border border-dashed border-(--color-border) p-12 text-center">
            <p className="font-semibold text-(--color-heading)">
              {isFiltered
                ? "No blogs found"
                : "Blogs are coming soon"}
            </p>
            {isFiltered && (
              <Link
                href="/blogs"
                className="mt-3 inline-block text-sm text-(--color-bronze) underline"
              >
                View all blogs
              </Link>
            )}
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="flex items-center justify-center gap-4 text-sm"
          >
            {page > 1 && (
              <Link
                href={blogsHref({ selected, q, sort, page: page - 1 })}
                className={pageLink}
              >
                Previous
              </Link>
            )}
            <span>
              Page {page} of {totalPages}
            </span>
            {page < totalPages && (
              <Link
                href={blogsHref({ selected, q, sort, page: page + 1 })}
                className={pageLink}
              >
                Next
              </Link>
            )}
          </nav>
        )}
        </div>
      </div>

      <MobileFilters selected={selected} sort={sort} q={q} counts={counts} />
    </main>
  );
}