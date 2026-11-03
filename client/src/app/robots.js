export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yougotravel.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/admin/*", "/ytc-admin/", "/ytc-admin/*"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

