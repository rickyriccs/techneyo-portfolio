import { useEffect, useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { HeroBackgroundMotion } from "@/components/hero/HeroBackgroundMotion";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";
import {
  Search,
  BookOpen,
  ArrowRight,
  Clock,
  Tag,
  Calendar,
  X,
  SlidersHorizontal,
  ChevronRight,
} from "lucide-react";
import PageMeta from "@/components/PageMeta";
import { businessInfo } from "@/lib/business-info";
import { organizationSchema, breadcrumbSchema, graphSchema } from "@/lib/schema";
import type { BlogPost, BlogCategory } from "@/types/blog";
import { BLOG_CATEGORIES } from "@/types/blog";
import { fetchPublishedBlogs } from "@/lib/blog-data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.45, ease: "easeOut" as const },
  }),
};

export const Blog = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = (searchParams.get("category") as BlogCategory) || "All";
  const activeTag = searchParams.get("tag");
  const searchQuery = searchParams.get("search") || "";
  const sortOrder = searchParams.get("sort") || "latest";

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      const data = await fetchPublishedBlogs();
      setBlogs(data);
      setIsLoading(false);
    };
    load();
  }, []);

  const handleCategorySelect = (cat: string) => {
    const next = new URLSearchParams(searchParams);
    if (cat === "All") {
      next.delete("category");
    } else {
      next.set("category", cat);
    }
    setSearchParams(next);
  };

  const handleSearchChange = (val: string) => {
    const next = new URLSearchParams(searchParams);
    if (val.trim() === "") {
      next.delete("search");
    } else {
      next.set("search", val);
    }
    setSearchParams(next);
  };

  const handleSortChange = (val: string) => {
    const next = new URLSearchParams(searchParams);
    if (val === "latest") {
      next.delete("sort");
    } else {
      next.set("sort", val);
    }
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  const filteredBlogs = useMemo(() => {
    let list = [...blogs];

    // Category
    if (activeCategory !== "All") {
      list = list.filter((b) => b.category.toLowerCase() === activeCategory.toLowerCase());
    }

    // Tag
    if (activeTag) {
      const lowerTag = activeTag.toLowerCase();
      list = list.filter((b) => b.tags?.some((t) => t.toLowerCase().includes(lowerTag)));
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((b) => {
        return (
          b.title.toLowerCase().includes(q) ||
          b.excerpt.toLowerCase().includes(q) ||
          b.content.toLowerCase().includes(q) ||
          b.tags?.some((t) => t.toLowerCase().includes(q))
        );
      });
    }

    // Sorting
    if (sortOrder === "oldest") {
      list.sort((a, b) => new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime());
    } else if (sortOrder === "quick") {
      list.sort((a, b) => {
        const getMins = (str: string) => parseInt(str) || 5;
        return getMins(a.reading_time) - getMins(b.reading_time);
      });
    } else {
      // Latest
      list.sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
    }

    return list;
  }, [blogs, activeCategory, activeTag, searchQuery, sortOrder]);

  const featuredBlog = useMemo(() => {
    if (activeCategory !== "All" || activeTag || searchQuery) return null;
    return blogs.find((b) => b.is_featured) || blogs[0] || null;
  }, [blogs, activeCategory, activeTag, searchQuery]);

  const gridBlogs = useMemo(() => {
    if (featuredBlog && activeCategory === "All" && !activeTag && !searchQuery) {
      return filteredBlogs.filter((b) => b.id !== featuredBlog.id);
    }
    return filteredBlogs;
  }, [filteredBlogs, featuredBlog, activeCategory, activeTag, searchQuery]);

  // Schema
  const pageSchema = graphSchema(
    organizationSchema,
    breadcrumbSchema([
      { name: "Home", url: businessInfo.website },
      { name: "Blog", url: `${businessInfo.website}/blog` },
    ])
  );

  return (
    <div className="public-premium min-h-screen overflow-x-hidden bg-background text-foreground">
      <PageMeta
        title={
          activeTag
            ? `#${activeTag} Articles & Guides | Techneyo Solutions Blog`
            : activeCategory !== "All"
            ? `${activeCategory} Insights & Guides | Techneyo Solutions Blog`
            : "Tech & Digital Growth Blog | Techneyo Solutions"
        }
        description="Explore actionable articles, tutorials, and practical insights on website development, local SEO, WhatsApp automation, and custom business tools."
        keywords="techneyo blog, web development articles, local seo guide, business automation tips, small business tech insights"
        canonicalPath="/blog"
        schema={pageSchema}
      />

      {/* Hero Header */}
      <section className="premium-hero relative overflow-hidden pb-12 pt-32 sm:pt-36">
        <HeroBackgroundMotion />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div initial="hidden" animate="visible" className="max-w-3xl space-y-4">
            <span className="editorial-kicker">01 / Engineering &amp; Product Journal</span>
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06] text-[#011B52] dark:text-white"
            >
              Practical insights on{" "}
              <span className="italic font-normal text-[#FE6F17]">web, software &amp; scale.</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-base sm:text-lg leading-relaxed text-muted-foreground dark:text-slate-300 max-w-2xl"
            >
              Engineering guides, UI/UX breakdowns, and software architecture notes written by the Techneyo team.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Featured Blog Highlight (When no specific search/filter is applied) */}
      {featuredBlog && !isLoading && (
        <section className="pb-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm hover:border-[#011B52]/35 hover:shadow-lg transition-all group dark:border-white/15 dark:bg-[#06122B]/80"
            >
              <div className="grid gap-8 lg:grid-cols-12 items-center relative z-10">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FE6F17]">
                      ★ Featured Article
                    </span>
                    <span className="rounded-md bg-secondary px-2.5 py-0.5 text-xs font-semibold text-[#011B52] dark:bg-white/10 dark:text-cyan-300">
                      {featuredBlog.category}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock size={12} /> {featuredBlog.reading_time}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#011B52] group-hover:text-[#00A0E0] dark:text-white dark:group-hover:text-cyan-300 transition-colors leading-snug">
                    <Link to={`/blog/${featuredBlog.slug}`}>{featuredBlog.title}</Link>
                  </h2>

                  <p className="text-sm sm:text-base text-muted-foreground dark:text-slate-300 leading-relaxed line-clamp-3">
                    {featuredBlog.excerpt}
                  </p>

                  <div className="pt-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>By {featuredBlog.author_name}</span>
                      <span>•</span>
                      <span>
                        {featuredBlog.created_at
                          ? new Date(featuredBlog.created_at).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : "Recent"}
                      </span>
                    </div>

                    <Link
                      to={`/blog/${featuredBlog.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#FE6F17] hover:underline"
                    >
                      Read Full Article <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>

                {featuredBlog.cover_image && (
                  <div className="lg:col-span-5 overflow-hidden rounded-xl border border-border dark:border-white/10">
                    <img
                      src={featuredBlog.cover_image}
                      alt={featuredBlog.title}
                      className="w-full h-56 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Filter Bar */}
      <section className="py-5 border-y border-border bg-white/85 sticky top-16 md:top-20 z-20 backdrop-blur-xl dark:border-white/10 dark:bg-[#06122B]/85">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search articles, keywords, tags..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full rounded-xl border border-border bg-background py-2 pl-10 pr-4 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-[#00A0E0] focus:outline-none transition-all dark:border-white/15 dark:bg-white/5 dark:text-white"
              />
              {searchQuery && (
                <button
                  onClick={() => handleSearchChange("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
              {BLOG_CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className={`shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-[#011B52] text-white dark:bg-cyan-400 dark:text-slate-950"
                        : "border border-border bg-background text-muted-foreground hover:text-foreground dark:border-white/10 dark:bg-white/5 dark:text-white/70"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
              <SlidersHorizontal size={14} className="text-muted-foreground" />
              <select
                value={sortOrder}
                onChange={(e) => handleSortChange(e.target.value)}
                className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-foreground focus:border-[#00A0E0] focus:outline-none dark:border-white/15 dark:bg-[#020817] dark:text-white/80"
              >
                <option value="latest">Latest First</option>
                <option value="oldest">Oldest First</option>
                <option value="quick">Short Reads</option>
              </select>
            </div>
          </div>

          {/* Active Tag Filter */}
          {activeTag && (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-muted-foreground">Filtered by tag:</span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#00A0E0]/10 border border-[#00A0E0]/30 px-2.5 py-0.5 text-[#0284C7] dark:text-cyan-300 font-medium">
                <Tag size={12} /> #{activeTag}
                <button
                  onClick={() => {
                    const next = new URLSearchParams(searchParams);
                    next.delete("tag");
                    setSearchParams(next);
                  }}
                  className="hover:text-foreground ml-0.5"
                >
                  <X size={13} />
                </button>
              </span>
              <button
                onClick={clearAllFilters}
                className="text-muted-foreground hover:text-foreground underline ml-2"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Main Blog Grid */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {isLoading ? (
            <div className="py-20 text-center text-muted-foreground animate-pulse">Loading articles...</div>
          ) : gridBlogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-20 px-4 rounded-2xl border border-border bg-card max-w-xl mx-auto">
              <BookOpen size={36} className="text-muted-foreground mb-3" />
              <p className="text-[#011B52] dark:text-white text-lg font-medium">No matching articles found.</p>
              <p className="text-muted-foreground text-xs mt-1">
                Try searching for different keywords or clearing active filters.
              </p>
              <button
                onClick={clearAllFilters}
                className="btn-brand-primary mt-6 rounded-xl text-xs font-bold px-5 py-2.5"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {gridBlogs.map((post, idx) => (
                <motion.article
                  key={post.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={fadeUp}
                  custom={idx}
                  className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-[#011B52]/35 hover:shadow-lg overflow-hidden group dark:border-white/10 dark:bg-[#06122B]/80"
                >
                  {/* Card Cover Image */}
                  {post.cover_image && (
                    <div className="overflow-hidden rounded-xl h-44 mb-4 border border-border relative dark:border-white/10">
                      <img
                        src={post.cover_image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 rounded-md bg-white/90 backdrop-blur-md border border-border px-2.5 py-1 text-[11px] font-semibold text-[#011B52] dark:bg-neutral-950/80 dark:border-white/15 dark:text-cyan-300">
                        {post.category}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {post.created_at
                        ? new Date(post.created_at).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })
                        : "Recent"}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {post.reading_time}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#011B52] group-hover:text-[#00A0E0] dark:text-white dark:group-hover:text-cyan-300 transition-colors leading-snug line-clamp-2">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-muted-foreground dark:text-slate-300 leading-relaxed line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  {post.tags && post.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-border dark:border-white/10">
                      {post.tags.slice(0, 3).map((t, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            const next = new URLSearchParams(searchParams);
                            next.set("tag", t);
                            setSearchParams(next);
                          }}
                          className="text-[11px] font-medium px-2 py-0.5 rounded border border-border bg-secondary/60 text-muted-foreground hover:text-[#011B52] hover:border-[#00A0E0]/40 transition-colors dark:border-white/10 dark:bg-white/5 dark:text-white/60 dark:hover:text-cyan-300"
                        >
                          #{t}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Action Link */}
                  <div className="mt-4 pt-3 border-t border-border dark:border-white/10 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{post.author_name}</span>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="font-bold text-[#FE6F17] flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                    >
                      Read Guide <ChevronRight size={14} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ClosingCtaSection />
    </div>
  );
};

export default Blog;
