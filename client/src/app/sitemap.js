export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yougotravel.com";

  // Core static marketing and informational pages
  const staticRoutes = [
    "",
    "/about",
    "/destinations",
    "/packages",
    "/tours",
    "/tours/domestic",
    "/tours/international",
    "/cabs",
    "/hotels-flights",
    "/reviews",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route.startsWith("/tours") || route.startsWith("/destinations") ? 0.8 : 0.6,
  }));

  // Fetch dynamic packages and destinations if API is accessible
  let dynamicRoutes = [];
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    const [toursRes, destsRes] = await Promise.all([
      fetch(`${apiUrl}/packages?limit=100`, { next: { revalidate: 3600 } }).then((r) => r.json()).catch(() => null),
      fetch(`${apiUrl}/destinations?limit=100`, { next: { revalidate: 3600 } }).then((r) => r.json()).catch(() => null),
    ]);

    if (toursRes?.success && Array.isArray(toursRes.data?.packages)) {
      const tourUrls = toursRes.data.packages
        .filter((p) => p.slug)
        .map((p) => ({
          url: `${baseUrl}/packages/${p.slug}`,
          lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
          changeFrequency: "weekly",
          priority: 0.7,
        }));
      dynamicRoutes = dynamicRoutes.concat(tourUrls);
    }

    if (destsRes?.success && Array.isArray(destsRes.data?.destinations)) {
      const destUrls = destsRes.data.destinations
        .filter((d) => d.slug)
        .map((d) => ({
          url: `${baseUrl}/destinations/${d.slug}`,
          lastModified: d.updatedAt ? new Date(d.updatedAt) : new Date(),
          changeFrequency: "weekly",
          priority: 0.7,
        }));
      dynamicRoutes = dynamicRoutes.concat(destUrls);
    }
  } catch {
    // If backend is not reached during build, static routes provide 100% crawl coverage
  }

  return [...staticRoutes, ...dynamicRoutes];
}

