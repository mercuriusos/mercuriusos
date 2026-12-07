#!/usr/bin/env node
/* Mercurius OS — static language pages.  Run:  node scripts/build.mjs
   -----------------------------------------------------------------------------
   index.html (Dutch, the site root) is the hand-written template. This script:
   1. renders <lang>/index.html for en, no, sv, da and fi with the
      copy from content.<lang>.js and the prices of that language's default
      currency (prices.js), so crawlers that don't run JavaScript get real
      HTML in every language (SEO);
   2. refreshes the template itself from content.js: the no-JS fallback text of
      every [data-c] element, the <head> tags and the Dutch JSON-LD, so they
      never drift;
   3. writes sitemap.xml (one entry per language, with hreflang alternates).
   Run it after every copy change in a content file, after changing prices.js
   and after editing index.html. No dependencies: plain Node (18+).
   The same rules live in main.js (renderContent, renderSeo, renderJsonLd,
   initRoi): change them together.
   ========================================================================== */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
// Production domain; the host redirects mercuriusos.com and http here (also in main.js, robots.txt and the template's <head>).
const SITE_URL = "https://www.mercuriusos.com/";
const DEFAULT_LANG = "nl";
const LANGS = {
  nl: { content: "content.js", global: "MERCURIOUS_CONTENT", intl: "nl-NL", name: "Nederlands" },
  en: { content: "content.en.js", global: "MERCURIOUS_CONTENT_EN", intl: "en-GB", name: "English" },
  no: { content: "content.no.js", global: "MERCURIOUS_CONTENT_NO", intl: "nb-NO", name: "Norsk" },
  sv: { content: "content.sv.js", global: "MERCURIOUS_CONTENT_SV", intl: "sv-SE", name: "Svenska" },
  da: { content: "content.da.js", global: "MERCURIOUS_CONTENT_DA", intl: "da-DK", name: "Dansk" },
  fi: { content: "content.fi.js", global: "MERCURIOUS_CONTENT_FI", intl: "fi-FI", name: "Suomi" },
};
const langPath = (lang) => (lang === DEFAULT_LANG ? "" : lang + "/");
const langUrl = (lang) => SITE_URL + langPath(lang);

/* Content and price files are browser scripts (window.X = {...}); run them in a sandbox. */
function loadGlobal(file, globalName) {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(join(ROOT, file), "utf8"), sandbox, { filename: file });
  const value = sandbox.window[globalName];
  if (!value) throw new Error(`${file} did not define window.${globalName}`);
  return value;
}
const dig = (obj, path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
const fill = (tpl, vars) => String(tpl || "").replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

const escText = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s) => escText(s).replace(/"/g, "&quot;");
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|#39|apos|nbsp);/gi, (m, e) => {
    const k = e.toLowerCase();
    if (k[0] === "#") return String.fromCodePoint(k[1] === "x" ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10));
    return { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " }[k];
  });
}

const PRICES = loadGlobal("prices.js", "MERCURIOUS_PRICES");
const CONTENT = Object.fromEntries(Object.entries(LANGS).map(([l, c]) => [l, loadGlobal(c.content, c.global)]));

/* chapters.js keeps a few labels of its own ([data-i18n]); read its I18N table. */
const I18N = (() => {
  const src = readFileSync(join(ROOT, "chapters.js"), "utf8");
  const m = /const I18N = (\{[\s\S]*?\n {2}\});/.exec(src);
  try { return m ? vm.runInNewContext(`(${m[1]})`) : {}; } catch { return {}; }
})();

function defaultCurrency(lang) {
  const c = (PRICES.defaultFor || {})[lang] || PRICES.fallback;
  return PRICES.currencies[c] ? c : Object.keys(PRICES.currencies)[0];
}

