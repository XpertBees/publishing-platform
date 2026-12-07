/**
 * Demo-data seed — idempotent, safe to re-run.
 *
 *   npm run seed                # fill an empty / partially seeded database
 *   npm run seed -- --fresh     # wipe every table (except migrations) first
 *
 * Content rows (users, posts, products…) are upserted by slug/email.
 * Activity rows (comments, orders, analytics…) are only generated when the
 * table is empty, so re-running never duplicates them.
 */
import "./config/env";
import bcrypt from "bcryptjs";
import type { Model, ModelStatic } from "sequelize";
import {
  AffiliateLink,
  AnalyticsEvent,
  AuditLog,
  Author,
  Banner,
  Category,
  Comment,
  Media,
  NewsletterSubscriber,
  Order,
  Post,
  PostTag,
  Product,
  Redirect,
  RssSource,
  SeoSettings,
  SiteSettings,
  Tag,
  User,
  sequelize,
} from "./models";
import {
  AFFILIATES,
  BANNERS,
  COMMENTS,
  DESK,
  EMAIL_DOMAINS,
  FIRST_NAMES,
  LAST_NAMES,
  POOLS,
  POSTS,
  PRODUCTS,
  REDIRECTS,
  RSS_SOURCES,
  SPAM_COMMENTS,
  STAFF,
  TAGS,
  VERTICALS,
  type VerticalSlug,
} from "./seed-data";

// ── helpers ──────────────────────────────────────────────────────────────
/** Deterministic PRNG so every seed run produces the same data. */
let state = 0x9e3779b9;
function rand(): number {
  state |= 0;
  state = (state + 0x6d2b79f5) | 0;
  let t = Math.imul(state ^ (state >>> 15), 1 | state);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const int = (min: number, max: number) => Math.floor(rand() * (max - min + 1)) + min;
const pick = <T>(arr: readonly T[]): T => arr[Math.floor(rand() * arr.length)];
const sample = <T>(arr: readonly T[], n: number): T[] =>
  [...arr].sort(() => rand() - 0.5).slice(0, Math.min(n, arr.length));
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/₹/g, "rs-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
const DAY = 24 * 60 * 60 * 1000;
const daysAgo = (d: number) => new Date(Date.now() - d * DAY - int(0, 20) * 60 * 60 * 1000);
const image = (seed: string, w = 1200, h = 675) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
const log = (msg: string) => console.log(`  • ${msg}`); // eslint-disable-line no-console

async function isEmpty(model: ModelStatic<Model>): Promise<boolean> {
  return (await model.count()) === 0;
}

async function bulkInChunks<T extends Model>(
  model: ModelStatic<T>,
  rows: Record<string, unknown>[],
  size = 1000,
): Promise<void> {
  for (let i = 0; i < rows.length; i += size) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await model.bulkCreate(rows.slice(i, i + size) as any, { ignoreDuplicates: true });
  }
}

// ── steps ────────────────────────────────────────────────────────────────
async function wipe(): Promise<void> {
  const [tables] = await sequelize.query("SHOW TABLES");
  await sequelize.query("SET FOREIGN_KEY_CHECKS = 0");
  for (const row of tables as Record<string, string>[]) {
    const name = Object.values(row)[0];
    if (name !== "SequelizeMeta") await sequelize.query(`TRUNCATE TABLE \`${name}\``);
  }
  await sequelize.query("SET FOREIGN_KEY_CHECKS = 1");
  log("Wiped all tables.");
}

async function seedSettings(): Promise<void> {
  await SeoSettings.findOrCreate({
    where: { id: "default" },
    defaults: {
      defaultDescription:
        "The Daily Pulse — original reporting and curated news across lifestyle, personal finance, technology and breaking news.",
      defaultTitle: "The Daily Pulse — Lifestyle, Finance, Technology & Breaking News",
      googleNewsEnabled: true,
      twitterHandle: "@thedailypulse",
    },
  });
  await SiteSettings.findOrCreate({
    where: { id: "default" },
    defaults: {
      siteName: "The Daily Pulse",
      socialLinks: {
        instagram: "https://instagram.com/",
        twitter: "https://x.com/",
        youtube: "https://youtube.com/",
      },
      tagline: "News that keeps pace with your day.",
    },
  });
  log("Site & SEO settings.");
}

async function seedCategories(): Promise<Map<string, Category>> {
  const map = new Map<string, Category>();
  for (const [order, v] of VERTICALS.entries()) {
    const [cat] = await Category.findOrCreate({
      where: { slug: v.slug },
      defaults: { ...v, isVertical: true, order },
    });
    map.set(v.slug, cat);
  }
  log(`${map.size} categories.`);
  return map;
}

