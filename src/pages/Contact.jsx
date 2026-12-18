import { useState } from 'react';
import { Phone, MapPin, Clock, MessageCircle, CheckCircle2, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from '../data/content';

export default function Contact() {
  const { t, lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#F8FAFC] border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E85D1A]">
              {t.contact.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1E25A6] mt-2">
              {t.contact.title}
            </h1>
            <p className="text-slate-600 mt-3 text-base sm:text-lg">{t.contact.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Contact Cards + Form */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <a
              href={PHONE_HREF}
              className="block p-6 rounded-2xl bg-[#1E25A6] text-white shadow-lg hover:bg-[#151B7E] transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#E85D1A] flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-blue-200">{t.contact.phoneLabel}</div>
                  <div className="text-2xl font-extrabold" dir="ltr">+974 {PHONE_DISPLAY}</div>
                </div>
              </div>
            </a>

            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              className="block p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-green-500 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-600 text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500">{t.contact.whatsappLabel}</div>
                  <div className="text-lg font-extrabold text-slate-900" dir="ltr">+974 {PHONE_DISPLAY}</div>
                </div>
              </div>
            </a>

            <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E85D1A] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-slate-500">{t.contact.areaLabel}</div>
                  <div className="text-sm font-semibold text-slate-800 mt-0.5">{t.contact.areaValue}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#E85D1A] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-slate-500">{t.contact.hoursLabel}</div>
                  <div className="text-sm font-semibold text-slate-800 mt-0.5">{t.contact.hoursValue}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F8FAFC] rounded-3xl p-6 sm:p-10 border border-slate-200">
            {submitted ? (
              <div className="py-14 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto" />
                <p className="text-xl font-extrabold text-slate-900">{t.contact.form.success}</p>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E85D1A] text-white font-bold"
                >
                  <Phone className="w-4 h-4" />
                  <span dir="ltr">{t.nav.callNow}</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {lang === 'ar' ? 'اطلب عرض سعر مجاني' : 'Request a Free Moving Quote'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {t.contact.form.name}
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#1E25A6] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {t.contact.form.phone}
                    </label>
                    <input
                      required
                      type="tel"
                      dir="ltr"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#1E25A6] text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {t.contact.form.service}
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#1E25A6] text-sm">
                      {t.services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {lang === 'ar' ? 'تاريخ النقل المفضل' : 'Preferred Move Date'}
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#1E25A6] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.contact.form.fromTo}
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#1E25A6] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    rows="3"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#1E25A6] text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#E85D1A] hover:bg-[#D14E10] text-white font-extrabold text-base shadow-md inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.contact.form.submit}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Doha Map */}
      <section className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-sm h-80 bg-slate-100">
          <iframe
            title="Doha Qatar Service Area"
            src="https://www.google.com/maps?q=Doha,Qatar&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
