import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { CheckCircle2, Phone, ShieldCheck, Clock, MapPin, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PHONE_HREF } from '../data/content';
import ServiceIcon from '../components/ServiceIcon';

const serviceImages = {
  'moving-furniture':
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
  'moving-boxes':
    'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1000&q=80',
  'carpenter-service':
    'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1000&q=80',
  'labour-service':
    'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1000&q=80',
  'rent-truck-pickup':
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
};

const packagesData = {
  en: {
    eyebrow: 'Flexible Packages',
    title: 'Moving Packages Tailored for Qatar',
    subtitle: 'Whether you are moving a studio in West Bay or a 5-bedroom villa in Al Waab.',
    items: [
      {
        name: 'Studio / 1-BHK',
        tag: 'Quick Move',
        desc: 'Ideal for singles & couples in Doha, Lusail, or The Pearl.',
        features: ['1.5-Ton Pickup or 3-Ton Truck', '2 Trained Movers + 1 Carpenter', 'Moving Boxes & Bubble Wrap'],
      },
      {
        name: '2–3 BHK Apartment',
        tag: 'Most Popular',
        desc: 'Complete packing, carpentry, and safe shifting for families.',
        features: ['3-Ton or 5-Ton Closed Truck', '4 Trained Movers + 2 Carpenters', 'Full Furniture Dismantle & Assembly'],
      },
      {
        name: 'Full Villa / Office',
        tag: 'Commercial & Villa',
        desc: 'End-to-end relocation with dedicated supervisor and multi-truck fleet.',
        features: ['Multiple 5-Ton Closed Trucks', '6+ Crew & Senior Carpenters', 'Complete Packing, Labeling & Setup'],
      },
    ],
  },
  ar: {
    eyebrow: 'باقات مرنة',
    title: 'باقات نقل مصممة لاحتياجاتكم في قطر',
    subtitle: 'سواء كنت تنقل استوديو في الخليج الغربي أو فيلا من 5 غرف في الوعب.',
    items: [
      {
        name: 'استوديو / غرفة وصالة',
        tag: 'نقل سريع',
        desc: 'مثالي للأفراد والأزواج في الدوحة ولوسيل واللؤلؤة.',
        features: ['بيك أب 1.5 طن أو شاحنة 3 طن', '2 عمال نقل + 1 نجار', 'كراتين نقل وتغليف فقاعات'],
      },
      {
        name: 'شقة 2–3 غرف',
        tag: 'الأكثر طلباً',
        desc: 'تغليف كامل، نجارة، ونقل آمن للعائلات.',
        features: ['شاحنة مغلقة 3 أو 5 طن', '4 عمال نقل + 2 نجارين', 'فك وتركيب كامل للأثاث'],
      },
      {
        name: 'فيلا كاملة / مكتب',
        tag: 'فلل وشركات',
        desc: 'نقل متكامل مع مشرف مخصص وأسطول شاحنات.',
        features: ['عدة شاحنات مغلقة 5 طن', '6+ عمال ونجارين محترفين', 'تغليف وترقيم وترتيب شامل'],
      },
    ],
  },
};

export default function Services() {
  const { t, lang, isRTL } = useLanguage();
  const pkgs = packagesData[lang];
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-anim', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="bg-white">
      {/* 1. Services Hero */}
      <section className="bg-[#F8FAFC] border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl svc-anim">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E85D1A]">
              {t.servicesSection.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1E25A6] mt-2">
              {t.servicesSection.title}
            </h1>
            <p className="text-slate-600 mt-3 text-base sm:text-lg leading-relaxed">
              {t.servicesSection.subtitle}
            </p>
          </div>

          {/* Quick Jump Pills */}
          <div className="svc-anim flex flex-wrap gap-2.5 mt-8">
            {t.services.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-[#1E25A6] text-xs sm:text-sm font-bold text-slate-700 hover:text-[#1E25A6] shadow-xs transition-colors"
              >
                <ServiceIcon id={s.id} className="w-4 h-4 text-[#E85D1A]" />
                <span>{s.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Detailed 5 Sub-Services */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {t.services.map((service, idx) => {
          const reverse = idx % 2 === 1;
          return (
            <div
              key={service.id}
              id={service.id}
              className="svc-anim grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-24"
            >
              <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
                <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-200 aspect-[4/3] bg-slate-100">
                  <img
                    src={serviceImages[service.id]}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className={`lg:col-span-7 space-y-4 ${reverse ? 'lg:order-1' : ''}`}>
                <div className="inline-flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#1E25A6] text-white flex items-center justify-center">
                    <ServiceIcon id={service.id} className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {service.title}
                  </h2>
                </div>

                <p className="text-slate-600 leading-relaxed text-base">{service.fullDesc}</p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {service.features.map((feat, fIdx) => (
                    <li
                      key={fIdx}
                      className="flex items-center gap-2 text-sm font-semibold text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E85D1A] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-3">
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E85D1A] hover:bg-[#D14E10] text-white font-bold text-sm transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span dir="ltr">{t.nav.callNow}</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-[#1E25A6] text-[#1E25A6] hover:bg-[#1E25A6] hover:text-white font-bold text-sm transition-colors"
                  >
                    <span>{t.servicesSection.requestQuote}</span>
                    <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* 3. Moving Packages */}
      <section className="py-20 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E85D1A]">
              {pkgs.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              {pkgs.title}
            </h2>
            <p className="text-slate-600 mt-2">{pkgs.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pkgs.items.map((pkg, i) => (
              <div
                key={i}
                className={`rounded-2xl p-8 border flex flex-col justify-between ${
                  i === 1
                    ? 'bg-[#1E25A6] text-white border-[#1E25A6] shadow-xl'
                    : 'bg-white text-slate-900 border-slate-200 shadow-sm'
                }`}
              >
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold mb-4 ${
                      i === 1 ? 'bg-[#FACC15] text-[#111827]' : 'bg-orange-50 text-[#E85D1A]'
                    }`}
                  >
                    {pkg.tag}
                  </span>
                  <h3 className="text-2xl font-extrabold mb-2">{pkg.name}</h3>
                  <p className={`text-sm mb-6 ${i === 1 ? 'text-blue-100' : 'text-slate-600'}`}>
                    {pkg.desc}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((f, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-sm font-semibold">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            i === 1 ? 'text-[#FACC15]' : 'text-[#E85D1A]'
                          }`}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={PHONE_HREF}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm text-center transition-colors ${
                    i === 1
                      ? 'bg-[#E85D1A] hover:bg-[#D14E10] text-white'
                      : 'bg-[#1E25A6] hover:bg-[#151B7E] text-white'
                  }`}
                >
                  {t.servicesSection.requestQuote}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Guarantee Strip */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200">
            <Clock className="w-7 h-7 text-[#E85D1A] mx-auto mb-2" />
            <div className="font-extrabold text-slate-900">{t.brand.badge24}</div>
          </div>
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200">
            <ShieldCheck className="w-7 h-7 text-[#1E25A6] mx-auto mb-2" />
            <div className="font-extrabold text-slate-900">{t.whyUs.items[1].title}</div>
          </div>
          <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200">
            <MapPin className="w-7 h-7 text-[#E85D1A] mx-auto mb-2" />
            <div className="font-extrabold text-slate-900">{t.brand.location}</div>
          </div>
        </div>
      </section>

      {/* 5. CTA Banner */}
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
