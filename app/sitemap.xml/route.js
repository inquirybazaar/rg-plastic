import { connect } from "@/Database/db";
import { products } from "@/data/data";
import Blog from "@/models/blog";

const siteUrl = "https://plasticprocessingmachine.com";

function escapeXml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

function createUrlEntry(path, lastModified) {
    const location = escapeXml(new URL(path, siteUrl).toString());
    const lastmod = lastModified
        ? `<lastmod>${new Date(lastModified).toISOString()}</lastmod>`
        : "";

    return `<url><loc>${location}</loc>${lastmod}</url>`;
}

export async function GET() {
    await connect();

    const blogs = await Blog.find({ permalink: { $exists: true, $ne: "" } })
        .select("permalink updatedAt date")
        .lean();

    const staticPaths = [
        "/",
        "/about",
        "/contact",
        "/products",
        "/blogs",
        "/sitemap",
        "/terms-conditions",
        "/privacy-policy",
    ];

    const entries = [
        ...staticPaths.map((path) => createUrlEntry(path)),
        ...products
            .filter((product) => product.slug)
            .map((product) =>
                createUrlEntry(`/products/${encodeURIComponent(product.slug)}`),
            ),
        ...blogs.map((blog) =>
            createUrlEntry(
                `/blogs/${encodeURIComponent(blog.permalink)}`,
                blog.updatedAt || blog.date,
            ),
        ),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join("")}</urlset>`;

    return new Response(xml, {
        headers: {
            "Content-Type": "application/xml; charset=utf-8",
        },
    });
}