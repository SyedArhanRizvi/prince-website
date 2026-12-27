"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
    FaCheck,
    FaFacebookF,
    FaInstagram,
    FaLink,
    FaLinkedinIn,
    FaPhone,
    FaShareNodes,
    FaWhatsapp,
    FaXTwitter,
} from "react-icons/fa6";
import type { Blog } from "@/public/blogs/blogs";

/* ---------- apni asli details yahan daalein ---------- */
const CONTACT = {
    phone: "+916398555038",
    whatsapp: "916398555038", // country code ke saath, bina + ke
    instagram: "https://www.instagram.com/visit_comfortify.in/",
    facebook: "https://www.facebook.com/share/1KmrvdWeNB/",
};

export type BlogSummary = Pick<
    Blog,
    "slug" | "title" | "excerpt" | "category" | "publishedAt" | "bannerImagePath" | "bannerImageAlt"
>;

type Props = {
    blog: Blog;
    related: BlogSummary[];
    latest: BlogSummary[];
};

const formatDate = (date: string) =>
    new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    }).format(new Date(date));

const box = "rounded-2xl border border-(--color-border) p-5";
const field =
    "w-full rounded-lg border border-(--color-border) bg-(--color-background) px-3 py-2 text-sm text-(--color-heading) outline-none focus:border-(--color-bronze)";
const button =
    "rounded-full border border-(--color-border) px-4 py-2 text-center text-sm text-(--color-heading) transition hover:border-(--color-bronze)";

/* brand colors */
const contactLinks = [
    { label: "Call", href: `tel:${CONTACT.phone}`, Icon: FaPhone, color: "bg-(--color-button)" },
    { label: "WhatsApp", href: `https://wa.me/${CONTACT.whatsapp}`, Icon: FaWhatsapp, color: "bg-[#25D366]" },
    {
        label: "Instagram",
        href: CONTACT.instagram,
        Icon: FaInstagram,
        color: "bg-linear-to-tr from-[#F58529] via-[#DD2A7B] to-[#515BD4]",
    },
    { label: "Facebook", href: CONTACT.facebook, Icon: FaFacebookF, color: "bg-[#1877F2]" },
];

/* content HTML ki styling */
const prose = [
    "leading-8 wrap-break-word",
    "[&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-3xl",
    "[&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-2xl",
    "[&_p]:mb-4",
    "[&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6",
    "[&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6",
    "[&_a]:text-(--color-bronze) [&_a]:underline",
    "[&_img]:my-4 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl",
    "[&_table]:mb-4 [&_table]:block [&_table]:overflow-x-auto",
    "[&_td]:border [&_td]:border-(--color-border) [&_td]:px-3 [&_td]:py-2",
    "[&_th]:border [&_th]:border-(--color-border) [&_th]:px-3 [&_th]:py-2",
].join(" ");

function EnquiryForm({ title }: { title: string }) {
    // form bharte hi WhatsApp par message ready ho jata hai
    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const text = [
            "New enquiry",
            `Name: ${data.get("name")}`,
            `Phone: ${data.get("phone")}`,
            `Message: ${data.get("message") || "-"}`,
            `Blog: ${title}`,
        ].join("\n");
        window.open(
            `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`,
            "_blank",
            "noopener,noreferrer",
        );
    };

    return (
        <form onSubmit={submit} className={`${box} space-y-3 bg-(--color-surface)`}>
            <h2 className="text-2xl">Get a free quote</h2>
            <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
            <input
                name="phone"
                type="tel"
                required
                pattern="[0-9+ ]{10,15}"
                placeholder="Phone number"
                aria-label="Phone number"
                className={field}
            />
            <textarea name="message" rows={3} placeholder="How can we help?" aria-label="Message" className={field} />
            <button className="w-full rounded-full bg-(--color-button) py-2.5 text-sm font-medium text-(--color-button-text) transition hover:bg-(--color-button-hover)">
                Send on WhatsApp
            </button>
        </form>
    );
}

