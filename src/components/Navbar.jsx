import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '@iconify/react';

const navLinks = [
  { name: "الرئيسية", href: "/" },
  { name: "عن البادية", href: "/about" },
  { name: "منتجاتنا", href: "/products" },
  { name: "المستثمرون", href: "/investors" },
  { name: "الاستدامة", href: "/about#sustainability" },
  { name: "الموارد البشرية", href: "/about#hr" },
  { name: "المركز الإعلامي", href: "/news" },
  { name: "اتصل بنا", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isActive = (href) => location.pathname === href;

  return (
    <nav
      dir="rtl"
      className={`fixed w-full z-[100] transition-all duration-500 font-sans ${
        isScrolled
          ? 'bg-white border-b border-gray-100 shadow-sm py-3'
          : 'bg-white/95 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center h-14">

        {/* LOGO */}
        <Link to="/" className="flex items-center flex-shrink-0">
          <img
            src="/logo.png"
            alt="شركة إسمنت البادية"
            className="h-14 w-auto object-contain"
            style={{ maxWidth: '180px' }}
          />
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden xl:flex items-center gap-1">
          {navLinks.map((link, i) => (
            <Link
              key={i}
              to={link.href}
              className={`px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                isActive(link.href)
                  ? 'text-emerald-700 bg-emerald-50'
                  : 'text-gray-700 hover:text-emerald-700 hover:bg-gray-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="hidden xl:flex items-center gap-3 flex-shrink-0">
          {/* Language Switcher */}
          <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-gray-600 border border-gray-200 rounded-lg hover:border-emerald-300 hover:text-emerald-700 transition-all">
            <Icon icon="mdi:translate" className="text-base" />
            EN
          </button>
          {/* CTA */}
          <Link
            to="/contact"
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white rounded-xl transition-all hover:shadow-lg hover:scale-105"
            style={{ backgroundColor: '#1a4731' }}
          >
            <Icon icon="mdi:phone-outline" className="text-base" />
            تواصل معنا
          </Link>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          className="xl:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <Icon icon={isOpen ? "mdi:close" : "mdi:menu"} className="text-2xl" />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`xl:hidden absolute top-full right-0 left-0 bg-white border-t border-gray-100 shadow-2xl overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-6 space-y-1" dir="rtl">
          {navLinks.map((link, i) => (
            <Link
              key={i}
              to={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                isActive(link.href)
                  ? 'text-emerald-700 bg-emerald-50'
                  : 'text-gray-800 hover:bg-gray-50 hover:text-emerald-700'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-gray-100 space-y-3">
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 w-full py-3.5 text-white font-bold rounded-xl"
              style={{ backgroundColor: '#1a4731' }}
            >
              <Icon icon="mdi:phone-outline" />
              تواصل معنا
            </Link>
            <button className="flex items-center justify-center gap-2 w-full py-3.5 text-gray-700 font-bold rounded-xl border border-gray-200">
              <Icon icon="mdi:translate" />
              English
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}