/* Formatting helpers for one language + currency (same output as main.js). */
function formatter(lang, code) {
  const loc = LANGS[lang].intl;
  const cur = PRICES.currencies[code];
  const num = (n, d = 0) => new Intl.NumberFormat(loc, { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
  const money = (n, plain) => {
    const v = plain && n < 10000 ? String(Math.round(n)) : num(Math.round(n));
    return (cur.format || "€{v}").replace("{v}", v);
  };
  const currencyName = (c) => {
    try {
      const name = new Intl.DisplayNames([loc], { type: "currency" }).of(c);
      if (name && name !== c) return name.charAt(0).toUpperCase() + name.slice(1);
    } catch { /* no ICU data: English fallback */ }
    return (PRICES.currencies[c].names || {}).en || c;
  };
  return { cur, num, money, currencyName };
}

/* schema.org graph for one language (mirrors renderJsonLd in main.js). */
function buildJsonLd(C, lang, code) {
  const pageUrl = langUrl(lang);
  const org = SITE_URL + "#organization";
  const amounts = PRICES.currencies[code].tiers || [];
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": org, name: "Mercurius OS", url: SITE_URL,
        logo: SITE_URL + "assets/logo.png", email: dig(C, "footer.email") || undefined },
      { "@type": "WebSite", "@id": SITE_URL + "#website", url: SITE_URL, name: "Mercurius OS",
        inLanguage: Object.keys(LANGS), publisher: { "@id": org } },
      { "@type": "SoftwareApplication", "@id": SITE_URL + "#software", name: "Mercurius OS", url: pageUrl,
        description: dig(C, "meta.description"), applicationCategory: "BusinessApplication",
        applicationSubCategory: "Social media management", operatingSystem: "Web", inLanguage: lang,
        image: SITE_URL + "assets/og-image.png", publisher: { "@id": org },
        offers: (dig(C, "pricing.tiers") || []).map((t, i) => ({
          "@type": "Offer", name: t.name + " — " + t.mode, description: t.audience,
          price: amounts[i] && amounts[i].yearly != null ? String(amounts[i].yearly) : undefined,
          priceCurrency: code, url: pageUrl + "#pricing" })) },
      { "@type": "FAQPage", "@id": pageUrl + "#faq", inLanguage: lang,
        mainEntity: (dig(C, "faq.items") || []).map((item) => ({
          "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) },
    ],
  };
}

/* Replace the text of the first element carrying `attr` (a leaf element). */
function setText(html, attr, text) {
  const re = new RegExp(`(<([a-z]+)[^>]*\\s${attr}[^>]*>)[^<]*(</\\2>)`);
  return html.replace(re, (m, open, tag, close) => open + escText(text) + close);
}

/* ROI calculator: pre-render the result for the sliders' default values in the
   page's currency (same formula as main.js §12), so the no-JS view is complete. */
function renderRoi(html, C, lang, code, f) {
  const R = C.roi;
  if (!R || !html.includes("data-roi")) return html;
  const rate = f.cur.rate;
  if (rate) {
    html = html.replace(/<input\b[^>]*\sdata-roi-input="rate"[^>]*>/, (tag) => tag
      .replace(/\smin="[^"]*"/, ` min="${rate.min}"`).replace(/\smax="[^"]*"/, ` max="${rate.max}"`)
      .replace(/\sstep="[^"]*"/, ` step="${rate.step}"`).replace(/\svalue="[^"]*"/, ` value="${rate.value}"`));
  }
  const v = {};
  for (const m of html.matchAll(/<input\b[^>]*\svalue="(\d+)"[^>]*\sdata-roi-input="(\w+)"/g)) v[m[2]] = Number(m[1]);
  const share = R.automation > 0 && R.automation <= 1 ? R.automation : 0.7;
  const manual = v.channels * v.posts * v.minutes / 60 * (52 / 12);
  const saved = manual * share;
  const money = Math.round(saved * v.rate / 10) * 10;
  const units = R.units || {};
  const unitH = units.hours || "{v} h";
  for (const k of Object.keys(v)) {
    const shown = k === "rate" ? f.money(v[k]) : f.num(v[k]);
    html = setText(html, `data-roi-out="${k}"`, units[k] ? fill(units[k], { v: shown }) : shown);
  }
  html = setText(html, "data-roi-money", f.money(Math.round(money / 10) * 10));
  html = setText(html, "data-roi-hours", f.num(Math.round(saved)));
  html = setText(html, "data-roi-days", f.num(saved / 8, 1));
  html = setText(html, "data-roi-year", f.money(Math.round(money * 12 / 10) * 10));
  html = setText(html, "data-roi-now", fill(unitH, { v: f.num(Math.round(manual)) }));
  html = setText(html, "data-roi-after", fill(unitH, { v: f.num(Math.max(0, Math.round(manual) - Math.round(saved))) }));
  html = setText(html, "data-roi-assumption", fill(R.assumption, { pct: f.num(Math.round(share * 100)) }));
  html = html.replace(/(data-roi-bar="after" style="--w:)[^"]*(")/, `$1${((1 - share) * 100).toFixed(1)}%$2`);
  return html;
}

function render(template, lang) {
  const C = CONTENT[lang];
  const code = defaultCurrency(lang);
  const f = formatter(lang, code);
  const get = (path) => {
    const m = /^pricing\.tiers\.(\d+)\.price\.(yearly|monthly)$/.exec(path);
    if (m) {
      const tier = (f.cur.tiers || [])[Number(m[1])];
      return tier && typeof tier[m[2]] === "number" ? f.money(tier[m[2]], true) : undefined;
    }
    return dig(C, path);
  };
  let html = template;
  const missing = [];
  const total = (template.match(/\sdata-c="/g) || []).length;
  let leaves = 0;

  // 1. Leaf elements with data-c: replace their text (only real strings; a
  //    missing key keeps the template text, exactly like main.js does).
  html = html.replace(/<([a-z][a-z0-9]*)\b([^>]*?\sdata-c="([^"]+)"[^>]*)>([^<]*)<\/\1>/g, (m, tag, attrs, key, text) => {
    leaves++;
    const value = get(key);
    if (typeof value !== "string" && typeof value !== "number") { missing.push(key); return m; }
    if (decode(text) === String(value)) return m; // unchanged: keep the original entities
    return `<${tag}${attrs}>${escText(value)}</${tag}>`;
  });
  if (leaves !== total) throw new Error(`${total - leaves} [data-c] element(s) contain child elements; data-c must be on leaf elements.`);

  // 2. data-c-label → aria-label on the same tag.
  html = html.replace(/<[a-z][^>]*\sdata-c-label="([^"]+)"[^>]*>/g, (tag, key) => {
    const value = get(key);
    if (typeof value !== "string") { missing.push(key); return tag; }
    return tag.replace(/\saria-label="[^"]*"/, ` aria-label="${escAttr(value)}"`);
  });

  // 2a. Labels owned by chapters.js.
  html = html.replace(/(<([a-z]+)[^>]*\sdata-i18n="(\w+)"[^>]*>)[^<]*(<\/\2>)/g, (m, open, tag, key, close) => {
    const value = I18N[key] && I18N[key][lang];
    return typeof value === "string" ? open + escText(value) + close : m;
  });

  // 2b. ROI calculator and mailto links (as in main.js).
  html = renderRoi(html, C, lang, code, f);
  const email = dig(C, "footer.email");
  if (typeof email === "string" && email) {
    html = html.replace(/<a href="mailto:[^"]*"( data-c="footer\.email")/g, `<a href="mailto:${escAttr(email)}"$1`);
  }

  // 2c. Company details and legal links: one set for every language, from content.js
  //     (Dutch) company. An empty value hides its item; filled in, it shows.
  html = renderCompany(html, lang);

  // 3. <head>: language, title, description, social tags, canonical, hreflang.
  const meta = C.meta || {};
  const url = langUrl(lang);
  const setMeta = (attr, name, value) => {
    if (value == null) return;
    const re = new RegExp(`(<meta ${attr}="${escRe(name)}" content=")[^"]*(")`);
    if (!re.test(html)) throw new Error(`<meta ${attr}="${name}"> not found in the template`);
    html = html.replace(re, `$1${escAttr(value)}$2`);
  };
  html = html.replace(/<html lang="[^"]*"[^>]*>/, lang === DEFAULT_LANG ? `<html lang="${lang}">` : `<html lang="${lang}" data-page-lang="${lang}">`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escText(meta.title)}</title>`);
  setMeta("name", "description", meta.description);
  setMeta("property", "og:url", url);
  setMeta("property", "og:locale", meta.locale);
  for (const p of ["og:title", "og:image:alt"]) setMeta("property", p, meta.title);
  setMeta("property", "og:description", meta.description);
  setMeta("name", "twitter:title", meta.title);
  setMeta("name", "twitter:description", meta.description);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  // og:locale:alternate and hreflang: one tag per other language / every language.
  const alternates = Object.keys(LANGS).filter((l) => l !== lang).map((l) => CONTENT[l].meta && CONTENT[l].meta.locale).filter(Boolean);
  html = html.replace(/((?:[ \t]*<meta property="og:locale:alternate" content="[^"]*">\n)+)/, (block) => {
    const indent = /^[ \t]*/.exec(block)[0];
    return alternates.map((l) => `${indent}<meta property="og:locale:alternate" content="${l}">\n`).join("");
  });
  html = html.replace(/((?:[ \t]*<link rel="alternate" hreflang="[^"]*" href="[^"]*">\n)+)/, (block) => {
    const indent = /^[ \t]*/.exec(block)[0];
    return hreflangs().map(([h, u]) => `${indent}<link rel="alternate" hreflang="${h}" href="${u}">\n`).join("");
  });

  // 4. Structured data.
  const ld = JSON.stringify(buildJsonLd(C, lang, code), null, 2).replace(/^/gm, "  ");
  html = html.replace(/(<script type="application\/ld\+json" id="ld-json">)[\s\S]*?(<\/script>)/, `$1\n${ld}\n  $2`);

  // 5. Language + currency switch: static state for this page (main.js keeps it in sync).
  html = html.replace(/(<div class="lang[^"]*" data-switch="lang" data-active=")[a-z]+(")/, `$1${lang}$2`);
  html = html.replace(/(<span class="lang__code" data-lang-code>)[^<]*(<\/span>)/, `$1${lang.toUpperCase()}$2`);
  html = html.replace(/(<button class="lang__trigger"[^>]*aria-controls="lang-menu"[^>]*aria-label=")[^"]*(")/,
    `$1${escAttr((get("lang.label") || "Language") + ": " + LANGS[lang].name)}$2`);
  html = html.replace(/(<button class="lang__opt" type="button" data-lang="([a-z]+)"[^>]*aria-pressed=")(true|false)(")/g,
    (m, a, l, _v, b) => `${a}${l === lang ? "true" : "false"}${b}`);
  html = html.replace(/(<div class="lang[^"]*" data-switch="currency" data-active=")[A-Z]+(")/, `$1${code}$2`);
  html = html.replace(/(<button class="lang__trigger"[^>]*aria-controls="currency-menu"[^>]*aria-label=")[^"]*(")/,
    `$1${escAttr((get("currency.label") || "Currency") + ": " + f.currencyName(code))}$2`);
  html = html.replace(/(<span class="lang__symbol" data-currency-symbol[^>]*>)[^<]*(<\/span>)/, `$1${escText(f.cur.symbol || "")}$2`);
  html = html.replace(/(<span class="lang__code" data-currency-code>)[^<]*(<\/span>)/, `$1${code}$2`);

  // 6. Sub-folder pages: every relative asset/script URL moves one level up.
  if (langPath(lang)) {
    html = html.replace(/(\s(?:src|href)=")(?![a-z][a-z0-9+.-]*:|[#/?])([^"]+")/gi, `$1../$2`);
  }

  return { html, missing: [...new Set(missing)] };
}

function renderCompany(html, lang) {
  const co = CONTENT[DEFAULT_LANG].company || {};
  const val = (k) => (typeof co[k] === "string" ? co[k].trim() : "");
  const show = (open, on) => open.replace(/ hidden$/, "") + (on ? "" : " hidden");
  // <span data-company="kvk" hidden><span data-c="footer.kvk">KvK</span> <span class="co__v">…</span></span>
  html = html.replace(/(<span data-company="(\w+)"(?: hidden)?)(>(?:<span data-c="[^"]+">[^<]*<\/span> )?<span class="co__v">)[^<]*(<\/span>)/g,
    (m, open, key, mid, close) => show(open, val(key)) + mid + escText(val(key)) + close);
  const any = ["name", "address", "kvk", "vat"].some(val);
  html = html.replace(/(<p class="site-footer__company"(?: hidden)?)>/g, (m, open) => show(open, any) + ">");
  // <li data-legal="privacy" hidden><a href="…"> (footer) and <span data-legal="privacy" hidden> <a href="…"> (form)
  html = html.replace(/(<(?:li|span) data-legal="(privacy|terms)"(?: hidden)?)(>\s*<a href=")[^"]*(")/g,
    (m, open, key, mid, close) => { const url = legalUrl(val(key + "Url"), lang); return show(open, url) + mid + escAttr(url || "#") + close; });
  return html;
}

// The legal pages exist once per language (privacy-policy/, en/privacy-policy/ …): a relative
// privacyUrl / termsUrl gets the language's folder. Same rule in main.js (renderLegal).
function legalUrl(url, lang) {
  return !url || /^([a-z][a-z0-9+.-]*:|\/)/i.test(url) ? url : langPath(lang) + url;
}

function hreflangs() {
  return [...Object.keys(LANGS).map((l) => [l, langUrl(l)]), ["x-default", langUrl(DEFAULT_LANG)]];
}

function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const links = hreflangs().map(([h, u]) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${u}"/>`).join("\n");
  const urls = Object.keys(LANGS).map((l) => `  <url>\n    <loc>${langUrl(l)}</loc>\n    <lastmod>${today}</lastmod>\n${links}\n  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<!-- GENERATED by scripts/build.mjs. One entry per language page, each listing
     every alternate (hreflang), matching the <link rel="alternate"> tags.
     Production domain: www.mercuriusos.com. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

const templatePath = join(ROOT, "index.html");
// Read the template once: the Dutch page is rewritten in the loop below.
const template = readFileSync(templatePath, "utf8");
let warnings = 0;

for (const [lang, cfg] of Object.entries(LANGS)) {
  const { html, missing } = render(template, lang);
  if (missing.length) { warnings++; console.warn(`! ${lang}: no copy for ${missing.join(", ")} (template text kept)`); }
  const out = join(ROOT, langPath(lang), "index.html");
  const banner = langPath(lang)
    ? `<!-- GENERATED by scripts/build.mjs from index.html + ${cfg.content} + prices.js. Do not edit: change those files and run  node scripts/build.mjs  -->\n`
    : "";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html.replace(/^<!doctype html>\n/i, (d) => d + banner));
  console.log(`✓ ${langPath(lang)}index.html (${lang}, ${defaultCurrency(lang)})`);
}
writeFileSync(join(ROOT, "sitemap.xml"), sitemap());
console.log("✓ sitemap.xml");
if (/<meta name="robots" content="[^"]*noindex/.test(template)) {
  console.log(`i index.html is still noindex: remove that <meta name="robots"> before launch.`);
}
process.exitCode = warnings ? 1 : 0;
