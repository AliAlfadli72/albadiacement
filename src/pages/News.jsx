import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const newsItems = [
  {
    id: 1,
    title: 'إسمنت البادية تعلن نتائجها المالية للربع الأول 2026',
    date: '15 مارس 2026',
    category: 'الشؤون المالية',
    excerpt: 'أعلنت شركة إسمنت البادية عن نتائجها المالية للربع الأول بنمو ملحوظ في الإيرادات والطاقة الإنتاجية مقارنة بالفترة ذاتها من عام 2025، وهو ما يعكس التعافي التدريجي للسوق الإنشائية السورية.',
    image: '/investors.webp',
    icon: 'mdi:chart-line',
    featured: true,
  },
  {
    id: 2,
    title: 'تدشين خط إنتاج جديد بتقنيات حديثة وصديقة للبيئة',
    date: '02 مارس 2026',
    category: 'العمليات',
    excerpt: 'دشّنت شركة إسمنت البادية خطاً إنتاجياً جديداً يعتمد أحدث تقنيات الإنتاج الصناعي الصديق للبيئة، مما يرفع الطاقة الإنتاجية الإجمالية بنسبة ملحوظة.',
    image: '/hero.webp',
    icon: 'mdi:factory',
    featured: false,
  },
  {
    id: 3,
    title: 'شراكة استراتيجية لدعم مشاريع إعادة الإعمار',
    date: '20 فبراير 2026',
    category: 'الشراكات',
    excerpt: 'أبرمت إسمنت البادية شراكة استراتيجية مع كبرى شركات المقاولات السورية لتوفير الإسمنت لمشاريع إعادة الإعمار في المناطق التي تشهد تطويراً متسارعاً.',
    image: '/about.webp',
    icon: 'mdi:handshake',
    featured: false,
  },
  {
    id: 4,
    title: 'إسمنت البادية تحصل على جائزة الجودة الصناعية 2025',
    date: '10 يناير 2026',
    category: 'الجوائز',
    excerpt: 'حصلت الشركة على جائزة التميز الصناعي لعام 2025 تقديراً لجهودها في تطوير معايير الجودة والالتزام بالمواصفات الدولية في صناعة الإسمنت.',
    image: '/hr.webp',
    icon: 'mdi:trophy-outline',
    featured: false,
  },
  {
    id: 5,
    title: 'الشركة تطلق برنامج المسؤولية الاجتماعية لعام 2026',
    date: '02 يناير 2026',
    category: 'المسؤولية الاجتماعية',
    excerpt: 'أعلنت إسمنت البادية عن إطلاق برنامجها السنوي للمسؤولية الاجتماعية المتضمن مبادرات في التعليم، ودعم ذوي الاحتياجات الخاصة، وتشجيع التشغيل المحلي.',
    image: '/sustainability.webp',
    icon: 'mdi:heart-outline',
    featured: false,
  },
  {
    id: 6,
    title: 'تحديث منظومة السلامة المهنية في المصنع الرئيسي',
    date: '15 ديسمبر 2025',
    category: 'السلامة',
    excerpt: 'أنجزت الشركة تحديثاً شاملاً لمنظومة السلامة المهنية في المصنع الرئيسي بما يشمل أنظمة إنذار متطورة ومعدات حماية فردية من أعلى المستويات.',
    image: '/about.webp',
    icon: 'mdi:hard-hat',
    featured: false,
  },
];

const categories = ['الكل', 'الشؤون المالية', 'العمليات', 'الشراكات', 'الجوائز', 'المسؤولية الاجتماعية', 'السلامة'];

