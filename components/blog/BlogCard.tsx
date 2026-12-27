import Image from "next/image";
import Link from "next/link";
import type { Blog } from "@/public/blogs/blogs";
import { formatDate, getReadingTime } from "@/lib/blog-utils";

export default function BlogCard({
  blog,
  featured = false,
}: {
  blog: Blog;
  featured?: boolean;
}) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-(--color-border) bg-(--color-background) transition hover:shadow-lg ${
        featured ? "md:flex-row" : ""
      }`}
    >
      <div
        className={`relative aspect-[16/10] bg-(--color-surface) ${
          featured ? "md:aspect-auto md:min-h-80 md:w-3/5" : ""
        }`}
      >
        <Image
          src={blog.bannerImagePath}
          alt={blog.bannerImageAlt}
          fill
          priority={featured}
          sizes={
            featured
              ? "(min-width: 768px) 60vw, 100vw"
              : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div
        className={`flex flex-1 flex-col p-5 ${
          featured ? "md:justify-center md:p-8" : ""
        }`}
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-(--color-bronze)">
          {blog.category}
        </p>

        <h2 className={`mt-2 ${featured ? "text-3xl md:text-4xl" : "text-xl"}`}>
          {/* after:inset-0 makes the whole card clickable */}
          <Link
            href={`/${blog.slug}`}
            target="_blank"
            className="after:absolute after:inset-0"
          >
            {blog.title}
          </Link>
        </h2>

        <p className="mt-2 line-clamp-3 text-sm">{blog.excerpt}</p>

        <p className="mt-auto pt-4 text-xs text-(--color-muted)">
          {blog.author} ·{" "}
          <time dateTime={blog.publishedAt}>
            {formatDate(blog.publishedAt)}
          </time>{" "}
          · {getReadingTime(blog)} min read
        </p>
      </div>
    </article>
  );
}
