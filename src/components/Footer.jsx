import { Link } from "react-router-dom";
import { 
  Building2, Mail, Phone, MapPin, 
  Linkedin, Facebook, Twitter, Instagram, 
  ArrowUpLeft, Globe 
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-blue-950 text-neutral-400 font-sans border-t border-white/5" dir="rtl">
      
      {/* 1. TOP SECTION: Branding & Social */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* COMPANY INFO (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3 group">
              <div className="p-2 bg-emerald-600 text-white rounded-xl">
                <Building2 size={24} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-black text-white tracking-tight">إسمنت البادية</span>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Al Badia Cement</span>
              </div>
            </div>
            
            <p className="text-sm leading-relaxed max-w-sm text-neutral-400 font-light">
              نحن نضع معايير جديدة في صناعة الإسمنت من خلال الابتكار والمسؤولية البيئية. 
              شركاؤكم في بناء مستقبل مستدام وآمن للأجيال القادمة.
            </p>

            <div className="flex gap-4">
              {[Linkedin, Facebook, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* QUICK LINKS (2 Cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">روابط سريعة</h3>
            <ul className="space-y-4 text-sm">
              {[
                { name: "الرئيسية", path: "/" },
                { name: "من نحن", path: "/about" },
                { name: "منتجاتنا", path: "/products" },
                { name: "المركز الإعلامي", path: "/news" }
              ].map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="hover:text-emerald-400 flex items-center gap-2 group transition-colors">
                    <ArrowUpLeft size={12} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* INVESTORS (2 Cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">المستثمرون</h3>
            <ul className="space-y-4 text-sm">
              {[
                { name: "علاقات المستثمرين", path: "/investors" },
                { name: "التقارير المالية", path: "/investors" },
                { name: "الحوكمة والإفصاح", path: "/investors" },
                { name: "مبادئ الاستدامة", path: "/about" }
              ].map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="hover:text-emerald-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT INFO (4 Cols) */}
          <div className="lg:col-span-4 bg-white/5 p-8 rounded-3xl border border-white/5">
            <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">معلومات الاتصال</h3>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-emerald-600/10 text-emerald-500 rounded-lg"><MapPin size={18} /></div>
                <p className="text-sm leading-relaxed text-neutral-300">سوريا، دمشق، المنطقة الصناعية، المبنى الإداري الرئيسي</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 bg-emerald-600/10 text-emerald-500 rounded-lg"><Phone size={18} /></div>
                <p className="text-sm font-bold text-neutral-300" dir="ltr">+963 11 000 0000</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 bg-emerald-600/10 text-emerald-500 rounded-lg"><Mail size={18} /></div>
                <p className="text-sm text-neutral-300">info@albadia-cement.com</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 2. BOTTOM BAR: Legal & Copyright */}
      <div className="border-t border-white/5 bg-black/20 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-light tracking-wide">
            © {currentYear} شركة إسمنت البادية - جميع الحقوق محفوظة. 
            <span className="mx-2 opacity-20">|</span>
            صنع بشغف لقطاع البناء
          </p>
          
          <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-white transition-colors">شروط الاستخدام</a>
            <button 
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full hover:bg-emerald-600 hover:text-white transition-all group"
            >
              العودة للأعلى
              <ArrowUpLeft size={14} className="rotate-45 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
}