/** Returns authors keyed by email prefix ("priya", "admin", …). */
async function seedPeople(): Promise<Map<string, { author: Author; user: User }>> {
  const people = new Map<string, { author: Author; user: User }>();
  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? "admin@dailypulse.local";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? "Admin@12345";
  const staffHash = await bcrypt.hash(process.env.SEED_STAFF_PASSWORD ?? "Staff@12345", 10);

  const everyone = [
    {
      bio: "Founder and editor-in-chief of The Daily Pulse.",
      email: adminEmail,
      hash: await bcrypt.hash(adminPassword, 10),
      name: process.env.SEED_ADMIN_NAME ?? "Aarav Mehta",
      role: "super_admin" as const,
      slug: "editor-in-chief",
      title: "Editor-in-Chief",
    },
    ...STAFF.map((s) => ({ ...s, hash: staffHash, slug: slugify(s.name) })),
  ];

  for (const p of everyone) {
    const [user] = await User.findOrCreate({
      where: { email: p.email },
      defaults: { email: p.email, name: p.name, passwordHash: p.hash, role: p.role },
    });
    const [author] = await Author.findOrCreate({
      where: { slug: p.slug },
      defaults: {
        avatar: `https://i.pravatar.cc/300?u=${p.slug}`,
        bio: p.bio,
        name: p.name,
        role: p.title,
        slug: p.slug,
        socials: { twitter: `https://x.com/${p.slug.replace(/-/g, "")}` },
        userId: user.id,
      },
    });
    people.set(p.role === "super_admin" ? "admin" : p.email.split("@")[0], { author, user });
  }
  log(`${people.size} users & authors.`);
  return people;
}

async function seedTags(): Promise<Map<string, Tag>> {
  const map = new Map<string, Tag>();
  for (const name of new Set(Object.values(TAGS).flat())) {
    const [tag] = await Tag.findOrCreate({ where: { slug: slugify(name) }, defaults: { name, slug: slugify(name) } });
    map.set(name, tag);
  }
  log(`${map.size} tags.`);
  return map;
}

function buildBody(vertical: VerticalSlug, title: string, summary: string, slug: string) {
  const pool = POOLS[vertical];
  const paras = sample(pool.paragraphs, 6);
  const heads = sample(pool.headings, 3);
  return [
    { type: "paragraph", text: `${summary} ${paras[0]}` },
    { type: "heading", level: 2, text: heads[0] },
    { type: "paragraph", text: paras[1] },
    { type: "paragraph", text: paras[2] },
    { type: "list", items: pick(pool.lists) },
    { type: "image", url: image(`${slug}-inline`), alt: title, caption: "Representative image." },
    { type: "heading", level: 2, text: heads[1] },
    { type: "paragraph", text: paras[3] },
    { type: "quote", text: pick(pool.quotes) },
    { type: "paragraph", text: paras[4] },
    { type: "heading", level: 2, text: heads[2] },
    { type: "paragraph", text: paras[5] },
  ];
}

async function seedPosts(
  categories: Map<string, Category>,
  people: Map<string, { author: Author; user: User }>,
  tags: Map<string, Tag>,
): Promise<Post[]> {
  const posts: Post[] = [];
  for (const v of VERTICALS) {
    const list = POSTS[v.slug];
    const desk = DESK[v.slug];
    for (const [i, s] of list.entries()) {
      const slug = slugify(s.title);
      // Last three of each vertical: one scheduled, one in review, one draft.
      const fromEnd = list.length - i;
      const status =
        fromEnd === 1 ? "draft" : fromEnd === 2 ? "review" : fromEnd === 3 ? "scheduled" : "published";
      const publishedAt =
        status === "published"
          ? daysAgo(i * 2.5 + rand() * 2)
          : status === "scheduled"
            ? new Date(Date.now() + int(1, 7) * DAY)
            : null;
      const type = s.type ?? (v.slug === "breaking-news" ? "news" : "editorial");
      const author = people.get(desk[i % desk.length])?.author;
      const views =
        status === "published" ? Math.round((int(200, 4000) * (list.length - i)) / 4 + int(0, 900)) : 0;

      const [post] = await Post.findOrCreate({
        where: { slug },
        defaults: {
          affiliateDisclosure: ["review", "comparison", "product_recommendation"].includes(type),
          authorId: author?.id ?? null,
          body: buildBody(v.slug, s.title, s.summary, slug),
          categoryId: categories.get(v.slug)!.id,
          featuredImage: image(slug),
          headline: s.title.length > 70 ? s.title.slice(0, 70) : null,
          language: "en",
          postType: type,
          publishedAt,
          seo: { description: s.summary.slice(0, 200), keywords: [], noIndex: false, title: s.title.slice(0, 120) },
          slug,
          sponsored: type === "sponsored",
          status,
          summary: s.summary,
          title: s.title,
          views,
        },
      });
      posts.push(post);

      const postTags = sample(TAGS[v.slug], int(2, 4)).map((t) => ({ postId: post.id, tagId: tags.get(t)!.id }));
      await PostTag.bulkCreate(postTags, { ignoreDuplicates: true });
    }
  }
  log(`${posts.length} posts (published, scheduled, review & drafts).`);
  return posts;
}

