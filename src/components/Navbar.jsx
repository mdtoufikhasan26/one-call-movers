import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Phone, Menu, X, Globe, Truck, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PHONE_HREF } from '../data/content';
import ServiceIcon from './ServiceIcon';

export default function Navbar() {
  const { t, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
      isActive
        ? 'text-[#E85D1A] bg-orange-50'
        : 'text-slate-700 hover:text-[#1E25A6] hover:bg-slate-100'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#1E25A6] text-white flex items-center justify-center shadow-md group-hover:bg-[#E85D1A] transition-colors">
              <Truck className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <span className="block font-extrabold text-base sm:text-lg text-[#1E25A6] tracking-tight">
                {t.brand.name}
              </span>
              <span className="block text-[11px] font-semibold text-slate-500">
                {t.brand.subname}
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            <NavLink to="/" className={linkClass}>
              {t.nav.home}
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              {t.nav.about}
            </NavLink>

            {/* Services Dropdown */}
            <div className="relative group">
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#E85D1A] bg-orange-50'
                      : 'text-slate-700 hover:text-[#1E25A6] hover:bg-slate-100'
                  }`
                }
              >
                <span>{t.nav.services}</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
              </NavLink>

              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute top-full start-0 pt-2 w-64 z-50">
                <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-2 space-y-1">
                  {t.services.map((s) => (
                    <Link
                      key={s.id}
                      to={`/services/${s.id}`}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#1E25A6] transition-colors"
                    >
                      <ServiceIcon id={s.id} className="w-4 h-4 text-[#E85D1A] shrink-0" />
                      <span>{s.title}</span>
                    </Link>
                  ))}
                  <div className="border-t border-slate-100 pt-1 mt-1">
                    <Link
                      to="/services"
                      className="block px-3 py-2 rounded-xl text-xs font-extrabold text-[#1E25A6] hover:bg-blue-50 text-center"
                    >
                      {t.servicesSection.viewAll}
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <NavLink to="/blog" className={linkClass}>
              {t.nav.blog}
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              {t.nav.contact}
            </NavLink>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggleLang}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:border-[#1E25A6] hover:text-[#1E25A6] transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4 text-[#1E25A6]" />
              {t.nav.langSwitch}
            </button>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E85D1A] hover:bg-[#D14E10] text-white text-sm font-bold shadow-md shadow-orange-500/20 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span dir="ltr">{t.nav.callNow}</span>
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleLang}
              type="button"
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-[#1E25A6]"
            >
              {t.nav.langSwitch}
            </button>
            <button
              onClick={() => setOpen(!open)}
              type="button"
              aria-label="Toggle Menu"
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
          <NavLink to="/" onClick={() => setOpen(false)} className={linkClass + ' block'}>
            {t.nav.home}
          </NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)} className={linkClass + ' block'}>
            {t.nav.about}
          </NavLink>

          <div>
            <button
              type="button"
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              <span>{t.nav.services}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="ps-4 mt-1 space-y-1 border-s-2 border-slate-200 ms-3">
                <Link
                  to="/services"
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2 text-xs font-bold text-[#1E25A6]"
                >
                  {t.servicesSection.viewAll}
                </Link>
                {t.services.map((s) => (
                  <Link
                    key={s.id}
                    to={`/services/${s.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-[#1E25A6]"
                  >
                    <ServiceIcon id={s.id} className="w-3.5 h-3.5 text-[#E85D1A]" />
                    <span>{s.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/blog" onClick={() => setOpen(false)} className={linkClass + ' block'}>
            {t.nav.blog}
          </NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)} className={linkClass + ' block'}>
            {t.nav.contact}
          </NavLink>

          <a
            href={PHONE_HREF}
            className="flex items-center justify-center gap-2 w-full mt-3 px-4 py-3 rounded-xl bg-[#E85D1A] text-white font-bold text-sm"
          >
            <Phone className="w-4 h-4" />
            <span dir="ltr">{t.nav.callNow}</span>
          </a>
        </div>
      )}
    </header>
  );
}
