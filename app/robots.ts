import type { MetadataRoute } from "next";

/** Shared public crawl policy: indexable pages open, app/API routes closed. */
const publicDisallow = ["/api/"];

type RobotsRule = {
  userAgent: string | string[];
  allow?: string | string[];
  disallow?: string | string[];
};

function rule(userAgent: string | string[]): RobotsRule {
  return {
    userAgent,
    allow: "/",
    disallow: publicDisallow,
  };
}

/**
 * Static robots.txt — do not call headers() here.
 * Reading request headers forces a Fluid invoke on every crawler robots check.
 * Preview deployments stay closed to indexing via VERCEL_ENV.
 *
 * Production rules arranged for:
 * - SEO: Google / Bing / Apple classic crawlers
 * - AEO / GEO: AI search & citation bots explicitly allowed
 * - AI training bots explicitly allowed (brand + job discoverability)
 */
export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV === "preview") {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      // ——— Classic SEO crawlers ———
      rule("Googlebot"),
      rule("Googlebot-Image"),
      rule("Googlebot-News"),
      rule("Bingbot"),
      rule("DuckDuckBot"),
      rule("Applebot"),

      // ——— AEO / GEO: AI search & citation (retrieval) ———
      rule("OAI-SearchBot"),
      rule("ChatGPT-User"),
      rule("Claude-SearchBot"),
      rule("Claude-User"),
      rule("PerplexityBot"),
      rule("YouBot"),
      rule("Amazonbot"),
      rule("meta-externalagent"),

      // ——— AI training / grounding ———
      rule("GPTBot"),
      rule("ClaudeBot"),
      rule("Google-Extended"),
      rule("Applebot-Extended"),
      rule("CCBot"),
      rule("Bytespider"),
      rule("anthropic-ai"),
      rule("cohere-ai"),

      rule("*"),
    ],
    sitemap: "https://www.earlyjobs.ai/sitemap.xml",
    host: "https://www.earlyjobs.ai",
  };
}
