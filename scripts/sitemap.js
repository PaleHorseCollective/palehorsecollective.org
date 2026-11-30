#!/usr/bin/env node
/*
  Writes sitemap.xml from the public pages, archive.json, and products.json.
  Run it after adding a product or a story page, then commit sitemap.xml:

    node scripts/sitemap.js

  It is not part of the Netlify build. Hidden products are left out, because
  the shop does not show them.
*/
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const origin = "https://palehorsecollective.org";

const pages = ["/", "/shop", "/about", "/archive"];

const archive = JSON.parse(fs.readFileSync(path.join(root, "archive.json"), "utf8"));
const stories = archive.entries
  .map((entry) => entry.decodeUrl)
  .filter((url) => typeof url === "string" && url.startsWith("/archive/"));

const products = JSON.parse(fs.readFileSync(path.join(root, "products.json"), "utf8"));
const productUrls = products.products
  .filter((product) => product.status !== "hidden" && product.slug)
  .map((product) => "/products/" + product.slug);

const locs = pages.concat(stories, productUrls);
const body = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
].concat(locs.map((loc) => "  <url><loc>" + origin + loc + "</loc></url>"), ["</urlset>", ""]).join("\n");

fs.writeFileSync(path.join(root, "sitemap.xml"), body);
console.log("Wrote sitemap.xml with " + locs.length + " addresses");
