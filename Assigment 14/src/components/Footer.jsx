import { Link } from "react-router-dom";

const FOOTER_CATEGORIES = [
  { name: "إضاءة", to: "/blog?category=إضاءة" },
  { name: "بورتريه", to: "/blog?category=بورتريه" },
  { name: "مناظر طبيعية", to: "/blog?category=مناظر طبيعية" },
  { name: "تقنيات", to: "/blog?category=تقنيات" },
  { name: "معدات", to: "/blog?category=معدات" },
];

const FOOTER_LINKS = [
  { name: "الرئيسية", to: "/" },
  { name: "المدونة", to: "/blog" },
  { name: "من نحن", to: "/about" },
];

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-16" dir="rtl">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">ابقى على اطلاع</h3>
          <p className="text-sm mb-6">اشترك للحصول على أحدث المقالات والتحديثات.</p>
          <input type="email" placeholder="أدخل بريدك الإلكتروني" className="w-full mb-4 px-4 py-3 rounded-full bg-[#141414] border border-[#262626] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500" />
          <button type="button" className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-full transition">اشترك</button>
        </div>

        <div>
          <h3 className="text-white text-lg font-semibold mb-4">التصنيفات</h3>
          <ul className="space-y-3 text-sm">
            {FOOTER_CATEGORIES.map(({ name, to }) => (
              <li key={name}>
                <Link to={to} className="hover:text-white transition">{name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white text-lg font-semibold mb-4">استكشف</h3>
          <ul className="space-y-3 text-sm">
            {FOOTER_LINKS.map(({ name, to }) => (
              <li key={to}>
                <Link to={to} className="hover:text-white transition">{name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">ع</div>
            <span className="text-white text-lg font-semibold">عدسة</span>
          </div>
          <p className="text-sm mb-6 leading-relaxed">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-10 h-10 rounded-lg bg-[#141414] flex items-center justify-center hover:bg-orange-500 transition text-gray-400 hover:text-white" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a>
            <a href="#" className="w-10 h-10 rounded-lg bg-[#141414] flex items-center justify-center hover:bg-orange-500 transition text-gray-400 hover:text-white" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" /></a>
            <a href="#" className="w-10 h-10 rounded-lg bg-[#141414] flex items-center justify-center hover:bg-orange-500 transition text-gray-400 hover:text-white" aria-label="GitHub"><i className="fa-brands fa-github" /></a>
            <a href="#" className="w-10 h-10 rounded-lg bg-[#141414] flex items-center justify-center hover:bg-orange-500 transition text-gray-400 hover:text-white" aria-label="X"><i className="fa-brands fa-x-twitter" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-[#262626] mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-neutral-600">© 2026 عدسة. صنع بكل <i className="fa-solid fa-heart text-orange-500" /> جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-sm text-neutral-600 hover:text-orange-500 transition">سياسة الخصوصية</Link>
            <Link to="/terms" className="text-sm text-neutral-600 hover:text-orange-500 transition">شروط الخدمة</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
