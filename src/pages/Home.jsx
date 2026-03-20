import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

/* ============================================
   STATS DATA
   ============================================ */
const stats = [
  {
    icon: 'mdi:calendar-star',
    value: '2008',
    unit: '',
    label: 'سنة التأسيس',
    desc: 'تأسست في الجمهورية العربية السورية',
  },
  {
    icon: 'mdi:factory',
    value: '2M',
    unit: 'طن',
    label: 'الطاقة الإنتاجية',
    desc: 'طاقة إنتاجية سنوية ضخمة',
  },
  {
    icon: 'mdi:account-group',
    value: '+500',
    unit: '',
    label: 'كادر وطني متخصص',
    desc: 'مهندسون وفنيون وإداريون',
  },
  {
    icon: 'mdi:certificate',
    value: 'ISO',
    unit: '9001',
    label: 'معتمدون دولياً',
    desc: 'مطابقة للمعايير العالمية',
  },
];

/* ============================================
   PRODUCTS DATA
   ============================================ */
const products = [
  {
    icon: 'mdi:cube-outline',
    name: 'إسمنت بورتلاندي عادي',
    abbr: 'OPC',
    desc: 'المنتج الأساسي والأكثر استخداماً في كافة أنواع المنشآت الإنشائية العامة والسكنية.',
    uses: ['الإنشاءات العامة', 'الأبنية السكنية', 'البنية التحتية'],
    color: '#1a4731',
  },
  {
    icon: 'mdi:shield-check-outline',
    name: 'إسمنت مقاوم للكبريتات',
    abbr: 'SRC',
    desc: 'مخصص للمنشآت المعرضة للبيئات الكيميائية والتربة ذات المحتوى الكبريتي العالي.',
    uses: ['الأساسات العميقة', 'شبكات الصرف', 'البنية التحتية البحرية'],
    color: '#256245',
  },
  {
    icon: 'mdi:oil-well',
    name: 'إسمنت آبار النفط',
    abbr: 'OWC',
    desc: 'إسمنت متخصص لتغليف وعزل آبار النفط والغاز وفق أشد المعايير الصناعية صرامةً.',
    uses: ['استكشاف النفط', 'تغليف الآبار', 'التطبيقات البتروكيماوية'],
    color: '#1e2d3d',
  },
  {
    icon: 'mdi:leaf-circle-outline',
    name: 'بوزولانا طبيعية',
    abbr: 'PLC',
    desc: 'مادة إسمنتية ذات بصمة كربونية منخفضة، صديقة للبيئة ومثالية للتطبيقات المستدامة.',
    uses: ['البناء الأخضر', 'تقليل الانبعاثات', 'المشاريع البيئية'],
    color: '#059669',
  },
];

/* ============================================
   SUSTAINABILITY DATA
   ============================================ */
const sustainability = [
  {
    icon: 'mdi:hard-hat',
    title: 'السلامة المهنية',
    desc: 'نطبق أعلى معايير الصحة والسلامة المهنية لحماية موظفينا وزوارنا في جميع مواقع العمل.',
    color: 'bg-amber-50 text-amber-600',
    border: 'border-amber-100',
  },
  {
    icon: 'mdi:leaf',
    title: 'حماية البيئة',
    desc: 'نستثمر في تقنيات تقليل الانبعاثات ومعالجة النفايات لضمان بيئة نظيفة للمجتمع.',
    color: 'bg-emerald-50 text-emerald-600',
    border: 'border-emerald-100',
  },
  {
    icon: 'mdi:cog-outline',
    title: 'الكفاءة التشغيلية',
    desc: 'نستخدم أحدث التقنيات الصناعية لرفع كفاءة الإنتاج وتقليل الهدر في الطاقة والموارد.',
    color: 'bg-blue-50 text-blue-600',
    border: 'border-blue-100',
  },
  {
    icon: 'mdi:handshake-outline',
    title: 'المسؤولية الاجتماعية',
    desc: 'نستثمر في المجتمعات المحلية من خلال مبادرات التعليم والتدريب والتنمية الاقتصادية.',
    color: 'bg-purple-50 text-purple-600',
    border: 'border-purple-100',
  },
];

