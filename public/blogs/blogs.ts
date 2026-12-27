export type Category =
    | "Sofa Repair"
    | "New Sofa"
    | "Bed Repair"
    | "New Bed"
    | "Recliner Repair"
    | "New Recliner"
    | "High-Back Chair"
    | "Dining Chair"
    | "Sofa Cum Bed"
    | "Furniture Care Guide";

export interface BlogFaq {
    question: string;
    answer: string;
}

export interface Blog {
    slug: string;                 // URL: /blogs/sofa-fabric-change-cost-guide
    title: string;                // H1
    excerpt: string;              // listing card + short summary
    content: string;              // markdown/HTML content
    bannerImagePath: string;
    bannerImageAlt: string;

    category: Category;
    tags: string[];
    author: "Amaan Rizvi";
    publishedAt: string;          // "2026-12-27"
    updatedAt?: string;
    readingTime?: number;         // minutes, ya content se auto-calculate
    featured?: boolean;

    metaTitle: string;
    metaDescription: string;
    metaKeywords: string[];

    faqs?: BlogFaq[];
    relatedServiceSlug?: [string, string, string];  // jaise "sofa-repair" — blog se service page link
    status: "published" | "draft";
}

const blogs: Blog[] = [];

export default blogs;