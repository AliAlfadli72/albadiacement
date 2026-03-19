import { useState, useEffect } from 'react';
import { Menu, X, Globe, PhoneCall, ChevronDown, Building2 } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // تأثير عند التمرير لتغيير خلفية النافبار
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "الرئيسية", href: "/" },
    { name: "عن البادية", href: "/about" },
    { name: "منتجاتنا", href: "/products" },
    { name: "المستثمرون", href: "/investors" },
    { name: "المركز الإعلامي", href: "/news" },
  ];

  return (
    <nav 
      dir="rtl"
      className={`fixed w-full z-[100] transition-all duration-500 font-sans ${
        isScrolled 
        ? "bg-white/90 backdrop-blur-md py-3 shadow-lg border-b border-neutral-100" 
        : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* 1. LOGO SECTION */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className={`p-2 rounded-xl transition-colors duration-300 ${isScrolled ? "bg-blue-950 text-white" : "bg-white text-blue-950 shadow-xl"}`}>
            <Building2 size={28} />
          </div>
          <div className="flex flex-col leading-none">
            <span className={`text-xl font-black tracking-tight transition-colors ${isScrolled ? "text-blue-950" : "text-white"}`}>
              إسمنت البادية
            </span>
            <span className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${isScrolled ? "text-emerald-600" : "text-emerald-400"}`}>
              Al Badia Cement
            </span>
          </div>
        </div>

        {/* 2. DESKTOP MENU */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <a 
              key={i} 
              href={link.href}
              className={`text-sm font-bold transition-all hover:text-emerald-500 relative group py-2 ${
                isScrolled ? "text-blue-950" : "text-white"
              }`}
            >
              {link.name}
              <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* 3. ACTIONS (Language + Contact) */}
        <div className="hidden lg:flex items-center gap-4">
          {/* <button className={`flex items-center gap-1 text-xs font-bold px-3 py-2 rounded-lg border transition-all ${
            isScrolled 
            ? "border-neutral-200 text-neutral-600 hover:bg-neutral-50" 
            : "border-white/20 text-white hover:bg-white/10"
          }`}>
            <Globe size={14} />
            English
          </button> */}
          
          <a 
            href="/contact"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-emerald-900/10 flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
          >
            <PhoneCall size={16} />
            اتصل بنا
          </a>
        </div>

        {/* 4. MOBILE TOGGLE */}
        <button 
          className="lg:hidden p-2 rounded-lg text-emerald-500"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* 5. MOBILE MENU OVERLAY */}
      <div className={`lg:hidden absolute top-full left-0 w-full bg-white border-t shadow-2xl transition-all duration-300 transform origin-top ${
        isOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"
      }`}>
        <div className="p-6 space-y-4 text-right">
          {navLinks.map((link, i) => (
            <a 
              key={i} 
              href={link.href}
              className="block text-lg font-bold text-blue-950 hover:text-emerald-600 py-2 border-b border-neutral-50"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <a href="/contact" className="w-full bg-blue-950 text-white text-center py-4 rounded-2xl font-bold">
              تواصل معنا
            </a>
            {/* <button className="w-full border border-neutral-200 py-4 rounded-2xl font-bold text-neutral-600">
              English
            </button> */}
          </div>
        </div>
      </div>
    </nav>
  );
}