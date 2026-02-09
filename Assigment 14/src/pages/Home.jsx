import { Link } from "react-router-dom";
import postsData from "../posts.json";

const CATEGORY_NAMES = ["إضاءة", "بورتريه", "مناظر طبيعية", "تقنيات", "معدات"];

export default function Home() {
  const posts = postsData.posts || [];
  const featured = posts.filter((p) => p.featured).slice(0, 3);
  const showPosts = featured.length > 0 ? featured : posts.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
  const latest = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);

  const categoryCounts = {};
  posts.forEach((p) => {
    categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
  });

  return (
    <div className="min-h-screen flex flex-col bg-black">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center min-h-screen bg-black px-4 text-center pt-20">
        <span className="bg-gray-800 px-4 py-1 rounded-full text-sm text-orange-500 mb-6 inline-flex items-center gap-2">
          مرحباً بك في عدسة <span className="animate-pulse">• •</span>
        </span>
        <h1 className="text-4xl text-neutral-50 md:text-5xl font-extrabold mb-4">
          اكتشف <span className="text-orange-500">فن</span>
          <br />
          التصوير الفوتوغرافي
        </h1>
        <p className="text-neutral-50 max-w-xl mb-8">
          انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link to="/blog" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-full shadow-md transition">
            استكشف المقالات →
          </Link>
          <Link to="/about" className="border border-gray-500 text-gray-300 hover:text-white hover:border-orange-500 py-3 px-6 rounded-full transition flex items-center gap-2 justify-center">
            اعرف المزيد
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl w-full">
          <div className="bg-gray-900 rounded-xl p-6 flex flex-col items-center">
            <span className="text-orange-500 text-2xl mb-2"><i className="fa-solid fa-pen-nib" /></span>
            <span className="text-xl text-neutral-50 font-bold">6</span>
            <span className="text-gray-400 text-sm">كاتب</span>
          </div>
          <div className="bg-gray-900 rounded-xl p-6 flex flex-col items-center">
            <span className="text-orange-500 text-2xl mb-2"><i className="fa-solid fa-folder" /></span>
            <span className="text-xl text-neutral-50 font-bold">{Object.keys(categoryCounts).length}</span>
            <span className="text-gray-400 text-sm">تصنيفات</span>
          </div>
          <div className="bg-gray-900 rounded-xl p-6 flex flex-col items-center">
            <span className="text-orange-500 text-2xl mb-2"><i className="fa-solid fa-user-group" /></span>
            <span className="text-xl text-neutral-50 font-bold">10+ ألف</span>
            <span className="text-gray-400 text-sm">قارئ</span>
          </div>
          <div className="bg-gray-900 rounded-xl p-6 flex flex-col items-center">
            <span className="text-orange-500 text-2xl mb-2"><i className="fa-solid fa-newspaper" /></span>
            <span className="text-xl text-neutral-50 font-bold">{posts.length}+</span>
            <span className="text-gray-400 text-sm">مقالة</span>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="bg-black py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-end mb-6">
            <span className="py-2 px-6 bg-gray-800 rounded-full text-sm text-orange-400 border border-amber-600">
              مميز <span className="animate-pulse">• •</span>
            </span>
          </div>
          <h1 className="text-4xl text-neutral-50 md:text-7xl font-extrabold text-right mb-4">مقالات مختارة</h1>
          <p className="text-gray-500 text-right md:text-xl">محتوى منتقى لبدء رحلة تعلمك</p>
          <div className="flex flex-col gap-8 mt-8">
            {showPosts.map((post) => (
              <div key={post.id} className="group w-full bg-neutral-900 border border-neutral-700 rounded-xl flex flex-col md:flex-row items-center gap-6 p-6 hover:border-amber-600 transition">
                <div className="flex-1 text-left">
                  <span className="inline-block mb-2 text-xs px-2 py-1 rounded text-amber-700 border border-amber-700">{post.category}</span>
                  <h5 className="text-xl text-white font-semibold mb-3">{post.title}</h5>
                  <p className="text-gray-400 text-sm mb-5">{post.excerpt}</p>
                  <Link to={`/blog/${post.slug}`} className="inline-flex items-center bg-orange-500 hover:bg-orange-600 text-white text-sm px-5 py-2.5 rounded-full transition">
                    اقرأ المقال →
                  </Link>
                </div>
                <div className="overflow-hidden rounded-xl md:w-1/2">
                  <img src={post.image} alt={post.title} className="w-full h-60 object-cover rounded-xl group-hover:scale-110 transition-transform duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex text-center justify-center mb-6">
            <span className="bg-gray-800 px-4 py-1 rounded-full text-sm text-orange-500 inline-flex items-center gap-2">
              التصنيفات <span className="animate-pulse">• •</span>
            </span>
          </div>
          <h1 className="text-4xl text-center text-neutral-50 md:text-5xl font-extrabold mb-8">استكشف حسب الموضوع</h1>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {CATEGORY_NAMES.map((name) => (
              <Link
                key={name}
                to={`/blog?category=${encodeURIComponent(name)}`}
                className="group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition border border-orange-500/20">
                    <i className="fa-solid fa-camera text-xl text-orange-500 group-hover:text-white transition" />
                  </div>
                  <h3 className="font-bold text-lg text-white mb-1">{name}</h3>
                  <p className="text-sm text-neutral-500 group-hover:text-white/80 transition">{categoryCounts[name] || 0} مقالة</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest */}
      <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-orange-500/5 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="bg-gray-800 px-4 py-3 rounded-full text-sm text-orange-500 inline-flex items-center gap-2 mb-4">
                الأحدث <span className="animate-pulse">• •</span>
              </span>
              <p className="text-neutral-500 max-w-lg">محتوى جديد طازج من المطبعة</p>
            </div>
            <Link to="/blog" className="group inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-400 transition">
              عرض جميع المقالات
              <svg className="w-5 h-5 group-hover:-translate-x-1 transition rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latest.map((post) => (
              <article key={post.id} className="group bg-[#161616] border border-[#262626] rounded-2xl overflow-hidden hover:border-orange-500/30 transition">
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
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition line-clamp-2">{post.title}</h3>
                    <p className="text-neutral-400 line-clamp-2 text-sm">{post.excerpt}</p>
                    <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[#262626]">
                      <img alt={post.author.name} className="w-9 h-9 rounded-full object-cover ring-2 ring-[#262626]" src={post.author.avatar} />
                      <div>
                        <p className="text-sm font-medium text-white">{post.author.name}</p>
                        <p className="text-xs text-neutral-500">{post.author.role}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="w-14 h-14 mx-auto bg-orange-600 rounded-full flex items-center justify-center mb-6">
            <svg className="w-8 h-8 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
              <path d="M48 64c-26.5 0-48 21.5-48 48 0 15.1 7.1 29.3 19.2 38.4l208 156c17.1 12.8 40.5 12.8 57.6 0l208-156c12.1-9.1 19.2-23.3 19.2-38.4 0-26.5-21.5-48-48-48L48 64zM0 196L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-188-198.4 148.8c-34.1 25.6-81.1 25.6-115.2 0L0 196z" />
            </svg>
          </div>
          <h2 className="text-white text-2xl font-semibold mb-3">
            اشترك في <span className="text-orange-500">نشرتنا الإخبارية</span>
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="ادخل بريدك الإلكتروني"
              className="flex-1 px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button type="button" className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg transition">
              اشترك الآن
            </button>
          </div>
          <p className="text-neutral-500 mt-4 text-sm">
            انضم لـ <span className="text-white font-medium">+10,000</span> مصور · بدون إزعاج · إلغاء الاشتراك في أي وقت
          </p>
        </div>
      </section>
    </div>
  );
}
