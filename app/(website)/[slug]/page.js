import ServicePage from "@/features/services/page/ServicePage";
import BlogDetails from "@/components/blog/BlogDetails";
import { servicePageData } from "@/public/data/services";
import blogs from "@/public/blogs/blogs";
import { buildMetadata, SERVICE_SEO, serviceSchema, SITE_URL } from "@/lib/seo";
import { notFound } from "next/navigation";

const published = blogs
    .filter((b) => b.status === "published")
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const findService = (slug) => servicePageData.find((s) => s.slug === slug);
const findBlog = (slug) => published.find((b) => b.slug === slug);

const toSummary = (b) => ({
    slug: b.slug,
    title: b.title,
    excerpt: b.excerpt,
    category: b.category,
    publishedAt: b.publishedAt,
    bannerImagePath: b.bannerImagePath,
    bannerImageAlt: b.bannerImageAlt,
});

// Generate all service and blog URLs at build time
export function generateStaticParams() {
    return [...servicePageData, ...published].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;

    // 1. service: per-service title, description, keywords, canonical and social tags
    if (findService(slug)) {
        const seo = SERVICE_SEO[slug];
        if (!seo) return {};
        return buildMetadata({
            title: seo.title,
            description: seo.description,
            path: `/${slug}`,
            keywords: seo.keywords,
        });
    }

    // 2. blog
    const blog = findBlog(slug);
    if (!blog) return {};

    return {
        title: blog.metaTitle,
        description: blog.metaDescription,
        keywords: blog.metaKeywords,
        authors: [{ name: blog.author }],
        alternates: { canonical: `/${slug}` },
        openGraph: {
            type: "article",
            url: `/${slug}`,
            title: blog.metaTitle,
            description: blog.metaDescription,
            publishedTime: blog.publishedAt,
            modifiedTime: blog.updatedAt ?? blog.publishedAt,
            authors: [blog.author],
            tags: blog.tags,
            images: [{ url: blog.bannerImagePath, alt: blog.bannerImageAlt }],
        },
        twitter: {
            card: "summary_large_image",
            title: blog.metaTitle,
            description: blog.metaDescription,
            images: [blog.bannerImagePath],
        },
    };
}

export default async function Page({ params }) {
    const { slug } = await params;

    // 1. service
    const service = findService(slug);
    if (service) {
        return (
            <>
                {/* Source-only structured data; nothing renders in the UI */}
                {serviceSchema(slug, service.faq?.faqs).map((schema, i) => (
                    <script
                        key={i}
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
                        }}
                    />
                ))}
                <ServicePage data={service} />
            </>
        );
    }

    // 2. blog
    const blog = findBlog(slug);
    // 3. 404
    if (!blog) notFound();

    // same category aur common tags wale pehle
    const score = (b) =>
        (b.category === blog.category ? 10 : 0) +
        b.tags.filter((t) => blog.tags.includes(t)).length;

    const others = published.filter((b) => b.slug !== slug);
    const related = [...others].sort((a, b) => score(b) - score(a)).slice(0, 3);
    const latest = others.filter((b) => !related.includes(b)).slice(0, 3);

    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: blog.title,
            description: blog.metaDescription,
            image: `${SITE_URL}${blog.bannerImagePath}`,
            datePublished: blog.publishedAt,
            dateModified: blog.updatedAt ?? blog.publishedAt,
            author: { "@type": "Person", name: blog.author },
            publisher: {
                "@type": "Organization",
                name: "Comfortify",
                logo: {
                    "@type": "ImageObject",
                    url: `${SITE_URL}/logo2/craftify-white-logo.png`,
                },
            },
            mainEntityOfPage: `${SITE_URL}/${slug}`,
            articleSection: blog.category,
            keywords: blog.metaKeywords.join(", "),
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE_URL}/blogs` },
                { "@type": "ListItem", position: 3, name: blog.title, item: `${SITE_URL}/${slug}` },
            ],
        },
        ...(blog.faqs?.length
            ? [
                  {
                      "@context": "https://schema.org",
                      "@type": "FAQPage",
                      mainEntity: blog.faqs.map((f) => ({
                          "@type": "Question",
                          name: f.question,
                          acceptedAnswer: { "@type": "Answer", text: f.answer },
                      })),
                  },
              ]
            : []),
    ];

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
            />
            <BlogDetails blog={blog} related={related.map(toSummary)} latest={latest.map(toSummary)} />
        </>
    );
}