function ShareBar({ title }: { title: string }) {
    const [url, setUrl] = useState("");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        setUrl(window.location.href);
    }, []);

    const u = encodeURIComponent(url);
    const t = encodeURIComponent(title);
    const links = [
        { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, Icon: FaWhatsapp, color: "bg-[#25D366]" },
        { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, Icon: FaFacebookF, color: "bg-[#1877F2]" },
        { label: "X", href: `https://twitter.com/intent/tweet?text=${t}&url=${u}`, Icon: FaXTwitter, color: "bg-black" },
        { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, Icon: FaLinkedinIn, color: "bg-[#0A66C2]" },
    ];

    const iconButton =
        "flex size-11 items-center justify-center rounded-full text-white transition hover:-translate-y-0.5 hover:shadow-md";

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.prompt("Copy this link:", url);
        }
    };

    // Instagram aur baaki apps phone ke share menu se milte hain
    const more = async () => {
        if (!navigator.share) return copy();
        try {
            await navigator.share({ title, url });
        } catch {
            // user ne share menu band kar diya
        }
    };

    return (
        <div className="mt-8 border-y border-(--color-border) py-5">
            <p className="mb-3 font-semibold text-(--color-heading)">Share this article</p>
            <div className="flex flex-wrap gap-3">
                {links.map(({ label, href, Icon, color }) => (
                    <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Share on ${label}`}
                        title={label}
                        className={`${iconButton} ${color}`}
                    >
                        <Icon aria-hidden className="size-5" />
                    </a>
                ))}
                <button
                    type="button"
                    onClick={copy}
                    aria-label={copied ? "Link copied" : "Copy link"}
                    title={copied ? "Link copied" : "Copy link"}
                    className={`${iconButton} bg-(--color-button)`}
                >
                    {copied ? <FaCheck aria-hidden className="size-5" /> : <FaLink aria-hidden className="size-5" />}
                </button>
                <button
                    type="button"
                    onClick={more}
                    aria-label="More share options"
                    title="Instagram and more"
                    className={`${iconButton} bg-(--color-bronze)`}
                >
                    <FaShareNodes aria-hidden className="size-5" />
                </button>
            </div>
        </div>
    );
}

export default function BlogDetails({ blog, related, latest }: Props) {
    return (
        <main className="min-h-screen bg-(--color-background)">
            {/* Header */}
            <header className="pt-20 bg-linear-to-br from-(--color-heading) via-(--color-heading) to-(--color-bronze) text-(--color-surface)">
                <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
                    <nav aria-label="Breadcrumb" className="text-sm">
                        <Link href="/" className="hover:underline">Home</Link>
                        {" / "}
                        <Link href="/blogs" className="hover:underline">Blogs</Link>
                    </nav>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-widest">{blog.category}</p>
                    <h1 className="mt-2 max-w-4xl text-3xl text-(--color-background)! sm:text-4xl md:text-5xl">
                        {blog.title}
                    </h1>
                    <p className="mt-4 text-sm">
                        By {blog.author} ·{" "}
                        <time dateTime={blog.publishedAt}>{formatDate(blog.publishedAt)}</time>
                        {blog.updatedAt && ` · Updated ${formatDate(blog.updatedAt)}`}
                        {blog.readingTime ? ` · ${blog.readingTime} min read` : ""}
                    </p>
                </div>
            </header>

            {/* mobile: content, form, related | lg: 2 column | xl: 3 column */}
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[minmax(0,1fr)_19rem] xl:grid-cols-[15rem_minmax(0,1fr)_19rem]">
                <article className="min-w-0 lg:col-start-1 lg:row-start-1 xl:col-start-2">
                    <div className="relative aspect-video overflow-hidden rounded-2xl bg-(--color-surface)">
                        <Image
                            src={blog.bannerImagePath}
                            alt={blog.bannerImageAlt}
                            fill
                            priority
                            sizes="(min-width: 1280px) 700px, (min-width: 1024px) 65vw, 100vw"
                            className="object-cover"
                        />
                    </div>

                    <p className="mt-6 text-lg text-(--color-heading)">{blog.excerpt}</p>

                    {/* content aapka apna HTML hai; user input yahan kabhi mat daalna */}
                    <div className={`mt-6 ${prose}`} dangerouslySetInnerHTML={{ __html: blog.content }} />

                    {blog.tags.length > 0 && (
                        <ul className="mt-6 flex flex-wrap gap-2">
                            {blog.tags.map((tag) => (
                                <li key={tag} className="rounded-full bg-(--color-surface) px-3 py-1 text-xs">#{tag}</li>
                            ))}
                        </ul>
                    )}

                    {blog.relatedServiceSlug && (
                        <div className="mt-8">
                            <h2 className="text-2xl">Related services</h2>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {blog.relatedServiceSlug.map((s) => (
                                    <Link key={s} href={`/${s}`} className={`${button} capitalize`}>
                                        {s.replace(/-/g, " ")}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    <ShareBar title={blog.title} />

                    {blog.faqs && blog.faqs.length > 0 && (
                        <section className="mt-8">
                            <h2 className="text-3xl">Frequently asked questions</h2>
                            <div className="mt-4 space-y-3">
                                {blog.faqs.map((f) => (
                                    <details key={f.question} className={box}>
                                        <summary className="cursor-pointer font-medium text-(--color-heading)">
                                            {f.question}
                                        </summary>
                                        <p className="mt-3 text-sm">{f.answer}</p>
                                    </details>
                                ))}
                            </div>
                        </section>
                    )}
                </article>

                {/* Right: enquiry + contact */}
                <aside className="space-y-4 lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1 lg:self-start xl:col-start-3">
                    <EnquiryForm title={blog.title} />
                    <div className={box}>
                        <h2 className="text-xl">Contact us</h2>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                            {contactLinks.map(({ label, href, Icon, color }) => (
                                <a
                                    key={label}
                                    href={href}
                                    {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                                    className={`flex items-center justify-center gap-2 rounded-full px-3 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:shadow-md ${color}`}
                                >
                                    <Icon aria-hidden className="size-4 shrink-0" />
                                    {label}
                                </a>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Left: related 3 blogs */}
                {related.length > 0 && (
                    <aside className="lg:col-start-1 lg:row-start-2 xl:sticky xl:top-6 xl:row-start-1 xl:self-start">
                        <h2 className="text-2xl">Related articles</h2>
                        <div className="mt-4 grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
                            {related.map((b) => (
                                <BlogTile key={b.slug} blog={b} />
                            ))}
                        </div>
                    </aside>
                )}
            </div>

            {/* Bottom: latest blogs */}
            {latest.length > 0 && (
                <section className="mx-auto max-w-7xl border-t border-(--color-border) px-4 py-10">
                    <div className="flex items-end justify-between gap-4">
                        <h2 className="text-3xl">Latest blogs</h2>
                        <Link href="/blogs" className="text-sm text-(--color-bronze) underline">View all</Link>
                    </div>
                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {latest.map((b) => (
                            <BlogTile key={b.slug} blog={b} />
                        ))}
                    </div>
                </section>
            )}
        </main>
    );
}

function BlogTile({ blog }: { blog: BlogSummary }) {
    return (
        <Link
            href={`/${blog.slug}`}
            className="group block overflow-hidden rounded-2xl border border-(--color-border) transition hover:shadow-lg"
        >
            <div className="relative aspect-[16/10] bg-(--color-surface)">
                <Image
                    src={blog.bannerImagePath}
                    alt={blog.bannerImageAlt}
                    fill
                    sizes="(min-width: 1280px) 400px, (min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                />
            </div>
            <div className="p-4">
                <p className="text-xs font-semibold uppercase text-(--color-bronze)">{blog.category}</p>
                <h3 className="mt-1 text-lg leading-snug">{blog.title}</h3>
                <p className="mt-2 text-xs text-(--color-muted)">{formatDate(blog.publishedAt)}</p>
            </div>
        </Link>
    );
}