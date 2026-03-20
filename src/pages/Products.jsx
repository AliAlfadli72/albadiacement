import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const products = [
  {
    id: 'opc',
    icon: 'mdi:cube-outline',
    name: 'إسمنت بورتلاندي عادي',
    abbr: 'OPC',
    fullName: 'Ordinary Portland Cement',
    desc: 'المنتج الأساسي والأكثر استخداماً في تشييد المباني والمنشآت الإنشائية العامة. يتميز بقوة ضغط عالية ومتينة مع توافر واسع وتكلفة اقتصادية.',
    specs: [
      { icon: 'mdi:thermometer', label: 'درجة المقاومة', val: '42.5 N/mm²' },
      { icon: 'mdi:timer-outline', label: 'وقت الشك الابتدائي', val: '≥ 60 دقيقة' },
      { icon: 'mdi:weight', label: 'الكثافة النوعية', val: '3.15 g/cm³' },
      { icon: 'mdi:certificate', label: 'المعيار', val: 'SYS 97' },
    ],
    uses: ['الإنشاءات العامة', 'الأبنية السكنية', 'الجسور والطرق', 'الخرسانة المسلحة'],
    color: '#1a4731',
  },
  {
    id: 'src',
    icon: 'mdi:shield-check-outline',
    name: 'إسمنت مقاوم للكبريتات',
    abbr: 'SRC',
    fullName: 'Sulphate Resistant Cement',
    desc: 'مصمم خصيصاً للمنشآت المعرضة للتأثير الكيميائي الكبريتي، كالتربة ذات الكبريتات العالية والمياه الكبريتية، يوفر حماية فائقة وعمراً أطول للمنشأة.',
    specs: [
      { icon: 'mdi:flask-outline', label: 'C₃A المحتوى', val: '≤ 3.5%' },
      { icon: 'mdi:thermometer', label: 'الكفاءة الانضغاطية', val: '42.5 N/mm²' },
      { icon: 'mdi:timer-outline', label: 'زمن الشك', val: '≥ 45 دقيقة' },
      { icon: 'mdi:certificate', label: 'المعيار', val: 'ASTM C150' },
    ],
    uses: ['الأساسات العميقة', 'شبكات الصرف الصحي', 'المنشآت الساحلية', 'خزانات المياه'],
    color: '#256245',
  },
  {
    id: 'owc',
    icon: 'mdi:oil-well',
    name: 'إسمنت آبار النفط',
    abbr: 'OWC',
    fullName: 'Oil Well Cement',
    desc: 'إسمنت صناعي متخصص مخصص لتغليف وعزل آبار النفط والغاز الطبيعي. مُصنَّع وفق أشد المواصفات الأمريكية والدولية الخاصة بقطاع البترول.',
    specs: [
      { icon: 'mdi:thermometer-high', label: 'مقاومة الحرارة', val: 'حتى 200°C' },
      { icon: 'mdi:gauge', label: 'مقاومة الضغط', val: 'حتى 15,000 psi' },
      { icon: 'mdi:timer-outline', label: 'زمن الضخ', val: '90-120 دقيقة' },
      { icon: 'mdi:certificate', label: 'المعيار', val: 'API Class G' },
    ],
    uses: ['حفر آبار النفط', 'تغليف الحالات', 'إعادة الإسمنت', 'السدادات البئرية'],
    color: '#1e2d3d',
  },
  {
    id: 'plc',
    icon: 'mdi:leaf-circle-outline',
    name: 'بوزولانا طبيعية',
    abbr: 'PLC',
    fullName: 'Portland Limestone/Pozzolana Cement',
    desc: 'مادة إسمنتية مضافة طبيعية تُحسّن خواص الخرسانة وتُقلل البصمة الكربونية عند الاستخدام. مثالية للمشاريع المهتمة بالاستدامة البيئية والبناء الأخضر.',
    specs: [
      { icon: 'mdi:leaf', label: 'تقليل الكربون', val: 'حتى 20%' },
      { icon: 'mdi:thermometer', label: 'القوة الانضغاطية', val: '32.5 N/mm²' },
      { icon: 'mdi:water-outline', label: 'نفاذية مياه', val: 'منخفضة جداً' },
      { icon: 'mdi:certificate', label: 'المعيار', val: 'EN 197-1' },
    ],
    uses: ['البناء الأخضر', 'الخرسانة الضخمة', 'المشاريع البيئية', 'السدود والخزانات'],
    color: '#059669',
  },
];

