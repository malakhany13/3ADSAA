import { Link, useParams } from "react-router-dom";
import postsData from "../posts.json";

export default function BlogDetails() {
  const { slug } = useParams();
  const posts = postsData.posts || [];
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] pt-20 flex flex-col items-center justify-center px-4">
        <h1 className="text-2xl font-bold text-white mb-4">المقال غير موجود</h1>
        <Link to="/blog" className="text-orange-500 hover:text-orange-400">العودة إلى المدونة</Link>
      </div>
    );
  }

  const dateStr = new Date(post.date).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });

  // Parse content: split by ## headers into intro + sections (header + body)
  const blocks = (post.content || "").split(/\n\n## /);
  const intro = blocks[0]?.trim() || "";
  const sections = blocks.slice(1).map((block) => {
    const idx = block.indexOf("\n\n");
    const header = idx >= 0 ? block.slice(0, idx).trim() : block.trim();
    const body = idx >= 0 ? block.slice(idx + 2).trim() : "";
    return { header, body };
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20">
      <article className=" px-2 sm:px-2 lg:px-2 py-12">
        <Link to="/blog" className="inline-flex items-center gap-2 text-neutral-400 hover:text-orange-500 transition mb-8">
          <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          العودة إلى المدونة
        </Link>
        <div className=" flex relative mb-10 w-full">
          <img
            src={post.image}
            alt={post.title}
            className=" w-full h-72 md:h-[420px] object-cover object-center"
            style={{ minHeight: "18rem" }}
          />
          <header className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/60 to-transparent px-4 sm:px-8 pt-12 pb-8">
            <span className="flex gap-2 text-sm font-medium mb-4">
              <span className="bg-[#ff6900] rounded-full border border-orange-500/20 py-1 px-2 text-white">{post.category}</span>
              <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-200">
                <span>{post.readTime}</span>
                <span className="w-1 h-1 bg-neutral-600 rounded-full" />
                <span>{dateStr}</span>
              </div>
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight drop-shadow-lg">{post.title}</h1>
            <div className="flex items-center gap-3 mt-4">
              <img alt={post.author.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-[#262626]" src={post.author.avatar} />
              <div>
                <p className="text-white font-medium">{post.author.name}</p>
                <p className="text-sm text-neutral-300">{post.author.role}</p>
              </div>
            </div>
          </header>
        </div>
        <div className="space-y-10 max-w-3xl mx-2 font-tajawal">
          {intro ? (
            <div>
              {intro.split('\n\n').map((p, i) => (
                <p key={i} className="text-[#d4d4d4] text-lg leading-[2.2] text-justify">
                  {p}
                </p>
              ))}
            </div>
          ) : null}
          {sections.map((sec, i) => (
            <div key={i}>
              <h2 className="text-white font-bold text-2xl md:text-3xl pr-4 pt-2">{sec.header}</h2>
              <div>
                {sec.body ? sec.body.split('\n\n').map((t, j) => (
                  <p key={j} className="text-[#d4d4d4] text-lg leading-[2.2] text-justify">{t}</p>
                )) : null}
              </div>
            </div>
          ))}
        </div>
        {post.tags && post.tags.length > 0 && (
          <div className="mt-10 pt-8 border-t border-[#262626]">
            <p className="text-sm text-neutral-500 mb-2">الوسوم:</p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-[#161616] text-neutral-400 text-sm rounded-full border border-[#262626]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