/* ============================================
   INVESTORS DATA
   ============================================ */
const investorCards = [
  {
    icon: 'mdi:file-chart-outline',
    title: 'التقارير المالية',
    desc: 'اطلع على نتائجنا المالية الفصلية والسنوية والبيانات المحاسبية الموثقة.',
    link: '/investors',
  },
  {
    icon: 'mdi:bullhorn-outline',
    title: 'الإفصاحات والإعلانات',
    desc: 'متابعة الإعلانات الرسمية والإفصاحات المقدمة لهيئة الأوراق المالية.',
    link: '/investors',
  },
  {
    icon: 'mdi:shield-account-outline',
    title: 'الحوكمة المؤسسية',
    desc: 'نظام حوكمة راسخ يضمن الشفافية والمساءلة وحماية حقوق المساهمين.',
    link: '/investors',
  },
  {
    icon: 'mdi:account-group-outline',
    title: 'اجتماعات الهيئة العامة',
    desc: 'مواعيد وقرارات الجمعيات العمومية العادية وغير العادية لمساهمي الشركة.',
    link: '/investors',
  },
];

/* ============================================
   NEWS DATA
   ============================================ */
const news = [
  {
    title: 'إسمنت البادية تعلن نتائجها المالية للربع الأول 2026',
    date: '15 مارس 2026',
    category: 'الشؤون المالية',
    excerpt: 'أعلنت شركة إسمنت البادية عن نتائجها المالية للربع الأول بنمو ملحوظ في الإيرادات والطاقة الإنتاجية مقارنة بالفترة ذاتها من عام 2025.',
    image: 'https://images.unsplash.com/photo-1543286386-713bdd548678?q=80&w=800&auto=format&fit=crop',
    icon: 'mdi:chart-line',
  },
  {
    title: 'تدشين خط إنتاج جديد بتقنيات حديثة وصديقة للبيئة',
    date: '02 مارس 2026',
    category: 'العمليات',
    excerpt: 'دشّنت الشركة خطاً إنتاجياً جديداً يعتمد أحدث تقنيات الإنتاج الصناعي الصديق للبيئة، مما يرفع الطاقة الإنتاجية الإجمالية بنسبة ملحوظة.',
    image: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=800&auto=format&fit=crop',
    icon: 'mdi:factory',
  },
  {
    title: 'شراكة استراتيجية لدعم مشاريع إعادة الإعمار في سوريا',
    date: '20 فبراير 2026',
    category: 'الشراكات',
    excerpt: 'أبرمت إسمنت البادية شراكة استراتيجية مع كبرى شركات المقاولات السورية لتوفير الإسمنت لمشاريع إعادة الإعمار في المناطق التي تشهد تطويراً.',
    image: 'https://images.unsplash.com/photo-1590481816487-f87c53d07e60?q=80&w=800&auto=format&fit=crop',
    icon: 'mdi:handshake',
  },
];

/* ============================================
   VISION / MISSION / VALUES
   ============================================ */
const vmv = [
  {
    icon: 'mdi:eye-outline',
    title: 'رؤيتنا',
    desc: 'أن نكون الركيزة الأساسية في صناعة الإسمنت والحلول الإنشائية على مستوى سوريا والمنطقة، مساهمين في نهضة عمرانية بأعلى معايير الجودة والاستدامة.',
    accent: '#1a4731',
    bg: '#f0f9f4',
  },
  {
    icon: 'mdi:rocket-launch-outline',
    title: 'رسالتنا',
    desc: 'تقديم منتجات إسمنتية عالية الجودة وحلول إنشائية متكاملة تضمن السلامة والأمان، دعماً لمشاريع التنمية والإعمار الوطني، بالتزام راسخ بالمسؤولية البيئية والاجتماعية.',
    accent: '#059669',
    bg: '#f0fdf8',
  },
  {
    icon: 'mdi:star-outline',
    title: 'قيمنا',
    desc: 'النزاهة والشفافية، الجودة المطلقة، الابتكار المستمر، الالتزام البيئي، والحفاظ على الأمانة نحو مساهمينا وعملائنا ومجتمعنا — هي المحركات الأساسية لكل قرار نتخذه.',
    accent: '#b45309',
    bg: '#fffbeb',
  },
];

