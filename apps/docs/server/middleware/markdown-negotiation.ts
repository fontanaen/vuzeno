import { queryCollection } from "@nuxt/content/server";

function appendVaryAccept(event: Parameters<typeof setHeader>[0]) {
  const existing = getResponseHeader(event, "vary");

  if (!existing) {
    setHeader(event, "Vary", "Accept");
    return;
  }

  const tokens = String(existing)
    .split(",")
    .map((token) => token.trim().toLowerCase());

  if (!tokens.includes("accept")) {
    setHeader(event, "Vary", `${existing}, Accept`);
  }
}

/**
 * The Worker runs before static assets on /docs, and Nitro only forwards files with an
 * extension to ASSETS. Without this, every page view is a full render, which exceeds the
 * Worker CPU limit (error 1102).
 */
async function fetchPrerenderedPage(event: Parameters<typeof setHeader>[0]) {
  const { env, request } = event.context.cloudflare ?? {};

  // In dev, ASSETS points to the last build, if any.
  if (import.meta.dev || !env?.ASSETS) {
    return;
  }

  const asset: Response = await env.ASSETS.fetch(request);

  // Anything else is left to the app: redirects (trailing slash) and unknown pages.
  if (!asset.ok && asset.status !== 304) {
    return;
  }

  // Set on the response itself: h3 lets its headers replace those already on the event.
  const response = new Response(asset.body, asset);
  response.headers.append("Vary", "Accept");
  return response;
}

export default defineEventHandler(async (event) => {
  if (event.method !== "GET" && event.method !== "HEAD") {
    return;
  }

  const path = getRequestURL(event).pathname;

  if (!path.startsWith("/docs") || path.startsWith("/raw")) {
    return;
  }

  // Every representation of these URLs depends on Accept, rendered pages and errors included.
  appendVaryAccept(event);

  const accept = getRequestHeader(event, "accept");

  if (!acceptsMarkdown(accept)) {
    return fetchPrerenderedPage(event);
  }

  const page = await queryCollection(event, "content").path(path).first();

  if (!page?.rawbody) {
    return fetchPrerenderedPage(event);
  }

  setHeader(event, "Content-Type", "text/markdown; charset=utf-8");
  setHeader(event, "Content-Signal", CONTENT_SIGNAL);
  setHeader(event, "Link", `</raw${path}.md>; rel="alternate"; type="text/markdown"`);

  return page.rawbody;
});
