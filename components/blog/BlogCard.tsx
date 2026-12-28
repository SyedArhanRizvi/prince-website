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
      className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-(--color-border) bg-(--color-background) transition hover:shadow-lg ${
        featured ? "md:flex-row" : ""
      }`}
    >
      <div
        className={`relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-(--color-surface) ${
          featured ? "md:aspect-auto md:min-h-80 md:w-1/2 xl:w-3/5" : ""
        }`}
      >
        <Image
          src={blog.bannerImagePath}
          alt={blog.bannerImageAlt}
          fill
          priority={featured}
          sizes={
            featured
              ? "(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
              : "(min-width: 1280px) 330px, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div
        className={`flex min-w-0 flex-1 flex-col p-4 sm:p-5 ${
          featured ? "md:justify-center md:p-6 xl:p-8" : ""
        }`}
      >
        <p className="text-[11px] font-semibold uppercase tracking-wide text-(--color-bronze) sm:text-xs">
          {blog.category}
        </p>

      <h2 className="mt-2! mb-0! line-clamp-3 break-words text-[29px]! leading-[1.35]! lg:text-[32px]! lg:leading-[1.2]!">
  {/* after:inset-0 makes the whole card clickable */}
  <Link
    href={`/${blog.slug}`}
    target="_blank"
    className="text-[length:inherit]! leading-[inherit]! after:absolute after:inset-0"
  >
    {blog.title}
  </Link>
</h2>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed">
          {blog.excerpt}
        </p>

        <p className="mt-auto pt-4 text-[11px] text-(--color-muted) sm:text-xs">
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