/* ============================================
   HR BENEFITS
   ============================================ */
const hrBenefits = [
  { icon: 'mdi:school-outline', text: 'برامج تدريب وتطوير مستمرة' },
  { icon: 'mdi:chart-line-variant', text: 'مسارات واضحة للتقدم الوظيفي' },
  { icon: 'mdi:heart-pulse', text: 'بيئة عمل آمنة وصحية' },
  { icon: 'mdi:handshake-outline', text: 'قيم مؤسسية عالية تحترم الفرد' },
  { icon: 'mdi:cash-multiple', text: 'رواتب وحزم تعويضات تنافسية' },
  { icon: 'mdi:account-tie-outline', text: 'فرص عمل لأبناء سوريا المؤهلين' },
];

/* ============================================
   HOME PAGE
   ============================================ */
export default function Home() {
  return (
    <div className="bg-white text-gray-900 overflow-x-hidden" dir="rtl" style={{ fontFamily: "'Cairo', sans-serif" }}>

      {/* ─────────────────────────────────────
          1. HERO SECTION
      ───────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero.webp"
            loading="eager"
            decoding="async"
            fetchpriority="high"
            alt="شركة إسمنت البادية — منشأة صناعية حديثة"
            className="w-full h-full object-cover scale-105"
            style={{ transition: 'transform 20s ease' }}
          />
        </div>
        {/* Overlay */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background: 'linear-gradient(135deg, rgba(10,30,20,0.92) 0%, rgba(26,71,49,0.80) 50%, rgba(30,45,61,0.75) 100%)'
          }}
        />
        {/* Subtle Pattern */}
        <div
          className="absolute inset-0 z-[2] opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Content */}
        <div className="relative z-[10] max-w-6xl mx-auto text-center px-6 md:px-12 pt-32">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold mb-8"
            style={{
              borderColor: 'rgba(52,211,153,0.35)',
              backgroundColor: 'rgba(52,211,153,0.08)',
              color: '#34d399'
            }}>
            <Icon icon="mdi:shield-star-outline" className="text-base" />
            شركة مساهمة مغفلة عامة — الجمهورية العربية السورية
          </div>

          {/* Main Heading */}
          <h1 className="font-black text-white leading-tight mb-6"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 1.15,
              textShadow: '0 2px 20px rgba(0,0,0,0.3)'
            }}>
            شراكة راسخة{' '}
            <span style={{ color: '#34d399' }}>تبني</span>{' '}
            المستقبل
          </h1>

          {/* Sub-headline */}
          <p className="text-gray-200 mx-auto mb-10 font-light"
            style={{
              fontSize: 'clamp(1.05rem, 2.2vw, 1.35rem)',
              lineHeight: 1.85,
              maxWidth: '700px',
            }}>
            إسمنت البادية — ريادة وطنية في صناعة الإسمنت وحلول البناء الإنشائية، بجودة معتمدة دولياً والتزام راسخ بالتنمية المستدامة في سوريا.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/about"
              className="flex items-center gap-2.5 px-8 py-4 text-base font-bold text-white rounded-xl transition-all hover:shadow-2xl hover:scale-105"
              style={{ backgroundColor: '#1a4731' }}
            >
              <Icon icon="mdi:information-outline" className="text-lg" />
              من نحن
            </Link>
            <Link
              to="/products"
              className="flex items-center gap-2.5 px-8 py-4 text-base font-bold rounded-xl transition-all hover:scale-105 border-2"
              style={{
                borderColor: 'rgba(255,255,255,0.45)',
                backgroundColor: 'rgba(255,255,255,0.08)',
                color: 'white',
                backdropFilter: 'blur(8px)'
              }}
            >
              <Icon icon="mdi:cube-outline" className="text-lg" />
              استكشف منتجاتنا
            </Link>
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center mt-20 pb-8 animate-bounce">
            <div className="flex flex-col items-center gap-2 text-white/40">
              <Icon icon="mdi:chevron-double-down" className="text-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          2. STATS SECTION
      ───────────────────────────────────── */}
      <section className="py-0">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 -mt-1 shadow-2xl rounded-2xl overflow-hidden border border-gray-100">
            {stats.map((stat, i) => (
              <div
                key={i}
                className={`bg-white p-8 text-center flex flex-col items-center gap-3 transition-all group hover:bg-emerald-900 hover:shadow-inner ${
                  i < stats.length - 1 ? 'border-l border-gray-100' : ''
                }`}
                style={{}}
              >
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all group-hover:bg-white/20"
                  style={{ backgroundColor: 'rgba(5,150,105,0.08)' }}>
                  <Icon icon={stat.icon} className="text-2xl text-emerald-600 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="font-black group-hover:text-white transition-colors"
                    style={{ fontSize: '2.5rem', lineHeight: 1, color: '#1a4731' }}>
                    {stat.value}
                    {stat.unit && <span className="text-xl font-bold text-gray-400 group-hover:text-emerald-300 mr-1">{stat.unit}</span>}
                  </div>
                  <p className="font-bold text-gray-800 mt-1 group-hover:text-white transition-colors">{stat.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5 group-hover:text-emerald-200 transition-colors">{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          3. ABOUT COMPANY SUMMARY
      ───────────────────────────────────── */}
      <section className="py-28 px-6" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          {/* Text */}
          <div className="space-y-7">
            <div className="section-label">لمحة عن الشركة</div>
            <h2 className="font-black leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#1a4731' }}>
              ركيزة أساسية في{' '}
              <span style={{ color: '#059669' }}>نهضة العمران</span>{' '}
              السوري
            </h2>
            <div className="space-y-5 text-gray-600 leading-loose" style={{ fontSize: '1.05rem' }}>
              <p>
                تأسست شركة إسمنت البادية كشركة مساهمة مغفلة عامة مرخصة في الجمهورية العربية السورية، لتكون تجسيداً حقيقياً للشراكة الوطنية والاستثمار المسؤول في قطاع الصناعات الإنشائية.
              </p>
              <p>
                تضطلع الشركة بدور محوري في إنتاج وتوريد الإسمنت عالي الجودة الذي يُغذّي مشاريع البنية التحتية وإعادة الإعمار والتطوير العمراني، بما يتوافق مع أعلى معايير السلامة والجودة المحلية والدولية.
              </p>
              <p>
                ملتزمون بالتميز في كل مرحلة من مراحل الإنتاج، من اختيار المواد الخام إلى تسليم المنتج النهائي، مع التزام راسخ بحماية البيئة والمسؤولية الاجتماعية.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/about" className="btn-primary">
                <Icon icon="mdi:arrow-left" />
                اقرأ قصتنا
              </Link>
              <Link to="/contact" className="btn-secondary">
                <Icon icon="mdi:phone-outline" />
                تواصل معنا
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl opacity-10" style={{ background: 'linear-gradient(135deg, #1a4731, #059669)' }} />
            <img
              src="/about.webp"
              loading="lazy"
              decoding="async"
              alt="مصنع إسمنت البادية — منشأة صناعية حديثة في سوريا"
              className="relative rounded-2xl shadow-2xl w-full object-cover"
              style={{ height: '480px' }}
            />
            {/* Badge overlay */}
            <div className="absolute bottom-6 right-6 bg-white rounded-xl p-4 shadow-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#1a4731' }}>
                <Icon icon="mdi:certificate" className="text-white text-lg" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">ISO 9001 معتمد</p>
                <p className="text-xs text-gray-500">جودة معترف بها دولياً</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          4. VISION / MISSION / VALUES
      ───────────────────────────────────── */}
      <section className="py-24 px-6" style={{ backgroundColor: '#f8f9f7' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="section-label mx-auto mb-4" style={{ justifyContent: 'center' }}>هويتنا الإستراتيجية</div>
            <h2 className="font-black" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)', color: '#1a4731' }}>
              ما نؤمن به ونسعى إليه
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {vmv.map((item, i) => (
              <div
                key={i}
                className="premium-card group text-right relative overflow-hidden"
              >
                {/* Top accent bar */}
                <div className="absolute top-0 right-0 left-0 h-1 rounded-t-xl" style={{ backgroundColor: item.accent }} />

                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mt-2 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: item.bg }}
                >
                  <Icon icon={item.icon} className="text-3xl" style={{ color: item.accent }} />
                </div>
                <h3 className="text-2xl font-black mb-4" style={{ color: '#1a4731' }}>{item.title}</h3>
                <p className="text-gray-600 leading-loose text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          5. PRODUCTS SECTION
      ───────────────────────────────────── */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <div className="section-label mb-4">منتجاتنا</div>
              <h2 className="font-black" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)', color: '#1a4731' }}>
                منتجات ذات جودة موثوقة
              </h2>
              <p className="text-gray-500 mt-3 max-w-lg">
                تشكيلة متنوعة من الإسمنت عالي الجودة لتلبية احتياجات كافة المشاريع الإنشائية.
              </p>
            </div>
            <Link to="/products" className="btn-secondary flex-shrink-0">
              <Icon icon="mdi:view-grid-outline" />
              جميع المنتجات
            </Link>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <div
                key={i}
                className="premium-card group flex flex-col h-full text-right"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all group-hover:scale-110"
                  style={{ backgroundColor: `${product.color}12` }}
                >
                  <Icon icon={product.icon} className="text-2xl" style={{ color: product.color }} />
                </div>

                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-black px-2 py-1 rounded-lg" style={{ backgroundColor: `${product.color}15`, color: product.color }}>
                    {product.abbr}
                  </span>
                </div>

                <h3 className="text-xl font-black text-gray-900 mb-3 leading-snug">{product.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{product.desc}</p>

                <div className="mt-5 pt-5 border-t border-gray-100">
                  <p className="text-xs font-bold text-gray-400 mb-2">تطبيقات رئيسية:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {product.uses.map((u, j) => (
                      <span key={j} className="text-xs px-2.5 py-1 rounded-full font-medium"
                        style={{ backgroundColor: 'rgba(5,150,105,0.08)', color: '#059669' }}>
                        {u}
                      </span>
                    ))}
                  </div>
                </div>

                <Link to="/products" className="flex items-center gap-1.5 text-sm font-bold mt-5 pt-0 transition-all group-hover:gap-3"
                  style={{ color: product.color }}>
                  <Icon icon="mdi:arrow-left" className="text-sm transition-transform group-hover:-translate-x-1" />
                  عرض المواصفات الفنية
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          6. SUSTAINABILITY SECTION
      ───────────────────────────────────── */}
      <section className="py-28 px-6 relative overflow-hidden" style={{ backgroundColor: '#f8f9f7' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            {/* Left: Text Side */}
            <div className="lg:col-span-5 space-y-8">
              <div className="section-label">الاستدامة والمسؤولية</div>
              <h2 className="font-black leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)', color: '#1a4731' }}>
                نصنع المستقبل بمسؤولية
              </h2>
              <p className="text-gray-600 leading-loose">
                نؤمن بأن التميز الصناعي لا يكتمل إلا بالالتزام نحو الإنسان والبيئة والمجتمع. كل قرار نتخذه يأخذ بعين الاعتبار أثره على الأجيال القادمة.
              </p>
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="/sustainability.webp"
                  loading="lazy"
                  decoding="async"
                  alt="الاستدامة في إسمنت البادية"
                  className="w-full h-72 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-4 right-4 text-white text-right">
                  <p className="font-black text-lg">بيئة نظيفة</p>
                  <p className="text-sm text-white/80">التزامنا نحو المستقبل</p>
                </div>
              </div>
            </div>

            {/* Right: Cards Grid */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {sustainability.map((item, i) => (
                <div
                  key={i}
                  className={`premium-card text-right border ${item.border}`}
                >
                  <div className={`${item.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-5`}>
                    <Icon icon={item.icon} className="text-2xl" />
                  </div>
                  <h3 className="text-lg font-black text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          7. INVESTORS SECTION
      ───────────────────────────────────── */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="section-label mx-auto mb-4" style={{ justifyContent: 'center' }}>علاقات المستثمرين</div>
            <h2 className="font-black" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)', color: '#1a4731' }}>
              شفافية وثقة مع مساهمينا
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              نوفر للمستثمرين والمساهمين منصة شفافة للوصول إلى كافة المعلومات المالية والإدارية المتعلقة بالشركة.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
            {investorCards.map((card, i) => (
              <Link
                key={i}
                to={card.link}
                className="premium-card text-right block group"
              >
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all group-hover:scale-110"
                  style={{ backgroundColor: 'rgba(26,71,49,0.07)', color: '#1a4731' }}>
                  <Icon icon={card.icon} className="text-2xl" />
                </div>
                <h3 className="text-lg font-black text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors">{card.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
                <div className="flex items-center gap-1 mt-4 text-sm font-bold" style={{ color: '#059669' }}>
                  <Icon icon="mdi:arrow-left" className="text-sm" />
                  عرض التفاصيل
                </div>
              </Link>
            ))}
          </div>

          {/* Investors CTA */}
          <div
            className="rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center gap-8 text-right"
            style={{ background: 'linear-gradient(135deg, #1a4731 0%, #0f2d1e 100%)' }}
          >
            <div className="flex-1 text-white">
              <h3 className="text-2xl font-black mb-3">مركز بيانات المستثمرين</h3>
              <p className="text-emerald-200 text-base leading-relaxed">
                للاطلاع على التقارير السنوية والفصلية وجميع الإفصاحات الرسمية للشركة.
              </p>
            </div>
            <div className="flex gap-4 flex-shrink-0">
              <Link to="/investors" className="flex items-center gap-2 px-7 py-3.5 font-bold rounded-xl text-sm transition-all hover:scale-105"
                style={{ backgroundColor: '#059669', color: 'white' }}>
                <Icon icon="mdi:chart-bar" />
                التقارير المالية
              </Link>
              <Link to="/contact" className="flex items-center gap-2 px-7 py-3.5 font-bold rounded-xl text-sm border-2 transition-all hover:scale-105"
                style={{ borderColor: 'rgba(255,255,255,0.35)', color: 'white' }}>
                <Icon icon="mdi:email-outline" />
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          8. NEWS SECTION
      ───────────────────────────────────── */}
      <section className="py-28 px-6" style={{ backgroundColor: '#f8f9f7' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <div className="section-label mb-4">المركز الإعلامي</div>
              <h2 className="font-black" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)', color: '#1a4731' }}>
                آخر الأخبار والفعاليات
              </h2>
              <p className="text-gray-500 mt-3">ابقَ على اطلاع بأحدث مستجدات وإنجازات شركة إسمنت البادية.</p>
            </div>
            <Link to="/news" className="btn-secondary flex-shrink-0">
              <Icon icon="mdi:newspaper-variant-outline" />
              عرض جميع الأخبار
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {news.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className="h-52 relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="text-xs font-bold px-3 py-1.5 rounded-full text-white"
                      style={{ backgroundColor: '#059669' }}>
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-7 flex-1 flex flex-col text-right">
                  <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
                    <Icon icon="mdi:calendar-outline" className="text-sm" />
                    {item.date}
                  </div>
                  <h3 className="font-black text-gray-900 text-lg leading-snug mb-3 flex-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{item.excerpt}</p>
                  <Link to="/news" className="flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all"
                    style={{ color: '#1a4731' }}>
                    <Icon icon="mdi:arrow-left" className="transition-transform group-hover:-translate-x-1" />
                    اقرأ المزيد
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          9. HUMAN RESOURCES / CAREERS
      ───────────────────────────────────── */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 rounded-3xl opacity-10" style={{ background: 'linear-gradient(135deg, #059669, #1a4731)' }} />
            <img
              src="/hr.webp"
              loading="lazy"
              decoding="async"
              alt="فريق إسمنت البادية — كوادر وطنية متخصصة"
              className="relative rounded-2xl shadow-2xl w-full object-cover"
              style={{ height: '480px' }}
            />
            {/* Stat overlay */}
            <div className="absolute bottom-6 left-6 bg-white rounded-xl p-4 shadow-xl text-right">
              <p className="font-black text-2xl" style={{ color: '#1a4731' }}>+500</p>
              <p className="text-xs text-gray-500 font-medium">موظف وطني متخصص</p>
            </div>
          </div>

          {/* Text */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="section-label">الموارد البشرية</div>
            <h2 className="font-black leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)', color: '#1a4731' }}>
              نبني المستقبل بعقول{' '}
              <span style={{ color: '#059669' }}>سورية</span>{' '}
              متميزة
            </h2>
            <p className="text-gray-600 leading-loose">
              يُمثّل كوادرنا الوطنية ثروتنا الأهم. نستثمر في تطوير قدراتهم ومنحهم بيئة عمل آمنة وملهمة تفتح لهم آفاق النمو المهني والشخصي.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {hrBenefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'rgba(5,150,105,0.08)', color: '#059669' }}>
                    <Icon icon={benefit.icon} className="text-base" />
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{benefit.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/about#hr" className="btn-primary">
                <Icon icon="mdi:briefcase-outline" />
                الوظائف المتاحة
              </Link>
              <Link to="/contact" className="btn-secondary">
                <Icon icon="mdi:send-outline" />
                أرسل سيرتك الذاتية
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────
          10. CONTACT CTA
      ───────────────────────────────────── */}
      <section className="py-28 px-6" style={{ backgroundColor: '#f8f9f7' }}>
        <div className="max-w-5xl mx-auto">
          <div className="rounded-3xl overflow-hidden relative">
            {/* Background */}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #1a4731 0%, #0f2d1e 100%)' }} />
            <div className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: '30px 30px',
              }}
            />

            {/* Content */}
            <div className="relative z-10 p-12 md:p-20 text-center">
              <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                <Icon icon="mdi:phone-in-talk-outline" className="text-4xl text-white" />
              </div>
              <h2 className="font-black text-white mb-4"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
                جاهزون لبناء{' '}
                <span style={{ color: '#34d399' }}>مستقبلك</span>
              </h2>
              <p className="text-emerald-100 mx-auto mb-10 leading-loose"
                style={{ maxWidth: '550px', fontSize: '1.05rem' }}>
                للاستفسارات التجارية، طلبات الاقتباس، أو معلومات إضافية — فريقنا المتخصص في خدمتكم.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="flex items-center justify-center gap-2.5 px-10 py-4 font-bold text-base rounded-xl transition-all hover:shadow-xl hover:scale-105"
                  style={{ backgroundColor: 'white', color: '#1a4731' }}>
                  <Icon icon="mdi:phone-outline" className="text-lg" />
                  تواصل معنا الآن
                </Link>
                <Link to="/products" className="flex items-center justify-center gap-2.5 px-10 py-4 font-bold text-base rounded-xl border-2 transition-all hover:scale-105"
                  style={{ borderColor: 'rgba(255,255,255,0.35)', color: 'white' }}>
                  <Icon icon="mdi:file-document-outline" />
                  طلب اقتباس سعر
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}