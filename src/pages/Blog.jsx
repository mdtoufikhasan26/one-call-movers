import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Calendar, Clock, ArrowRight, Phone, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PHONE_HREF } from '../data/content';

const blogImages = {
  1: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
  2: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1000&q=80',
  3: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
};

const fullArticles = {
  en: {
    1: 'Moving a villa in Doha requires early planning. Start by decluttering room by room, use 5-ply double-wall moving boxes for kitchenware, label every carton with its destination room, and wrap glass and marble tops with corner protectors. For stress-free shifting, our 24/7 team brings all boxes and handles heavy lifting.',
    2: 'Modern wardrobes, king beds, and modular IKEA or Home Centre units can easily be damaged if dismantled with the wrong tools. Our professional carpenters number every panel, store screws in labeled bags, and reassemble your furniture level and sturdy in your new home.',
    3: 'Choosing the right vehicle saves both time and money. A 1.5-ton pickup is ideal for studio apartments or single-item deliveries, a 3-ton closed box truck fits 1–2 BHK flats, and a 5-ton closed truck is best for 3–5 bedroom villas or corporate offices across Qatar.',
  },
  ar: {
    1: 'يتطلب نقل الفيلا في الدوحة تخطيطاً مبكراً. ابدأ بفرز الغرف، واستخدم كراتين نقل مقواة من 5 طبقات لأدوات المطبخ، ورقّم كل صندوق باسم الغرفة، وغلّف الزجاج والرخام بواقيات الزوايا. فريقنا متاح 24/7 لتوفير الكراتين والقيام بكامل المهمة.',
    2: 'قد تتعرض الخزائن الحديثة والأسرة الكبيرة وأثاث إيكيا وهوم سنتر للتلف إذا تم فكها بأدوات غير مناسبة. يقوم نجارونا المحترفون بترقيم كل لوح وحفظ البراغي في أكياس مخصصة وإعادة التركيب بإحكام في منزلك الجديد.',
    3: 'اختيار المركبة المناسبة يوفر الوقت والمال. البيك أب 1.5 طن مثالي للاستوديوهات، والشاحنة المغلقة 3 طن تناسب الشقق من غرفة إلى غرفتين، بينما الشاحنة المغلقة 5 طن هي الأنسب للفلل والمكاتب في قطر.',
  },
};

export default function Blog() {
  const { t, lang, isRTL } = useLanguage();
  const ref = useRef(null);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.blog-anim',
        { y: 18 },
        { y: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out', clearProps: 'transform' }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  const featured = t.blog.posts[0];

  return (
    <div ref={ref} className="bg-white">
      {/* Header */}
      <section className="bg-[#F8FAFC] border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl blog-anim">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E85D1A]">
              {t.blog.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1E25A6] mt-2">
              {t.blog.title}
            </h1>
            <p className="text-slate-600 mt-3 text-base sm:text-lg">{t.blog.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="blog-anim bg-[#F8FAFC] rounded-3xl overflow-hidden border border-slate-200 grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:h-full bg-slate-200">
            <img
              src={blogImages[featured.id]}
              alt={featured.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-10 space-y-4">
            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="px-3 py-1 rounded-full bg-[#1E25A6] text-white">
                {featured.category}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Calendar className="w-3.5 h-3.5" />
                {featured.date}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                4 min
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
              {featured.title}
            </h2>
            <p className="text-slate-600 leading-relaxed">{featured.excerpt}</p>
            <button
              type="button"
              onClick={() => setSelectedPost(featured)}
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#E85D1A] hover:text-[#1E25A6] cursor-pointer"
            >
              <span>{t.blog.readMore}</span>
              <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </section>

      {/* All Posts Grid */}
      <section className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.blog.posts.map((post) => (
            <article
              key={post.id}
              className="blog-anim bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={blogImages[post.id]}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-bold mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#1E25A6]/10 text-[#1E25A6]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E85D1A] hover:text-[#1E25A6] cursor-pointer"
                >
                  <span>{t.blog.readMore}</span>
                  <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Article Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative space-y-4">
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              className="absolute top-5 end-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="inline-block px-3 py-1 rounded-full bg-[#1E25A6]/10 text-[#1E25A6] text-xs font-extrabold">
              {selectedPost.category} • {selectedPost.date}
            </span>
            <h3 className="text-2xl font-extrabold text-slate-900">{selectedPost.title}</h3>
            <p className="text-slate-600 leading-relaxed">{fullArticles[lang][selectedPost.id]}</p>
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link
                to="/contact"
                onClick={() => setSelectedPost(null)}
                className="text-sm font-bold text-[#1E25A6] hover:text-[#E85D1A]"
              >
                {t.servicesSection.requestQuote}
              </Link>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E85D1A] text-white text-sm font-bold"
              >
                <Phone className="w-4 h-4" />
                <span dir="ltr">{t.nav.callNow}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* CTA Banner */}
      <section className="py-14 bg-[#E85D1A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">{t.ctaBanner.title}</h2>
            <p className="text-orange-100 mt-1 text-sm sm:text-base">{t.ctaBanner.subtitle}</p>
          </div>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#1E25A6] hover:bg-[#151B7E] text-white font-extrabold text-base shadow-xl shrink-0 transition-colors"
          >
            <Phone className="w-5 h-5 text-[#FACC15]" />
            <span dir="ltr">{t.ctaBanner.button}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
