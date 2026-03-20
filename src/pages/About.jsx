import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const values = [
  {
    icon: 'mdi:eye-outline',
    title: 'رؤيتنا',
    text: 'أن نكون الركيزة الأساسية في صناعة الإسمنت والحلول الإنشائية على مستوى سوريا والمنطقة، مساهمين في نهضة عمرانية بمسؤولية.',
    bg: '#f0f9f4', color: '#1a4731', accent: '#1a4731',
  },
  {
    icon: 'mdi:rocket-launch-outline',
    title: 'رسالتنا',
    text: 'تقديم منتجات إسمنتية عالية الجودة وحلول إنشائية متكاملة تضمن السلامة والأمان، دعماً لمشاريع التنمية والإعمار الوطني.',
    bg: '#f0fdf8', color: '#059669', accent: '#059669',
  },
  {
    icon: 'mdi:star-four-points-outline',
    title: 'قيمنا',
    text: 'النزاهة، الجودة المطلقة، الابتكار التقني، المسؤولية البيئية، والشفافية مع مساهمينا وعملائنا ومجتمعنا.',
    bg: '#fffbeb', color: '#b45309', accent: '#b45309',
  },
];

const milestones = [
  { year: '2008', icon: 'mdi:flag-outline', title: 'تأسيس الشركة', desc: 'انطلاق رحلة إسمنت البادية كشركة مساهمة مغفلة عامة مرخصة في الجمهورية العربية السورية.' },
  { year: '2011', icon: 'mdi:factory', title: 'بدء الإنتاج التجاري', desc: 'تشغيل أحدث خطوط الإنتاج بطاقة استيعابية ضخمة ومعتمدة بأعلى المعايير الصناعية.' },
  { year: '2018', icon: 'mdi:certificate-outline', title: 'الحصول على اعتمادات الجودة', desc: 'نيل شهادات المطابقة الدولية ISO وتعزيز الحصة السوقية في مختلف قطاعات الإنشاء.' },
  { year: '2022', icon: 'mdi:leaf', title: 'التحول نحو الإنتاج المستدام', desc: 'تبني تقنيات خضراء متقدمة لتقليل الانبعاثات الكربونية في عمليات التصنيع.' },
  { year: '2026', icon: 'mdi:trending-up', title: 'الحاضر والمستقبل', desc: 'مواصلة التوسع والتطوير لدعم مشاريع إعادة الإعمار والتنمية الوطنية في سوريا.' },
];

const leadership = [
  { name: 'أ.د. سليمان العلي', role: 'رئيس مجلس الإدارة', icon: 'mdi:account-tie' },
  { name: 'المهندس سامر منصور', role: 'المدير التنفيذي', icon: 'mdi:account-hard-hat' },
  { name: 'المهندس خالد الأحمد', role: 'مدير العمليات الصناعية', icon: 'mdi:cog-outline' },
];

