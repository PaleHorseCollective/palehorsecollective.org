/*
  /products/<slug> is a rewrite to the shared product.html (see _redirects).
  This fills the product-seo block from products.json so the HTML already
  names the right tee. It does not touch checkout or the webhook.
*/

const ORIGIN = "https://palehorsecollective.org";
const START = "<!-- product-seo -->";
const END = "<!-- /product-seo -->";

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function block(title, description, url, image) {
  return [
    START,
    "<title>" + esc(title) + "</title>",
    '<meta name="description" content="' + esc(description) + '">',
    '<link rel="canonical" href="' + esc(url) + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Pale Horse Collective">',
    '<meta property="og:title" content="' + esc(title) + '">',
    '<meta property="og:description" content="' + esc(description) + '">',
    '<meta property="og:url" content="' + esc(url) + '">',
    '<meta property="og:image" content="' + esc(image) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + esc(title) + '">',
    '<meta name="twitter:description" content="' + esc(description) + '">',
    '<meta name="twitter:image" content="' + esc(image) + '">',
    END,
  ].join("\n");
}

export default async (request, context) => {
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const match = url.pathname.match(/^\/products\/([^/]+)\/?$/);
  if (!match) return;

  const response = await context.next();
  const type = response.headers.get("content-type") || "";
  if (!response.ok || !type.includes("text/html")) return response;

  let catalog;
  try {
    const catalogRes = await fetch(new URL("/products.json", url.origin));
    if (!catalogRes.ok) return response;
    catalog = await catalogRes.json();
  } catch (_err) {
    return response;
  }

  const slug = decodeURIComponent(match[1]);
  const product = (catalog.products || []).find((item) => item.slug === slug && item.status !== "hidden");
  if (!product) return response;

  const html = await response.text();
  const start = html.indexOf(START);
  const end = html.indexOf(END);
  if (start < 0 || end < start) {
    const headers = new Headers(response.headers);
    headers.delete("content-length");
    return new Response(html, { status: response.status, headers });
  }

  const imagePath = product.images && product.images[0] && product.images[0].src
    ? product.images[0].src
    : "/assets/brand/share-card.png";
  const image = imagePath.startsWith("http") ? imagePath : ORIGIN + imagePath;
  const pageUrl = ORIGIN + "/products/" + product.slug;
  const title = product.name + " | Pale Horse Collective";
  const description = product.blurb;
  const next = html.slice(0, start) + block(title, description, pageUrl, image) + html.slice(end + END.length);

  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  headers.delete("etag");
  return new Response(next, { status: response.status, headers });
};

export const config = {
  path: "/products/*",
  onError: "bypass",
};
