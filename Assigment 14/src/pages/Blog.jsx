import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import postsData from "../posts.json";

const POSTS_PER_PAGE = 6;
const CATEGORIES = ["جميع المقالات", "إضاءة", "بورتريه", "مناظر طبيعية", "تقنيات", "معدات"];

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category") || "";
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const posts = postsData.posts || [];

  // filter by category and search
  let filtered = posts;
  if (categoryFromUrl) {
    filtered = filtered.filter((p) => p.category === categoryFromUrl);
  }
  if (search.trim()) {
    const q = search.trim().toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        (p.category && p.category.toLowerCase().includes(q))
    );
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = filtered.slice(start, start + POSTS_PER_PAGE);

  function pickCategory(cat) {
    setPage(1);
    if (!cat || cat === "جميع المقالات") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", cat);
    }
    setSearchParams(searchParams);
  }

  const activeBtn = "bg-gradient-to-r from-orange-500 to-orange-600 text-white";
  const inactiveBtn = "bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30 hover:text-white";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <main className="flex-grow pt-20">
        <div className="min-h-screen bg-[#0a0a0a]">
          {/* Header */}
          <div className="relative py-20 overflow-hidden">
            <div className="absolute inset-0 bg-[#0a0a0a]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <span className="inline-flex items-center gap-2 mb-6 text-neutral-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                مدونتنا
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                استكشف <span className="bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">مقالاتنا</span>
              </h1>
              <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
                اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="sticky top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="relative w-full md:w-80">
                  <input
                    placeholder="ابحث في المقالات..."
                    className="w-full px-5 py-3 pr-12 rounded-xl bg-[#161616] border border-[#262626] text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 transition"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                  />
                  <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => pickCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${(cat === "جميع المقالات" && !categoryFromUrl) || (cat !== "جميع المقالات" && categoryFromUrl === cat) ? activeBtn : inactiveBtn}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Posts */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-[146px]">
            <p className="text-neutral-400 mb-8">
              عرض <span className="font-bold text-white">{filtered.length}</span> مقالات
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentPosts.map((post) => (
                <article key={post.id} className="group bg-[#161616] border border-[#262626] rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all">
                  <Link to={`/blog/${post.slug}`} className="block">
                    <div className="relative h-52 overflow-hidden">
                      <img alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={post.image} />
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-[#0a0a0a]/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-[#333333]">{post.category}</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
                        <span>{post.readTime}</span>
                        <span className="w-1 h-1 bg-neutral-600 rounded-full" />
                        <span>{new Date(post.date).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" })}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors line-clamp-2">{post.title}</h3>
                      <p className="text-neutral-400 mb-5 line-clamp-2 text-sm">{post.excerpt}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-[#262626]">
                        <div className="flex items-center gap-3">
                          <img alt={post.author.name} className="w-9 h-9 rounded-full object-cover ring-2 ring-[#262626]" src={post.author.avatar} />
                          <div>
                            <p className="text-sm font-medium text-white">{post.author.name}</p>
                            <p className="text-xs text-neutral-500">{post.author.role}</p>
                          </div>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors border border-orange-500/20">
                          <svg className="w-4 h-4 text-orange-500 group-hover:text-white transition-colors rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            {currentPosts.length === 0 && <p className="text-center text-neutral-500 py-12">لا توجد مقالات تطابق البحث.</p>}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12">
                <div className="flex justify-center items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-3 rounded-xl border bg-[#0a0a0a] border-[#262626] text-neutral-600 disabled:opacity-50 disabled:cursor-not-allowed hover:border-orange-500/50 hover:text-white"
                  >
                    <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i + 1}
                      type="button"
                      onClick={() => setPage(i + 1)}
                      className={`min-w-[44px] h-11 rounded-xl text-sm font-medium ${currentPage === i + 1 ? activeBtn : inactiveBtn}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-3 rounded-xl border bg-[#161616] border-[#262626] text-white hover:border-orange-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
                <p className="text-center text-neutral-500 mt-4 text-sm">
                  صفحة {currentPage} من {totalPages}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
