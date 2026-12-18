import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Phone,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  MapPin,
  Star,
  ChevronDown,
  Truck,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/content';
import ServiceIcon from '../components/ServiceIcon';

gsap.registerPlugin(ScrollTrigger);

const extraHomeData = {
  en: {
    stepsEyebrow: 'Simple Process',
    stepsTitle: 'How Our Moving Process Works',
    steps: [
      {
        num: '01',
        title: 'Call or Book Online',
        desc: 'Call 66749085 or send your move details. Get a transparent, no-obligation quote in minutes.',
      },
      {
        num: '02',
        title: 'Packing & Carpentry',
        desc: 'Our team arrives on time with moving boxes, protective wrap, and skilled carpenters.',
      },
      {
        num: '03',
        title: 'Safe Shifting & Setup',
        desc: 'We transport everything in clean trucks and reassemble your furniture in your new home.',
      },
    ],
    areasEyebrow: 'Coverage Across Qatar',
    areasTitle: 'Serving Every Neighborhood in Doha & Beyond',
    areas: [
      'Doha',
      'Lusail',
      'The Pearl-Qatar',
      'West Bay',
      'Al Wakrah',
      'Al Waab',
      'Al Sadd',
      'Al Khor',
      'Dukhan',
      'Mesaieed',
    ],
    testimonialsEyebrow: 'Client Reviews',
    testimonialsTitle: 'Trusted by Families & Businesses in Qatar',
    testimonials: [
      {
        name: 'Ahmed Al-Mansoori',
        area: 'Al Waab, Doha',
        text: 'Moved our 4-bedroom villa in one day. The carpenters dismantled and reassembled every wardrobe perfectly. Very professional!',
      },
      {
        name: 'Sarah Johnson',
        area: 'The Pearl-Qatar',
        text: 'Super clean service! They brought strong moving boxes, wrapped all fragile kitchen items, and arrived right on time.',
      },
      {
        name: 'Mohammed Khalid',
        area: 'Lusail',
        text: 'Called 66749085 for an urgent office shift. Fast response, fair price, and zero damage. Highly recommended.',
      },
    ],
    faqEyebrow: 'Common Questions',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'Do you provide moving boxes and packing materials?',
        a: 'Yes! We supply heavy-duty moving boxes, bubble wrap, stretch film, and tape for all home and office moves.',
      },
      {
        q: 'Are carpenters included for bed and wardrobe assembly?',
        a: 'Yes, our experienced furniture carpenters dismantle and reassemble beds, wardrobes, IKEA/Home Centre units, and curtains.',
      },
      {
        q: 'Do you operate on Fridays and late at night?',
        a: 'Yes, we provide 24/7 Service Everyday across Doha and all of Qatar, including weekends and public holidays.',
      },
      {
        q: 'Can I rent just a pickup truck or labour without full shifting?',
        a: 'Absolutely. You can book our Rent Truck/Pickup service or Labour Service separately on an hourly or daily basis.',
      },
    ],
  },
  ar: {
    stepsEyebrow: 'خطوات بسيطة',
    stepsTitle: 'كيف تتم عملية النقل معنا؟',
    steps: [
      {
        num: '01',
        title: 'اتصل أو اطلب تسعيرة',
        desc: 'اتصل على 66749085 أو أرسل تفاصيل نقلك واحصل على عرض سعر واضح خلال دقائق.',
      },
      {
        num: '02',
        title: 'التغليف والنجارة',
        desc: 'يصل فريقنا في الموعد مع كراتين النقل، مواد التغليف، والنجارين المحترفين.',
      },
      {
        num: '03',
        title: 'النقل الآمن والتركيب',
        desc: 'ننقل ممتلكاتك بشاحنات نظيفة ونعيد تركيب الأثاث وترتيبه في منزلك الجديد.',
      },
    ],
    areasEyebrow: 'تغطية شاملة',
    areasTitle: 'نخدم جميع مناطق الدوحة وأنحاء قطر',
    areas: [
      'الدوحة',
      'لوسيل',
      'اللؤلؤة قطر',
      'الخليج الغربي',
      'الوكرة',
      'الوعب',
      'السد',
      'الخور',
      'دخان',
      'مسيعيد',
    ],
    testimonialsEyebrow: 'آراء العملاء',
    testimonialsTitle: 'موثوقون من العائلات والشركات في قطر',
    testimonials: [
      {
        name: 'أحمد المنصوري',
        area: 'الوعب، الدوحة',
        text: 'نقلوا فيلتنا المكونة من 4 غرف في يوم واحد. النجارون فكوا وركبوا جميع الخزائن بدقة عالية. خدمة ممتازة!',
      },
      {
        name: 'سارة جونسون',
        area: 'اللؤلؤة قطر',
        text: 'خدمة نظيفة جداً! أحضروا كراتين قوية وغلفوا جميع الأغراض الزجاجية بعناية والتزموا بالموعد.',
      },
      {
        name: 'محمد خالد',
        area: 'لوسيل',
        text: 'اتصلت على 66749085 لنقل مكتب عاجل. استجابة سريعة وسعر مناسب وبدون أي خدش. أنصح بهم بشدة.',
      },
    ],
    faqEyebrow: 'الأسئلة الشائعة',
    faqTitle: 'إجابات على أكثر الأسئلة شيوعاً',
    faqs: [
      {
        q: 'هل توفرون كراتين ومواد التغليف؟',
        a: 'نعم! نوفر كراتين نقل مقواة، فقاعات تغليف، نايلون، وشريط لاصق لجميع عمليات نقل المنازل والمكاتب.',
      },
      {
        q: 'هل تشمل الخدمة نجارين لفك وتركيب الأثاث؟',
        a: 'نعم، لدينا نجارون محترفون لفك وتركيب الأسرة والخزائن وأثاث إيكيا وهوم سنتر والستائر.',
      },
      {
        q: 'هل تعملون يوم الجمعة وفي أوقات متأخرة؟',
        a: 'نعم، نقدم خدمة 24/7 يومياً في الدوحة وجميع أنحاء قطر بما في ذلك عطلات نهاية الأسبوع.',
      },
      {
        q: 'هل يمكنني استئجار بيك أب أو عمال فقط؟',
        a: 'بالتأكيد. يمكنك حجز خدمة تأجير الشاحنة/البيك أب أو خدمة العمالة بشكل منفصل بالساعة أو باليوم.',
      },
    ],
  },
};