export default function News() {
  const [activeCategory, setActiveCategory] = useState('الكل');

  const filtered = activeCategory === 'الكل'
    ? newsItems
    : newsItems.filter(n => n.category === activeCategory);

  const featured = filtered.find(n => n.featured) || filtered[0];
  const rest = filtered.filter(n => n.id !== featured?.id);

  return (
    <div className="bg-white text-gray-900 overflow-x-hidden" dir="rtl" style={{ fontFamily: "'Cairo', sans-serif" }}>

      {/* PAGE HERO */}
      <section className="relative pt-40 pb-24" style={{ backgroundColor: '#0f2d1e' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(10,30,20,0.97) 0%, rgba(15,45,30,0.88) 100%)' }} />
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: '30px 30px' }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold mb-6"
            style={{ borderColor: 'rgba(52,211,153,0.3)', color: '#34d399', backgroundColor: 'rgba(52,211,153,0.08)' }}>
            <Icon icon="mdi:newspaper-variant-outline" />
            المركز الإعلامي
          </div>
          <h1 className="font-black text-white mb-5" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.15 }}>
            آخر الأخبار والفعاليات
          </h1>
          <p className="text-emerald-100 leading-loose mx-auto" style={{ maxWidth: '550px' }}>
            تابع أحدث مستجدات وإنجازات شركة إسمنت البادية والقطاع الإنشائي السوري.
          </p>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <section className="py-8 px-6 border-b border-gray-100 sticky top-16 bg-white z-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                style={activeCategory === cat
                  ? { backgroundColor: '#1a4731', color: 'white' }
                  : { backgroundColor: '#f8f9f7', color: '#374151' }
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED + GRID */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">

          {/* FEATURED ARTICLE */}
          {featured && (
            <div className="grid lg:grid-cols-2 gap-10 mb-14 p-0 rounded-3xl overflow-hidden border border-gray-100 shadow-sm" style={{ backgroundColor: '#f8f9f7' }}>
              <div className="relative overflow-hidden" style={{ minHeight: '380px' }}>
                <img src={featured.image} alt={featured.title} className="w-full h-full object-cover" loading="lazy" decoding="async" style={{ position: 'absolute', inset: 0 }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)' }} />
                <div className="absolute top-5 right-5">
                  <span className="text-xs font-bold px-3 py-1.5 rounded-full text-white" style={{ backgroundColor: '#059669' }}>
                    {featured.category}
                  </span>
                </div>
              </div>
              <div className="p-10 flex flex-col justify-center text-right">
                <span className="text-xs font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 self-start mb-5"
                  style={{ backgroundColor: 'rgba(26,71,49,0.08)', color: '#1a4731' }}>
                  <Icon icon="mdi:star-outline" className="text-sm" />
                  الخبر المميز
                </span>
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
                  <Icon icon="mdi:calendar-outline" />
                  {featured.date}
                </div>
                <h2 className="font-black text-gray-900 mb-4 leading-snug" style={{ fontSize: '1.6rem' }}>{featured.title}</h2>
                <p className="text-gray-600 leading-loose text-sm flex-1">{featured.excerpt}</p>
                <div className="flex items-center gap-2 mt-6 font-bold" style={{ color: '#1a4731', fontSize: '0.9rem' }}>
                  <Icon icon="mdi:arrow-left" />
                  اقرأ المزيد
                </div>
              </div>
            </div>
          )}

          {/* NEWS GRID */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
            {rest.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:border-emerald-200 transition-all duration-300 group flex flex-col cursor-pointer"
              >
                <div className="h-52 relative overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" decoding="async" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)' }} />
                  <div className="absolute top-4 right-4">
                    <span className="text-xs font-bold px-3 py-1.5 rounded-full text-white" style={{ backgroundColor: '#059669' }}>
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-7 flex-1 flex flex-col text-right">
                  <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
                    <Icon icon="mdi:calendar-outline" className="text-sm" />
                    {item.date}
                  </div>
                  <h3 className="font-black text-gray-900 text-lg leading-snug mb-3 flex-1 group-hover:text-emerald-700 transition-colors">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-5">{item.excerpt}</p>
                  <div className="flex items-center gap-2 text-sm font-bold transition-all group-hover:gap-3" style={{ color: '#1a4731' }}>
                    <Icon icon="mdi:arrow-left" className="transition-transform group-hover:-translate-x-1" />
                    اقرأ المزيد
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-14">
            <button className="btn-secondary">
              <Icon icon="mdi:refresh" />
              تحميل المزيد من الأخبار
            </button>
          </div>
        </div>
      </section>

      {/* MEDIA KIT */}
      <section className="py-20 px-6" style={{ backgroundColor: '#f8f9f7' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="section-label mx-auto mb-4" style={{ justifyContent: 'center' }}>الصحافة والإعلام</div>
          <h2 className="font-black mb-4" style={{ fontSize: '2rem', color: '#1a4731' }}>هل أنت من وسائل الإعلام؟</h2>
          <p className="text-gray-500 mb-8 mx-auto max-w-lg">
            للاستفسارات الإعلامية أو طلب الصور والبيانات الصحفية والمقابلات، تواصل مع قسم العلاقات العامة.
          </p>
          <Link to="/contact" className="btn-primary">
            <Icon icon="mdi:email-outline" />
            تواصل مع العلاقات العامة
          </Link>
        </div>
      </section>
    </div>
  );
}