export default function Products() {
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
            <Icon icon="mdi:cube-outline" />
            منتجاتنا
          </div>
          <h1 className="font-black text-white mb-5" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.15 }}>
            منتجات ذات جودة موثوقة
          </h1>
          <p className="text-emerald-100 leading-loose mx-auto" style={{ maxWidth: '600px', fontSize: '1.1rem' }}>
            تشكيلة متخصصة من الإسمنت عالي الجودة لتلبية احتياجات كافة المشاريع الإنشائية والصناعية والبيئية.
          </p>
        </div>
      </section>

      {/* PRODUCTS LIST */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          {products.map((p, i) => (
            <div
              key={p.id}
              id={p.id}
              className={`grid lg:grid-cols-12 gap-10 items-start p-10 rounded-3xl border transition-all hover:shadow-lg ${
                i % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''
              }`}
              style={{ backgroundColor: '#f8f9f7', borderColor: '#f0f0f0' }}
            >
              {/* Header */}
              <div className={`lg:col-span-5 space-y-6 ${i % 2 !== 0 ? 'lg:col-start-8' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${p.color}14` }}>
                    <Icon icon={p.icon} className="text-3xl" style={{ color: p.color }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black px-3 py-1 rounded-lg text-white" style={{ backgroundColor: p.color }}>{p.abbr}</span>
                    </div>
                    <h2 className="text-2xl font-black text-gray-900 mt-1">{p.name}</h2>
                    <p className="text-xs text-gray-400 font-medium">{p.fullName}</p>
                  </div>
                </div>

                <p className="text-gray-600 leading-loose">{p.desc}</p>

                {/* Uses */}
                <div>
                  <p className="text-xs font-black text-gray-400 mb-3">تطبيقات رئيسية</p>
                  <div className="flex flex-wrap gap-2">
                    {p.uses.map((u, j) => (
                      <span key={j} className="text-xs px-3 py-1.5 rounded-full font-semibold"
                        style={{ backgroundColor: `${p.color}12`, color: p.color }}>
                        {u}
                      </span>
                    ))}
                  </div>
                </div>

                <Link to="/contact" className="flex items-center gap-2 font-bold text-sm"
                  style={{ color: p.color }}>
                  <Icon icon="mdi:download-outline" />
                  تحميل المواصفات الفنية
                </Link>
              </div>

              {/* Specs */}
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {p.specs.map((spec, j) => (
                  <div key={j} className="bg-white rounded-2xl p-6 border border-gray-100 flex items-center gap-4 text-right">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${p.color}10`, color: p.color }}>
                      <Icon icon={spec.icon} className="text-xl" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium">{spec.label}</p>
                      <p className="font-black text-gray-900" dir="ltr">{spec.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* QUALITY ASSURANCE */}
      <section className="py-24 px-6" style={{ backgroundColor: '#f8f9f7' }}>
        <div className="max-w-7xl mx-auto text-center mb-14">
          <div className="section-label mx-auto mb-4" style={{ justifyContent: 'center' }}>ضمان الجودة</div>
          <h2 className="font-black" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#1a4731' }}>جودة تُبنى بالمعايير</h2>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { icon: 'mdi:microscope', title: 'فحص دقيق في المختبر', desc: 'تخضع جميع دفعات الإنتاج لاختبارات جودة دقيقة ومتكررة في مختبراتنا المعتمدة قبل الشحن.', accent: '#1a4731' },
            { icon: 'mdi:certificate-outline', title: 'شهادات مطابقة دولية', desc: 'منتجاتنا معتمدة وفق المواصفات السورية SYSR والمعايير الدولية ISO وASTM وAPI.', accent: '#059669' },
            { icon: 'mdi:cog-transfer-outline', title: 'رقابة مستمرة على الإنتاج', desc: 'نطبق منهجية رقابة جودة شاملة لكل مرحلة من الإنتاج — من الخام إلى المنتج النهائي.', accent: '#b45309' },
          ].map((item, i) => (
            <div key={i} className="premium-card text-right">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ backgroundColor: `${item.accent}12`, color: item.accent }}>
                <Icon icon={item.icon} className="text-2xl" />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-loose">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center" style={{ background: 'linear-gradient(135deg, #1a4731 0%, #0f2d1e 100%)' }}>
        <div className="max-w-2xl mx-auto">
          <Icon icon="mdi:file-document-outline" className="text-5xl mx-auto mb-5" style={{ color: '#34d399' }} />
          <h2 className="font-black text-white mb-4" style={{ fontSize: '2rem' }}>طلب عينات أو اقتباس سعر</h2>
          <p className="text-emerald-200 mb-8 leading-relaxed">فريق مبيعاتنا مستعد لمساعدتك في اختيار المنتج المناسب لمشروعك وتقديم عرض سعر مفصّل.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="flex items-center justify-center gap-2 px-8 py-4 font-bold rounded-xl hover:scale-105 transition-all" style={{ backgroundColor: 'white', color: '#1a4731' }}>
              <Icon icon="mdi:phone-outline" />
              طلب اقتباس سعر
            </Link>
            <Link to="/contact" className="flex items-center justify-center gap-2 px-8 py-4 font-bold rounded-xl border-2 text-white hover:scale-105 transition-all" style={{ borderColor: 'rgba(255,255,255,0.35)' }}>
              <Icon icon="mdi:email-outline" />
              تواصل مع المبيعات
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}