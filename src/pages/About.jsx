import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import {
  ShieldCheck,
  Award,
  Phone,
  CheckCircle2,
  Users,
  Truck,
  Clock,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/content';

const aboutExtra = {
  en: {
    heroBadge: 'Based in Doha, Serving All Qatar',
    storyEyebrow: 'Our Story',
    storyTitle: 'Built for Seamless Relocation Across Doha & Qatar',
    storyP1:
      'Founded in Doha, Qatar Best Movers And Packers Service has grown into one of the most trusted names for residential, villa, and commercial relocations across the country.',
    storyP2:
      'We understand the unique requirements of moving in Qatar—from high-rise apartments in West Bay and The Pearl-Qatar to family villas in Al Waab, Lusail, and Al Wakrah. Our trained crews, skilled carpenters, and GPS-tracked trucks ensure every move is handled with precision.',
    valuesEyebrow: 'Our Core Values',
    valuesTitle: 'What Sets Us Apart in Qatar',
    values: [
      {
        title: 'Punctuality & Speed',
        desc: 'We respect your time. Our crews arrive on schedule and complete moves efficiently.',
      },
      {
        title: 'Complete Protection',
        desc: 'Multi-layer bubble wrap, blankets, and sturdy moving boxes keep your valuables safe.',
      },
      {
        title: 'Honest Pricing',
        desc: 'Clear upfront quotes with zero hidden fees—affordable rates for every budget.',
      },
    ],
    stats: [
      { value: '10+', label: 'Years in Qatar' },
      { value: '5,000+', label: 'Moves Completed' },
      { value: '24/7', label: 'Everyday Service' },
      { value: '100%', label: 'Customer Satisfaction' },
    ],
    fleetEyebrow: 'Our Team & Fleet',
    fleetTitle: 'Ready for Any Move — Big or Small',
    fleetDesc:
      'From 1.5-ton pickups for quick deliveries to 5-ton closed box trucks for full villa relocations, our fleet and uniformed crew are ready 24 hours a day.',
    fleetPoints: [
      'Trained & uniformed moving specialists',
      'Expert furniture carpenters for IKEA & Home Centre',
      'Clean, GPS-tracked closed trucks & pickups',
      '24/7 support including Fridays & holidays',
    ],
  },
  ar: {
    heroBadge: 'مقرنا الدوحة ونخدم جميع أنحاء قطر',
    storyEyebrow: 'قصتنا',
    storyTitle: 'تأسسنا لتقديم تجربة نقل سلسة في الدوحة وقطر',
    storyP1:
      'تأسست شركة أفضل خدمات النقل والتغليف في قطر في الدوحة، وأصبحت من أكثر الأسماء موثوقية لنقل المنازل والفلل والمكاتب في جميع أنحاء الدولة.',
    storyP2:
      'نحن نتفهم متطلبات النقل الخاصة في قطر — من الأبراج السكنية في الخليج الغربي واللؤلؤة قطر إلى الفلل العائلية في الوعب ولوسيل والوكرة. فرقنا المدربة والنجارون المحترفون يضمنون نقل أثاثك بأعلى دقة.',
    valuesEyebrow: 'قيمنا الأساسية',
    valuesTitle: 'ما يميزنا في قطر',
    values: [
      {
        title: 'الالتزام بالمواعيد',
        desc: 'نحترم وقتك. يصل فريقنا في الموعد المحدد وينجز النقل بكفاءة عالية.',
      },
      {
        title: 'حماية شاملة',
        desc: 'تغليف متعدد الطبقات بالفقاعات والبطانيات وكراتين قوية لحماية ممتلكاتك.',
      },
      {
        title: 'أسعار شفافة وعادلة',
        desc: 'عروض أسعار واضحة بدون أي رسوم خفية — أسعار مناسبة للجميع.',
      },
    ],
    stats: [
      { value: '10+', label: 'سنوات خبرة في قطر' },
      { value: '5,000+', label: 'عملية نقل ناجحة' },
      { value: '24/7', label: 'خدمة يومية' },
      { value: '100%', label: 'رضا العملاء' },
    ],
    fleetEyebrow: 'فريقنا وأسطولنا',
    fleetTitle: 'جاهزون لأي عملية نقل — كبيرة أو صغيرة',
    fleetDesc:
      'من سيارات البيك أب 1.5 طن للتوصيل السريع إلى الشاحنات المغلقة 5 طن لنقل الفلل الكاملة، أسطولنا وفريقنا جاهزون على مدار الساعة.',
    fleetPoints: [
      'فريق نقل مدرب بزي موحد',
      'نجارون محترفون لأثاث إيكيا وهوم سنتر',
      'شاحنات مغلقة وسيارات بيك أب نظيفة',
      'خدمة 24/7 بما في ذلك يوم الجمعة والعطلات',
    ],
  },
};

export default function About() {
  const { t, lang, isRTL } = useLanguage();
  const extra = aboutExtra[lang];
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-anim', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="bg-white">
      {/* 1. About Hero with Doha Skyline */}
      <section className="relative bg-[#1E25A6] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=80"
            alt="Doha Qatar Skyline"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E25A6]/95 via-[#1E25A6]/85 to-[#1E25A6]/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl about-anim space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-[#FACC15]">
              <MapPin className="w-3.5 h-3.5" />
              {extra.heroBadge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">{t.about.title}</h1>
            <p className="text-base sm:text-lg text-blue-100 leading-relaxed">{t.about.p1}</p>
          </div>
        </div>
      </section>

      {/* 2. Stats Strip */}
      <section className="bg-[#F8FAFC] border-b border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {extra.stats.map((s, i) => (
              <div key={i} className="about-anim">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#1E25A6]" dir="ltr">
                  {s.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Story (Split with Doha/Qatar Vibe Image) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 about-anim">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1200&q=80"
                alt="Qatar Relocation & Moving Experts"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 about-anim space-y-5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E85D1A]">
              {extra.storyEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              {extra.storyTitle}
            </h2>
            <p className="text-slate-600 leading-relaxed">{extra.storyP1}</p>
            <p className="text-slate-600 leading-relaxed">{extra.storyP2}</p>
            <div className="pt-2">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1E25A6] hover:bg-[#151B7E] text-white font-bold text-sm transition-colors"
              >
                <span>{t.servicesSection.viewAll}</span>
                <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Mission, Promise & Core Values */}
      <section className="py-20 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#1E25A6] text-white flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">{t.about.missionTitle}</h3>
              <p className="text-slate-600 leading-relaxed">{t.about.missionDesc}</p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#E85D1A] text-white flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">{t.about.visionTitle}</h3>
              <p className="text-slate-600 leading-relaxed">{t.about.visionDesc}</p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E85D1A]">
              {extra.valuesEyebrow}
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">{extra.valuesTitle}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {extra.values.map((val, idx) => (
              <div key={idx} className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-extrabold text-[#1E25A6] mb-2">{val.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Fleet & Team Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E85D1A]">
              {extra.fleetEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {extra.fleetTitle}
            </h2>
            <p className="text-slate-600 leading-relaxed">{extra.fleetDesc}</p>
            <ul className="space-y-3 pt-2">
              {extra.fleetPoints.map((pt, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-[#E85D1A] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-[#1E25A6] text-white space-y-2">
                <Truck className="w-8 h-8 text-[#FACC15]" />
                <div className="font-extrabold text-lg">3-Ton & 5-Ton</div>
                <div className="text-xs text-blue-100">Closed Box Trucks & Pickups</div>
              </div>
              <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-2">
                <Users className="w-8 h-8 text-[#E85D1A]" />
                <div className="font-extrabold text-lg text-slate-900">Skilled Crew</div>
                <div className="text-xs text-slate-600">Packers, Labour & Carpenters</div>
              </div>
              <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-2">
                <Clock className="w-8 h-8 text-[#1E25A6]" />
                <div className="font-extrabold text-lg text-slate-900">24/7 Service</div>
                <div className="text-xs text-slate-600">Day, Night & Fridays</div>
              </div>
              <div className="p-6 rounded-2xl bg-[#E85D1A] text-white space-y-2">
                <Phone className="w-8 h-8 text-white" />
                <div className="font-extrabold text-lg" dir="ltr">{PHONE_DISPLAY}</div>
                <div className="text-xs text-orange-100">Instant Quote Hotline</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Banner */}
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