async function seedCommerce(): Promise<void> {
  const products: Product[] = [];
  for (const p of PRODUCTS) {
    const [row] = await Product.findOrCreate({
      where: { slug: p.slug },
      defaults: { ...p, coverImage: image(p.slug, 800, 1000), currency: "INR", fileUrl: `https://example.com/downloads/${p.slug}.pdf` },
    });
    products.push(row);
  }
  log(`${products.length} digital products.`);

  if (await isEmpty(Order)) {
    const orders: Record<string, unknown>[] = [];
    const sales = new Map<string, number>();
    for (let i = 0; i < 180; i += 1) {
      const product = pick(products);
      const r = rand();
      const status = r < 0.82 ? "paid" : r < 0.9 ? "pending" : r < 0.96 ? "failed" : "refunded";
      if (status === "paid") sales.set(product.id, (sales.get(product.id) ?? 0) + 1);
      const created = daysAgo(int(0, 90));
      orders.push({
        amount: product.price,
        buyerEmail: `${pick(FIRST_NAMES).toLowerCase()}.${pick(LAST_NAMES).toLowerCase()}${int(1, 99)}@${pick(EMAIL_DOMAINS)}`,
        createdAt: created,
        currency: "INR",
        productId: product.id,
        productName: product.name,
        provider: pick(["razorpay", "razorpay", "stripe"]),
        providerRef: status === "pending" ? null : `pay_${Math.floor(rand() * 1e14).toString(36)}`,
        status,
        updatedAt: created,
      });
    }
    await bulkInChunks(Order, orders);
    for (const p of products) await p.update({ sales: sales.get(p.id) ?? 0 });
    log(`${orders.length} orders.`);
  }
}

async function seedMonetisation(): Promise<void> {
  for (const a of AFFILIATES) {
    await AffiliateLink.findOrCreate({
      where: { slug: a.slug },
      defaults: { active: a.active ?? true, category: a.category, clicks: int(40, 3500), slug: a.slug, targetUrl: a.targetUrl, title: a.title },
    });
  }
  log(`${AFFILIATES.length} affiliate links.`);

  if (await isEmpty(Banner)) {
    await Banner.bulkCreate(
      BANNERS.map((b) => {
        const impressions = int(5000, 90000);
        return {
          active: b.active ?? true,
          clicks: Math.round(impressions * (0.004 + rand() * 0.02)),
          endsAt: new Date(Date.now() + int(10, 60) * DAY),
          imageUrl: image(slugify(b.title), b.placement === "sidebar" ? 300 : 970, b.placement === "sidebar" ? 600 : 250),
          impressions,
          linkUrl: b.linkUrl,
          placement: b.placement,
          startsAt: daysAgo(int(5, 30)),
          title: b.title,
        };
      }),
    );
    log(`${BANNERS.length} banners.`);
  }

  for (const r of REDIRECTS) {
    await Redirect.findOrCreate({ where: { from: r.from }, defaults: { ...r, hits: int(0, 600) } });
  }
  log(`${REDIRECTS.length} redirects.`);

  for (const s of RSS_SOURCES) {
    await RssSource.findOrCreate({ where: { url: s.url }, defaults: { ...s, fetchIntervalMinutes: 15 } });
  }
  log(`${RSS_SOURCES.length} RSS sources (items arrive when the RSS worker runs).`);
}