export default function Home() {
  const { t, lang, isRTL } = useLanguage();
  const extra = extraHomeData[lang];
  const rootRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="bg-white">
      {/* 1. Clean Hero Section */}
      <section className="relative bg-[#F8FAFC] border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E25A6]/10 text-[#1E25A6] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-[#E85D1A]" />
                <span>{t.hero.pill}</span>
              </div>

              <h1 className="hero-stagger text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                {t.hero.title}
              </h1>

              <p className="hero-stagger text-base sm:text-lg text-slate-600 leading-relaxed">
                {t.hero.subtitle}
              </p>

              <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#E85D1A] hover:bg-[#D14E10] text-white font-bold text-base shadow-lg shadow-orange-500/25 transition-all"
                >
                  <Phone className="w-5 h-5" />
                  <span dir="ltr">{t.hero.ctaPrimary}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-base transition-all"
                >
                  <span>{t.servicesSection.requestQuote}</span>
                  <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                </Link>
              </div>

              <div className="hero-stagger flex items-center gap-6 pt-4 text-sm font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E85D1A]" />
                  {t.brand.badge24}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#1E25A6]" />
                  {t.brand.location}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 hero-stagger">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-100 aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1200&q=80"
                  alt="Qatar Best Movers And Packers Service"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-2xl p-4 flex items-center justify-between shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#1E25A6] text-white flex items-center justify-center shrink-0">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#E85D1A] uppercase">
                        {t.brand.tagline}
                      </div>
                      <div className="text-sm font-extrabold text-slate-900">
                        {t.brand.badge24}
                      </div>
                    </div>
                  </div>
                  <a
                    href={PHONE_HREF}
                    className="px-4 py-2 rounded-lg bg-[#E85D1A] text-white text-sm font-extrabold"
                    dir="ltr"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Stats Strip */}
      <section className="bg-[#1E25A6] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {t.hero.stats.map((stat, i) => (
              <div key={i}>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#FACC15]" dir="ltr">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-blue-100 mt-1 font-medium">{stat.label}</div>
              </div>
            ))}
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#FACC15]" dir="ltr">
                5,000+
              </div>
              <div className="text-xs sm:text-sm text-blue-100 mt-1 font-medium">
                {lang === 'ar' ? 'عملية نقل ناجحة' : 'Successful Moves'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E85D1A]">
              {t.servicesSection.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              {t.servicesSection.title}
            </h2>
            <p className="text-slate-600 mt-2">{t.servicesSection.subtitle}</p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E25A6] hover:text-[#E85D1A] shrink-0"
          >
            <span>{t.servicesSection.viewAll}</span>
            <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.map((service) => (
            <div
              key={service.id}
              className="group bg-[#F8FAFC] hover:bg-white rounded-2xl p-7 border border-slate-200/80 hover:border-[#1E25A6]/30 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#1E25A6] group-hover:bg-[#E85D1A] text-white flex items-center justify-center mb-5 transition-colors">
                  <ServiceIcon id={service.id} className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{service.shortDesc}</p>
              </div>
              <Link
                to={`/services#${service.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E25A6] group-hover:text-[#E85D1A]"
              >
                <span>{t.servicesSection.requestQuote}</span>
                <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 4. How It Works (3 Steps) */}
      <section className="py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E85D1A]">
              {extra.stepsEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              {extra.stepsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {extra.steps.map((step) => (
              <div key={step.num} className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm">
                <div className="text-4xl font-extrabold text-[#1E25A6]/15 mb-4" dir="ltr">
                  {step.num}
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#E85D1A]">
            {t.whyUs.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            {t.whyUs.title}
          </h2>
          <p className="text-slate-600 mt-3">{t.whyUs.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.whyUs.items.map((item, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
              <div className="w-10 h-10 rounded-xl bg-[#E85D1A]/10 text-[#E85D1A] flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Service Areas in Qatar */}
      <section className="py-16 bg-[#1E25A6] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#FACC15]">
            {extra.areasEyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-2 mb-8">{extra.areasTitle}</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {extra.areas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-semibold"
              >
                <MapPin className="w-3.5 h-3.5 text-[#FACC15]" />
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="py-20 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E85D1A]">
              {extra.testimonialsEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              {extra.testimonialsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {extra.testimonials.map((item, idx) => (
              <div key={idx} className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm">
                <div className="flex gap-1 text-[#FACC15] mb-4">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed mb-5">"{item.text}"</p>
                <div className="font-extrabold text-slate-900 text-sm">{item.name}</div>
                <div className="text-xs text-slate-500">{item.area}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#E85D1A]">
            {extra.faqEyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            {extra.faqTitle}
          </h2>
        </div>

        <div className="space-y-3">
          {extra.faqs.map((faq, idx) => (
            <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full px-6 py-4 text-start flex items-center justify-between gap-4 font-bold text-slate-900 hover:bg-slate-50 cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 9. Final CTA Banner */}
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
