import { useState } from "react";
import { Link } from "react-router-dom";
import postsData from "../posts.json";

const POSTS_PER_PAGE = 6;

export default function BlogStatic() {
  const [page, setPage] = useState(1);
  const posts = postsData.posts || [];

  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const start = (page - 1) * POSTS_PER_PAGE;
  const currentPosts = posts.slice(start, start + POSTS_PER_PAGE);

  const activeBtn = "bg-gradient-to-r from-orange-500 to-orange-600 text-white";
  const inactiveBtn = "bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/50 hover:text-white";

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-neutral-400 mb-8">
          عرض <span className="font-bold text-white">{posts.length}</span> مقالات
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentPosts.map((post) => (
            <article key={post.id} className="group bg-[#161616] border border-[#262626] rounded-2xl overflow-hidden hover:border-orange-500/30 transition">
              <Link to={`/blog/${post.slug}`} className="block">
                <div className="relative h-52 overflow-hidden">
                  <img alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={post.image} />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#0a0a0a]/80 text-white text-xs font-semibold rounded-full border border-[#333333]">{post.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
                    <span>{post.readTime}</span>
                    <span className="w-1 h-1 bg-neutral-600 rounded-full" />
                    <span>{new Date(post.date).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" })}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition line-clamp-2">{post.title}</h3>
                  <p className="text-neutral-400 mb-5 line-clamp-2 text-sm">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#262626]">
                    <div className="flex items-center gap-3">
                      <img alt={post.author.name} className="w-9 h-9 rounded-full object-cover ring-2 ring-[#262626]" src={post.author.avatar} />
                      <div>
                        <p className="text-sm font-medium text-white">{post.author.name}</p>
                        <p className="text-xs text-neutral-500">{post.author.role}</p>
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition border border-orange-500/20">
                      <svg className="w-4 h-4 text-orange-500 group-hover:text-white transition rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <div className="flex justify-center items-center gap-2 mt-12">
          <button onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page === 1} className="p-3 rounded-xl border bg-[#0a0a0a] border-[#262626] text-neutral-600 disabled:opacity-50 disabled:cursor-not-allowed hover:border-orange-500/50">
            <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button key={i + 1} onClick={() => setPage(i + 1)} className={`min-w-[44px] h-11 rounded-xl text-sm font-medium ${page === i + 1 ? activeBtn : inactiveBtn}`}>
              {i + 1}
            </button>
          ))}
          <button onClick={() => setPage((p) => Math.min(p + 1, totalPages))} disabled={page === totalPages} className="p-3 rounded-xl border bg-[#161616] border-[#262626] text-white hover:border-orange-500/50 disabled:opacity-50 disabled:cursor-not-allowed">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <p className="text-center text-neutral-500 mt-4 text-sm">صفحة {page} من {totalPages}</p>
      </div>
    </div>
  );
}
