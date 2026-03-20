import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const footerLinks = {
  quick: [
    { name: "الرئيسية", path: "/" },
    { name: "عن البادية", path: "/about" },
    { name: "منتجاتنا", path: "/products" },
    { name: "المركز الإعلامي", path: "/news" },
    { name: "اتصل بنا", path: "/contact" },
  ],
  investors: [
    { name: "علاقات المستثمرين", path: "/investors" },
    { name: "التقارير المالية", path: "/investors" },
    { name: "الحوكمة والإفصاح", path: "/investors" },
    { name: "اجتماعات الهيئة العامة", path: "/investors" },
    { name: "الاستفسارات", path: "/contact" },
  ],
  products: [
    { name: "إسمنت بورتلاندي (OPC)", path: "/products" },
    { name: "إسمنت مقاوم للكبريتات", path: "/products" },
    { name: "إسمنت آبار النفط", path: "/products" },
    { name: "بوزولانا طبيعية", path: "/products" },
    { name: "المواصفات الفنية", path: "/products" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="text-gray-300 font-sans" style={{ backgroundColor: '#0f2d1e' }} dir="rtl">

      {/* TOP BAR */}
      <div className="border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center">
            <img
              src="/logo.png"
              alt="شركة إسمنت البادية"
              className="h-12 w-auto object-contain brightness-0 invert"
              style={{ maxWidth: '160px' }}
            />
          </div>
          <p className="text-sm text-gray-400 max-w-md text-center md:text-right">
            شريكك الموثوق في التطوير — ركيزة أساسية في نهضة العمران السوري منذ عام 2008
          </p>
          <div className="flex items-center gap-3">
            {[
              { icon: 'mdi:linkedin', href: '#' },
              { icon: 'mdi:facebook', href: '#' },
              { icon: 'mdi:twitter', href: '#' },
              { icon: 'mdi:youtube', href: '#' },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#059669'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)'}
              >
                <Icon icon={s.icon} className="text-lg text-gray-300" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-12 gap-12">

          {/* COMPANY INFO */}
          <div className="lg:col-span-4 space-y-6">
            <p className="text-sm leading-loose text-gray-400">
              شركة إسمنت البادية شركة مساهمة مغفلة عامة، مرخصة ومقيدة في الجمهورية العربية السورية. تضطلع بدور محوري في دعم مشاريع البنية التحتية والإعمار، وملتزمة بأعلى معايير الجودة والسلامة المهنية والحفاظ على البيئة.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Icon icon="mdi:map-marker-outline" className="text-emerald-400 text-xl mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">الجمهورية العربية السورية — المنطقة الصناعية</span>
              </div>
              <div className="flex items-center gap-3">
                <Icon icon="mdi:phone-outline" className="text-emerald-400 text-xl flex-shrink-0" />
                <span className="text-sm text-gray-400" dir="ltr">+963 11 000 0000</span>
              </div>
              <div className="flex items-center gap-3">
                <Icon icon="mdi:email-outline" className="text-emerald-400 text-xl flex-shrink-0" />
                <span className="text-sm text-gray-400">info@albadia-cement.com</span>
              </div>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-sm mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-emerald-500 rounded-full inline-block"></span>
              روابط سريعة
            </h3>
            <ul className="space-y-3">
              {footerLinks.quick.map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                  >
                    <Icon icon="mdi:chevron-left" className="text-xs text-gray-600 group-hover:text-emerald-400 transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* INVESTORS */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-sm mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-emerald-500 rounded-full inline-block"></span>
              المستثمرون
            </h3>
            <ul className="space-y-3">
              {footerLinks.investors.map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                  >
                    <Icon icon="mdi:chevron-left" className="text-xs text-gray-600 group-hover:text-emerald-400 transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* PRODUCTS */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-sm mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-emerald-500 rounded-full inline-block"></span>
              منتجاتنا
            </h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                  >
                    <Icon icon="mdi:chevron-left" className="text-xs text-gray-600 group-hover:text-emerald-400 transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t py-6 px-6" style={{ borderColor: 'rgba(255,255,255,0.06)', backgroundColor: 'rgba(0,0,0,0.25)' }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {currentYear} شركة إسمنت البادية — جميع الحقوق محفوظة. شركة مساهمة مغفلة عامة مرخصة في الجمهورية العربية السورية.
          </p>
          <div className="flex items-center gap-5 text-xs text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">سياسة الخصوصية</a>
            <span className="text-gray-700">|</span>
            <a href="#" className="hover:text-gray-300 transition-colors">شروط الاستخدام</a>
            <span className="text-gray-700">|</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1.5 text-gray-500 hover:text-emerald-400 transition-colors"
            >
              <Icon icon="mdi:arrow-up" className="text-sm" />
              للأعلى
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}