import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-white mb-6">من نحن</h1>
        <p className="text-neutral-400 leading-relaxed mb-6">
          عدسة هي مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
        </p>
        <p className="text-neutral-400 leading-relaxed mb-8">
          نؤمن بأن التصوير فن يمكن تعلمه وممارسته بمتعة. من أساسيات الإضاءة والتكوين إلى تقنيات متقدمة في البورتريه والمناظر الطبيعية.
        </p>
        <Link to="/blog" className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-medium px-5 py-2.5 rounded-full transition">
          استكشف المقالات
          <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
