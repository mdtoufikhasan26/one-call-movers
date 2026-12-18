import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Truck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/content';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#1E25A6] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#E85D1A] flex items-center justify-center">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg leading-tight">{t.brand.name}</h3>
                <p className="text-xs text-blue-200">{t.brand.subname}</p>
              </div>
            </div>
            <p className="text-sm text-blue-100 leading-relaxed mb-4">{t.footer.desc}</p>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FACC15] text-[#111827] text-xs font-extrabold">
              <Clock className="w-3.5 h-3.5" />
              {t.brand.badge24}
            </span>
          </div>

          <div>
            <h4 className="font-bold text-base mb-4 text-[#FACC15]">{t.footer.quickLinks}</h4>
            <ul className="space-y-2.5 text-sm text-blue-100">
              <li><Link to="/" className="hover:text-white transition-colors">{t.nav.home}</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">{t.nav.about}</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">{t.nav.services}</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">{t.nav.blog}</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-base mb-4 text-[#FACC15]">{t.footer.ourServices}</h4>
            <ul className="space-y-2.5 text-sm text-blue-100">
              {t.services.map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`} className="hover:text-white transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-base mb-4 text-[#FACC15]">{t.footer.contactInfo}</h4>
            <ul className="space-y-3 text-sm text-blue-100">
              <li>
                <a href={PHONE_HREF} className="flex items-center gap-2.5 hover:text-white font-bold text-base">
                  <Phone className="w-4 h-4 text-[#E85D1A]" />
                  <span dir="ltr">+974 {PHONE_DISPLAY}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E85D1A] shrink-0 mt-0.5" />
                <span>{t.brand.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#E85D1A] shrink-0 mt-0.5" />
                <span>{t.contact.hoursValue}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800/70 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200">
          <p>© {new Date().getFullYear()} {t.brand.name}. {t.footer.rights}</p>
          <p className="font-semibold text-white">{t.brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