export default function About() {
  return (
    <div className="bg-white text-gray-900 overflow-x-hidden" dir="rtl" style={{ fontFamily: "'Cairo', sans-serif" }}>

      {/* PAGE HERO */}
      <section className="relative pt-40 pb-24 overflow-hidden" style={{ backgroundColor: '#0f2d1e' }}>
        <div className="absolute inset-0 opacity-10">
          <img src="/about.webp" alt="" className="w-full h-full object-cover" loading="lazy" decoding="async" />
        </div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(10,30,20,0.97) 0%, rgba(15,45,30,0.85) 100%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold mb-6"
            style={{ borderColor: 'rgba(52,211,153,0.3)', color: '#34d399', backgroundColor: 'rgba(52,211,153,0.08)' }}>
            <Icon icon="mdi:information-outline" />
            عن الشركة
          </div>
          <h1 className="font-black text-white mb-5" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.15 }}>
            قصة نجاح وطنية
          </h1>
          <p className="text-emerald-100 leading-loose mx-auto" style={{ maxWidth: '600px', fontSize: '1.1rem' }}>
            إسمنت البادية — أكثر من صناعة، قصة إرادة وطنية تجمع بين الخبرة العريقة والتقنيات المستقبلية في دعم تنمية سوريا.
          </p>
        </div>
      </section>

      {/* ABOUT INTRO */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-7">
            <div className="section-label">إرث من التميز</div>
            <h2 className="font-black leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)', color: '#1a4731' }}>
              عقد من الريادة في دعم البنية التحتية الوطنية
            </h2>
            <div className="space-y-5 text-gray-600 leading-loose">
              <p>تأسست شركة إسمنت البادية كشركة مساهمة مغفلة عامة مرخصة ومقيدة في الجمهورية العربية السورية، استجابةً للحاجة الاستراتيجية لتوفير حلول إنشائية موثوقة في السوق السوري.</p>
              <p>تمتلك الشركة منشآت صناعية متكاملة تُعدّ من الأحدث في المنطقة، مُجهزة بأحدث تقنيات التصنيع والرقابة على الجودة. ونحرص على أن يكون كل منتج يخرج من مصانعنا مطابقاً لأرفع المعايير السورية والدولية.</p>
              <p>نؤمن بأن كل كيس إسمنت هو لبنة في بناء مستقبل سوريا، لذلك نلتزم برقابة صارمة وشاملة في كل مرحلة من مراحل الإنتاج.</p>
            </div>
            <div className="grid grid-cols-2 gap-5 pt-4">
              {[
                { icon: 'mdi:calendar-star', val: '2008', label: 'سنة التأسيس' },
                { icon: 'mdi:factory', val: '2M طن', label: 'طاقة إنتاجية سنوية' },
                { icon: 'mdi:account-group', val: '+500', label: 'موظف وطني' },
                { icon: 'mdi:certificate', val: 'ISO 9001', label: 'معتمد دولياً' },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl" style={{ backgroundColor: '#f8f9f7' }}>
                  <Icon icon={s.icon} className="text-2xl flex-shrink-0" style={{ color: '#059669' }} />
                  <div>
                    <p className="font-black" style={{ color: '#1a4731' }}>{s.val}</p>
                    <p className="text-xs text-gray-500">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl opacity-10" style={{ background: 'linear-gradient(135deg, #1a4731, #059669)' }} />
            <img src="/about.webp" alt="مصنع إسمنت البادية" className="relative rounded-2xl shadow-2xl w-full object-cover" loading="lazy" decoding="async" style={{ height: '500px' }} />
          </div>
        </div>
      </section>

      {/* VISION / MISSION / VALUES */}
      <section className="py-24 px-6" style={{ backgroundColor: '#f8f9f7' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="section-label mx-auto mb-4" style={{ justifyContent: 'center' }}>هويتنا</div>
            <h2 className="font-black" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#1a4731' }}>الرؤية والرسالة والقيم</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={i} className="premium-card text-right relative overflow-hidden group">
                <div className="absolute top-0 right-0 left-0 h-1 rounded-t-xl" style={{ backgroundColor: v.accent }} />
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mt-2 transition-transform group-hover:scale-110" style={{ backgroundColor: v.bg }}>
                  <Icon icon={v.icon} className="text-3xl" style={{ color: v.color }} />
                </div>
                <h3 className="text-2xl font-black mb-4" style={{ color: '#1a4731' }}>{v.title}</h3>
                <p className="text-gray-600 text-sm leading-loose">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="section-label mx-auto mb-4" style={{ justifyContent: 'center' }}>القيادة</div>
            <h2 className="font-black" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#1a4731' }}>القيادة الإستراتيجية</h2>
            <p className="text-gray-500 mt-3">نخبة من الخبرات الوطنية والدولية تقود مسيرة التطوير</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {leadership.map((l, i) => (
              <div key={i} className="premium-card text-center group">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-5 transition-transform group-hover:scale-110" style={{ backgroundColor: '#f0f9f4' }}>
                  <Icon icon={l.icon} className="text-4xl" style={{ color: '#1a4731' }} />
                </div>
                <h3 className="font-black text-gray-900 mb-1">{l.name}</h3>
                <p className="text-sm font-semibold" style={{ color: '#059669' }}>{l.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-24 px-6" style={{ backgroundColor: '#f8f9f7' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="section-label mx-auto mb-4" style={{ justifyContent: 'center' }}>مسيرتنا</div>
            <h2 className="font-black" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#1a4731' }}>خطواتنا عبر الزمن</h2>
          </div>
          <div className="relative border-r-2 pr-10 space-y-10" style={{ borderColor: '#d1fae5' }}>
            {milestones.map((m, i) => (
              <div key={i} className="relative group">
                {/* Dot */}
                <div className="absolute -right-[42px] top-2 w-7 h-7 rounded-full flex items-center justify-center bg-white border-4 transition-all group-hover:scale-125" style={{ borderColor: '#1a4731' }}>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#059669' }} />
                </div>
                <div className="p-7 rounded-2xl transition-all group-hover:shadow-md bg-white border border-gray-100">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-4 py-1 rounded-full text-sm font-black text-white" style={{ backgroundColor: '#1a4731' }}>{m.year}</span>
                    <Icon icon={m.icon} className="text-xl" style={{ color: '#059669' }} />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 mb-2">{m.title}</h3>
                  <p className="text-gray-500 leading-loose text-sm">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center" style={{ backgroundColor: '#1a4731' }}>
        <div className="max-w-2xl mx-auto">
          <h2 className="font-black text-white mb-4" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}>هل أنت مهتم بالتعاون معنا؟</h2>
          <p className="text-emerald-200 mb-8 leading-relaxed">سواء كنت مستثمراً، مقاولاً، أو شريكاً محتملاً — نرحب بك في عائلة إسمنت البادية.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="flex items-center justify-center gap-2 px-8 py-4 font-bold rounded-xl transition-all hover:scale-105" style={{ backgroundColor: 'white', color: '#1a4731' }}>
              <Icon icon="mdi:phone-outline" />
              تواصل معنا
            </Link>
            <Link to="/investors" className="flex items-center justify-center gap-2 px-8 py-4 font-bold rounded-xl border-2 text-white transition-all hover:scale-105" style={{ borderColor: 'rgba(255,255,255,0.35)' }}>
              <Icon icon="mdi:chart-bar" />
              علاقات المستثمرين
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}