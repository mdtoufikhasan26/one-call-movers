import { useEffect, useRef, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import gsap from 'gsap';
import {
  Phone,
  CheckCircle2,
  ArrowRight,
  Clock,
  ShieldCheck,
  MapPin,
  ChevronRight,
  ChevronDown,
  Wrench,
  BadgeDollarSign,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/content';
import ServiceIcon from '../components/ServiceIcon';

const serviceImages = {
  'moving-furniture':
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  'moving-boxes':
    'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1200&q=80',
  'carpenter-service':
    'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80',
  'labour-service':
    'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
  'rent-truck-pickup':
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
};

const serviceRichDetails = {
  'moving-furniture': {
    en: {
      idealFor: ['Villas & Townhouses', 'High-Rise Apartments', 'Corporate Offices', 'Hotel & Majlis Furniture'],
      materials: [
        'Heavy-duty padded moving blankets',
        'Multi-layer bubble wrap & corner protectors',
        'Industrial stretch film against dust & humidity',
        'Straps & trolleys for safe heavy lifting',
      ],
      steps: [
        { title: 'Free Assessment', desc: 'Share your furniture list via call or WhatsApp on 66749085.' },
        { title: 'Protective Wrapping', desc: 'We wrap sofas, beds, glass tables, and wardrobes before lifting.' },
        { title: 'Careful Loading', desc: 'Secured inside clean closed trucks with padded dividers.' },
        { title: 'Room Placement', desc: 'Placed exactly where you want in your new Qatar home.' },
      ],
      pricingNote: 'Pricing depends on volume (studio, 1-3 BHK, or villa) and distance. Call 66749085 for an instant fixed quote.',
      faqs: [
        { q: 'Do you protect leather sofas and glass dining tables?', a: 'Yes, we use corner guards, thick bubble wrap, and padded blankets for all delicate surfaces.' },
        { q: 'Can you move furniture between floors in West Bay or The Pearl?', a: 'Yes, our crew coordinates with building security and service elevators for smooth high-rise moves.' },
      ],
    },
    ar: {
      idealFor: ['الفلل والمنازل', 'الشقق والأبراج السكنية', 'المكاتب والشركات', 'أثاث المجالس والفنادق'],
      materials: [
        'بطانيات حماية سميكة مبطنة',
        'لفائف فقاعات متعددة الطبقات وحماية للزوايا',
        'نايلون تغليف صناعي ضد الغبار والرطوبة',
        'أحزمة وعربات نقل للأوزان الثقيلة',
      ],
      steps: [
        { title: 'تقييم مجاني', desc: 'شاركنا قائمة الأثاث عبر الاتصال أو واتساب على 66749085.' },
        { title: 'تغليف وقائي', desc: 'نغلف الكنب والأسرة والطاولات الزجاجية والخزائن قبل النقل.' },
        { title: 'تحميل آمن', desc: 'تثبيت الأثاث داخل شاحنات مغلقة ونظيفة.' },
        { title: 'ترتيب في الغرف', desc: 'نضع كل قطعة في المكان الذي تختاره في منزلك الجديد.' },
      ],
      pricingNote: 'تعتمد الأسعار على حجم الأثاث (استوديو، شقة، أو فيلا) والمسافة. اتصل على 66749085 لتسعيرة فورية.',
      faqs: [
        { q: 'هل تحمون الكنب الجلدي والطاولات الزجاجية؟', a: 'نعم، نستخدم واقيات زوايا وفقاعات تغليف سميكة وبطانيات مبطنة لجميع القطع الحساسة.' },
        { q: 'هل تنقلون الأثاث في أبراج الخليج الغربي واللؤلؤة؟', a: 'نعم، فريقنا ينسق مع إدارة المبنى ومصاعد الخدمة لنقل سلس وسريع.' },
      ],
    },
  },
  'moving-boxes': {
    en: {
      idealFor: ['Kitchen & Glassware', 'Wardrobe & Clothes', 'Books & Documents', 'Electronics & Decor'],
      materials: [
        '5-ply double-wall corrugated moving boxes',
        'Hanging wardrobe cartons for suits & abayas',
        'Fragile stickers & room-by-room markers',
        'Heavy-duty packing tape & kraft paper',
      ],
      steps: [
        { title: 'Box Delivery', desc: 'We deliver the right number of boxes to your doorstep in Doha.' },
        { title: 'Systematic Packing', desc: 'Items sorted by room with extra cushioning for fragiles.' },
        { title: 'Clear Labeling', desc: 'Every box is labeled by room and priority for easy unpacking.' },
        { title: 'Safe Transport', desc: 'Stacked securely in our trucks to prevent crushing.' },
      ],
      pricingNote: 'Available as standalone box bundles or included with our full packing & moving packages.',
      faqs: [
        { q: 'Can I buy moving boxes without hiring a truck?', a: 'Yes, we deliver moving boxes anywhere in Doha and Qatar.' },
        { q: 'Do your packers pack kitchenware and clothes?', a: 'Yes, our trained packers handle everything cleanly and systematically.' },
      ],
    },
    ar: {
      idealFor: ['أدوات المطبخ والزجاج', 'الملابس والعبايات', 'الكتب والمستندات', 'الإلكترونيات والتحف'],
      materials: [
        'كراتين مقواة مزدوجة السماكة (5 طبقات)',
        'صناديق تعليق خاصة للملابس الرسمية',
        'ملصقات "قابل للكسر" وأقلام ترقيم',
        'شريط لاصق قوي وورق تغليف',
      ],
      steps: [
        { title: 'توصيل الكراتين', desc: 'نوصل العدد المناسب من الكراتين إلى باب منزلك في الدوحة.' },
        { title: 'تعبئة منظمة', desc: 'فرز الأغراض حسب الغرف مع حماية إضافية للزجاج.' },
        { title: 'ترقيم واضح', desc: 'تسمية كل صندوق حسب الغرفة لتسهيل الفتح والترتيب.' },
        { title: 'نقل آمن', desc: 'رص الصناديق بشكل آمن داخل الشاحنة.' },
      ],
      pricingNote: 'متوفرة كباقات كراتين منفصلة أو ضمن باقات النقل والتغليف الشاملة.',
      faqs: [
        { q: 'هل يمكنني شراء كراتين النقل فقط بدون شاحنة؟', a: 'نعم، نوصل كراتين النقل إلى أي مكان في الدوحة وقطر.' },
        { q: 'هل يقوم فريقكم بتعبئة المطبخ والملابس؟', a: 'نعم، فريقنا المدرب يتولى التعبئة والترتيب بعناية فائقة.' },
      ],
    },
  },
  'carpenter-service': {
    en: {
      idealFor: ['King & Queen Beds', 'Sliding Wardrobes', 'IKEA & Home Centre', 'Curtains, TVs & Shelves'],
      materials: [
        'Cordless drills & precision torque drivers',
        'Labeled hardware bags for screws & bolts',
        'Spirit levels for wall-mounted TVs & frames',
        'Wood-safe padding & protective mats',
      ],
      steps: [
        { title: 'Inspection', desc: 'Our carpenter checks joints, hinges, and hardware before dismantling.' },
        { title: 'Careful Dismantling', desc: 'Panels are numbered and screws stored in labeled bags.' },
        { title: 'Safe Relocation', desc: 'Panels wrapped individually to avoid scratches.' },
        { title: 'Precision Reassembly', desc: 'Rebuilt level, tight, and sturdy in your new room.' },
      ],
      pricingNote: 'Charged per item or included in full house-shifting packages. Call 66749085 for a quick estimate.',
      faqs: [
        { q: 'Do you assemble new IKEA or Home Centre furniture?', a: 'Yes, we assemble both brand-new flat-pack furniture and existing bedroom sets.' },
        { q: 'Can your carpenter mount curtains and wall TVs?', a: 'Yes, we bring drills and wall anchors for curtains, TVs, and mirrors.' },
      ],
    },
    ar: {
      idealFor: ['الأسرة الكبيرة والمزدوجة', 'الخزائن السحابة', 'أثاث إيكيا وهوم سنتر', 'الستائر والشاشات والرفوف'],
      materials: [
        'معدات فك وتركيب كهربائية دقيقة',
        'أكياس مرقمة لحفظ البراغي والمفصلات',
        'ميزان ليزر لتركيب الشاشات والستائر',
        'أغطية حماية للأخشاب',
      ],
      steps: [
        { title: 'فحص القطع', desc: 'يفحص النجار المفصلات والهيكل قبل البدء بالفك.' },
        { title: 'فك منظم', desc: 'ترقيم الألواح وحفظ البراغي في أكياس مخصصة.' },
        { title: 'نقل آمن', desc: 'تغليف الألواح الخشبية لمنع أي خدش.' },
        { title: 'تركيب متقن', desc: 'إعادة التركيب بإحكام واستقامة تامة في غرفتك الجديدة.' },
      ],
      pricingNote: 'التسعير حسب القطعة أو ضمن باقة النقل الكاملة. اتصل على 66749085 لتسعيرة سريعة.',
      faqs: [
        { q: 'هل تركبون أثاث إيكيا وهوم سنتر الجديد؟', a: 'نعم، نركب الأثاث الجديد بالكرتون وكذلك غرف النوم المستعملة.' },
        { q: 'هل يقوم النجار بتركيب الستائر والشاشات على الجدار؟', a: 'نعم، نحضر المثقاب والبراغي المناسبة للستائر والشاشات والمرايا.' },
      ],
    },
  },
  'labour-service': {
    en: {
      idealFor: ['Container Unloading', 'Warehouse Shifting', 'Heavy Appliances', 'Internal Home Rearranging'],
      materials: [
        'Uniformed, physically fit moving helpers',
        'Heavy-duty hand trucks & dollies',
        'Lifting straps for fridges, washing machines & safes',
        'Protective gloves & safety footwear',
      ],
      steps: [
        { title: 'Book Crew Size', desc: 'Choose 2, 4, or 6+ helpers based on your job.' },
        { title: 'On-Time Arrival', desc: 'Our team arrives at your home, warehouse, or port.' },
        { title: 'Safe Heavy Lifting', desc: 'Disciplined lifting without damaging walls or floors.' },
        { title: 'Clean Finish', desc: 'Everything placed neatly where you instruct.' },
      ],
      pricingNote: 'Flexible hourly, half-day, or full-day rates per helper. Call 66749085 anytime.',
      faqs: [
        { q: 'Can I hire labour just for rearranging furniture inside my villa?', a: 'Yes! Many clients book 2–4 helpers for a few hours for internal shifting.' },
        { q: 'Do your helpers speak English and Arabic?', a: 'Yes, our team leaders communicate clearly in both English and Arabic.' },
      ],
    },
    ar: {
      idealFor: ['تفريغ الحاويات', 'نقل المستودعات', 'الأجهزة الثقيلة', 'ترتيب الأثاث الداخلي'],
      materials: [
        'عمال نقل مدربون بزي موحد',
        'عربات نقل يدوية للأحمال الثقيلة',
        'أحزمة رفع للثلاجات والغسالات والخزائن',
        'قفازات وأحذية سلامة مهنية',
      ],
      steps: [
        { title: 'تحديد عدد العمال', desc: 'اختر 2، 4، أو 6+ عمال حسب حجم العمل.' },
        { title: 'الوصول في الموعد', desc: 'يصل فريقنا إلى منزلك أو مستودعك في الوقت المحدد.' },
        { title: 'رفع ونقل آمن', desc: 'نقل منظم دون خدش الجدران أو الأرضيات.' },
        { title: 'إنهاء مرتب', desc: 'وضع جميع الأغراض في المكان المطلوب.' },
      ],
      pricingNote: 'أسعار مرنة بالساعة أو نصف اليوم أو اليوم الكامل. اتصل على 66749085.',
      faqs: [
        { q: 'هل يمكنني طلب عمال فقط لترتيب الأثاث داخل الفيلا؟', a: 'نعم! يمكنك حجز 2 إلى 4 عمال لبضع ساعات للترتيب الداخلي.' },
        { q: 'هل يتحدث العمال العربية والإنجليزية؟', a: 'نعم، مشرفو الفرق يتواصلون بالعربية والإنجليزية بوضوح.' },
      ],
    },
  },
  'rent-truck-pickup': {
    en: {
      idealFor: ['1.5-Ton Open Pickup', '3-Ton Closed Box Truck', '5-Ton Closed Box Truck', 'Same-Day Qatar Delivery'],
      materials: [
        'Clean, weather-proof closed box trucks',
        'Open pickups for tall or oversized cargo',
        'Experienced Qatar-licensed drivers',
        'Tie-down ropes & loading ramps',
      ],
      steps: [
        { title: 'Select Vehicle', desc: 'Tell us what you are moving and we recommend the right truck size.' },
        { title: 'Fast Dispatch', desc: 'Truck & driver dispatched to your location 24/7.' },
        { title: 'Secure Transport', desc: 'Direct point-to-point delivery across Doha & Qatar.' },
        { title: 'On-Time Drop-Off', desc: 'Safe arrival with optional loading/unloading helpers.' },
      ],
      pricingNote: 'Transparent per-trip or daily rental rates across Doha, Lusail, Al Wakrah, Al Khor & Dukhan.',
      faqs: [
        { q: 'Does the truck rental include a driver?', a: 'Yes, all our trucks and pickups come with an experienced, licensed Qatar driver.' },
        { q: 'Can I book a pickup on short notice at night or on Friday?', a: 'Yes, we operate 24/7 everyday including Fridays and public holidays.' },
      ],
    },
    ar: {
      idealFor: ['بيك أب مفتوح 1.5 طن', 'شاحنة مغلقة 3 طن', 'شاحنة مغلقة 5 طن', 'توصيل سريع داخل قطر'],
      materials: [
        'شاحنات مغلقة نظيفة ومقاومة للعوامل الجوية',
        'سيارات بيك أب مفتوحة للأحمال الطويلة',
        'سائقون مرخصون وخبراء بطرق قطر',
        'حبال تثبيت ومنحدرات تحميل',
      ],
      steps: [
        { title: 'اختر المركبة', desc: 'أخبرنا بما تريد نقله وسنرشح لك الحجم الأنسب.' },
        { title: 'إرسال فوري', desc: 'تصل الشاحنة مع السائق إلى موقعك على مدار الساعة.' },
        { title: 'نقل مباشر وآمن', desc: 'توصيل سريع من نقطة إلى أخرى في الدوحة وقطر.' },
        { title: 'تسليم في الموعد', desc: 'وصول آمن مع إمكانية إضافة عمال للتحميل والتنزيل.' },
      ],
      pricingNote: 'أسعار واضحة للرحلة الواحدة أو الإيجار اليومي في الدوحة ولوسيل والوكرة والخور ودخان.',
      faqs: [
        { q: 'هل يشمل إيجار الشاحنة السائق؟', a: 'نعم، جميع شاحناتنا وسيارات البيك أب تأتي مع سائق محترف ومرخص.' },
        { q: 'هل يمكن الحجز ليلاً أو يوم الجمعة؟', a: 'نعم، نعمل 24/7 يومياً بما في ذلك يوم الجمعة والعطلات.' },
      ],
    },
  },
};

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const { t, lang, isRTL } = useLanguage();
  const ref = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  const service = t.services.find((s) => s.id === serviceId);
  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const rich = serviceRichDetails[serviceId][lang];
  const otherServices = t.services.filter((s) => s.id !== serviceId);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.sd-anim', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: 'power2.out',
      });
    }, ref);
    return () => ctx.revert();
  }, [serviceId]);

  return (
    <div ref={ref} className="bg-white">
      {/* 1. Breadcrumb + Hero */}
      <section className="bg-[#F8FAFC] border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="sd-anim flex items-center gap-2 text-xs font-bold text-slate-500 mb-6">
            <Link to="/" className="hover:text-[#1E25A6]">{t.nav.home}</Link>
            <ChevronRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
            <Link to="/services" className="hover:text-[#1E25A6]">{t.nav.services}</Link>
            <ChevronRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
            <span className="text-[#E85D1A]">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 sd-anim space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-[#1E25A6] text-white flex items-center justify-center shadow-md">
                <ServiceIcon id={service.id} className="w-7 h-7" />
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {service.fullDesc}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {rich.idealFor.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E85D1A] hover:bg-[#D14E10] text-white font-bold text-sm shadow-lg shadow-orange-500/20 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span dir="ltr">{t.nav.callNow}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-xl border border-[#1E25A6] text-[#1E25A6] hover:bg-[#1E25A6] hover:text-white font-bold text-sm transition-colors"
                >
                  <span>{t.servicesSection.requestQuote}</span>
                  <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 sd-anim">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 aspect-[4/3] bg-slate-100">
                <img
                  src={serviceImages[service.id]}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What's Included + Equipment/Materials */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="sd-anim bg-[#F8FAFC] rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-extrabold text-[#1E25A6] mb-6">
              {lang === 'ar' ? 'ماذا تشمل هذه الخدمة؟' : "What's Included"}
            </h2>
            <ul className="space-y-4">
              {service.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#E85D1A] shrink-0 mt-0.5" />
                  <span className="text-base font-semibold text-slate-800">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sd-anim bg-[#F8FAFC] rounded-2xl p-8 border border-slate-200">
            <h2 className="text-2xl font-extrabold text-[#1E25A6] mb-6 flex items-center gap-2">
              <Wrench className="w-6 h-6 text-[#E85D1A]" />
              {lang === 'ar' ? 'المعدات ومواد التغليف' : 'Equipment & Materials We Bring'}
            </h2>
            <ul className="space-y-4">
              {rich.materials.map((mat, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1E25A6] shrink-0 mt-0.5" />
                  <span className="text-base font-semibold text-slate-800">{mat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Step-by-Step Process */}
      <section className="py-16 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8 text-center">
            {lang === 'ar' ? 'كيف ننفذ هذه الخدمة؟' : 'How We Deliver This Service'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rich.steps.map((st, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="text-3xl font-extrabold text-[#1E25A6]/20 mb-3" dir="ltr">
                  0{idx + 1}
                </div>
                <h3 className="font-extrabold text-slate-900 mb-1.5">{st.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Transparent Pricing + Guarantees */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1E25A6] text-white rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[#FACC15] text-xs font-extrabold uppercase">
              <BadgeDollarSign className="w-4 h-4" />
              {lang === 'ar' ? 'أسعار واضحة بدون رسوم خفية' : 'Transparent Qatar Pricing'}
            </div>
            <h3 className="text-2xl font-extrabold">{service.title}</h3>
            <p className="text-blue-100 text-sm sm:text-base">{rich.pricingNote}</p>
          </div>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-[#E85D1A] hover:bg-[#D14E10] text-white font-extrabold shrink-0 transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span dir="ltr">+974 {PHONE_DISPLAY}</span>
          </a>
        </div>
      </section>

      {/* 5. Service-Specific FAQs */}
      <section className="pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 text-center">
          {lang === 'ar' ? 'أسئلة شائعة حول الخدمة' : 'Service FAQs'}
        </h2>
        <div className="space-y-3">
          {rich.faqs.map((faq, idx) => (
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

      {/* 6. Other Sub-Services */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-8">
            {lang === 'ar' ? 'خدماتنا الأخرى في قطر' : 'Explore Other Services'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherServices.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.id}`}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-[#1E25A6] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#1E25A6]/10 text-[#1E25A6] flex items-center justify-center mb-4">
                    <ServiceIcon id={item.id} className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{item.shortDesc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#E85D1A] mt-4">
                  {t.servicesSection.requestQuote}
                  <ArrowRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