async function seedActivity(posts: Post[], people: Map<string, { author: Author; user: User }>): Promise<void> {
  const published = posts.filter((p) => p.status === "published");
  const person = () => `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`;
  const email = (name: string) => `${name.toLowerCase().replace(/\s+/g, ".")}${int(1, 999)}@${pick(EMAIL_DOMAINS)}`;

  if (await isEmpty(Comment)) {
    const rows: Record<string, unknown>[] = [];
    for (const post of published) {
      if (rand() < 0.25) continue;
      for (let i = 0, n = int(1, 9); i < n; i += 1) {
        const r = rand();
        const spam = r > 0.95;
        const name = person();
        rows.push({
          authorEmail: email(name),
          authorName: name,
          body: spam ? pick(SPAM_COMMENTS) : pick(COMMENTS),
          createdAt: new Date((post.publishedAt ?? new Date()).getTime() + int(1, 72) * 60 * 60 * 1000),
          postId: post.id,
          status: spam ? (rand() < 0.5 ? "spam" : "pending") : r < 0.78 ? "approved" : r < 0.9 ? "pending" : "rejected",
        });
      }
    }
    await bulkInChunks(Comment, rows);
    log(`${rows.length} comments.`);
  }

  if (await isEmpty(NewsletterSubscriber)) {
    const rows = new Map<string, Record<string, unknown>>();
    while (rows.size < 320) {
      const e = email(person());
      rows.set(e, {
        createdAt: daysAgo(int(0, 120)),
        email: e,
        source: pick(["homepage", "article_footer", "newsletter_page", "popup", "import"]),
        status: rand() < 0.9 ? "subscribed" : "unsubscribed",
      });
    }
    await bulkInChunks(NewsletterSubscriber, [...rows.values()]);
    log(`${rows.size} newsletter subscribers.`);
  }

  if (await isEmpty(Media)) {
    const uploader = people.get("admin")?.user.id ?? null;
    await Media.bulkCreate(
      posts.slice(0, 40).map((p) => ({
        alt: p.title,
        createdAt: p.createdAt,
        filename: `${p.slug}.jpg`,
        height: 675,
        mimeType: "image/jpeg",
        size: int(80_000, 900_000),
        uploadedBy: uploader,
        url: p.featuredImage ?? image(p.slug),
        width: 1200,
      })),
    );
    log("40 media items.");
  }

  if (await isEmpty(AnalyticsEvent)) {
    const rows: Record<string, unknown>[] = [];
    const referrers = ["https://www.google.com/", "https://www.google.com/", "https://t.co/", "https://www.facebook.com/", "https://news.google.com/", "", ""];
    // Weight posts by their view counts so the charts look realistic.
    const weighted = published.flatMap((p) => Array(Math.max(1, Math.round(p.views / 1500))).fill(p) as Post[]);
    for (let i = 0; i < 9000; i += 1) {
      const p = pick(weighted);
      rows.push({ createdAt: daysAgo(rand() * 30), path: `/article/${p.slug}`, postId: p.id, referrer: pick(referrers), type: "page_view" });
    }
    const extra: [string, number, string][] = [
      ["affiliate_click", 650, "/go/"],
      ["newsletter_signup", 220, "/newsletter"],
      ["banner_click", 300, "/"],
      ["search", 900, "/search"],
      ["share", 400, "/article/"],
      ["product_view", 500, "/products/"],
    ];
    for (const [type, n, path] of extra) {
      for (let i = 0; i < n; i += 1) {
        const p = pick(published);
        rows.push({ createdAt: daysAgo(rand() * 30), path: path.endsWith("/") && path !== "/" ? `${path}${p.slug}` : path, postId: type === "share" ? p.id : null, referrer: pick(referrers), type });
      }
    }
    await bulkInChunks(AnalyticsEvent, rows);
    log(`${rows.length} analytics events (last 30 days).`);
  }

  if (await isEmpty(AuditLog)) {
    const staff = [...people.values()].map((x) => x.user);
    const rows = Array.from({ length: 60 }, () => {
      const post = pick(posts);
      return {
        action: pick(["create", "update", "update", "update", "publish", "delete"]),
        createdAt: daysAgo(rand() * 30),
        entity: pick(["post", "post", "post", "category", "banner", "affiliateLink", "product"]),
        entityId: post.id,
        meta: { title: post.title },
        userId: pick(staff).id,
      };
    });
    await AuditLog.bulkCreate(rows);
    log("60 audit log entries.");
  }
}

async function main(): Promise<void> {
  await sequelize.authenticate();
  // eslint-disable-next-line no-console
  console.log("Seeding The Daily Pulse demo data…");
  if (process.argv.includes("--fresh")) await wipe();

  await seedSettings();
  const categories = await seedCategories();
  const people = await seedPeople();
  const tags = await seedTags();
  const posts = await seedPosts(categories, people, tags);
  await seedCommerce();
  await seedMonetisation();
  await seedActivity(posts, people);

  // eslint-disable-next-line no-console
  console.log("Seed complete.");
  await sequelize.close();
}

main().catch(async (err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  await sequelize.close().catch(() => undefined);
  process.exit(1);
});
