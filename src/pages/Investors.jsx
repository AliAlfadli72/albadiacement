import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const disclosures = [
  { date: '15 مارس 2026', title: 'إعلان نتائج الربع الأول 2026', type: 'مالي', icon: 'mdi:chart-bar' },
  { date: '01 مارس 2026', title: 'قرارات مجلس الإدارة في اجتماع مارس', type: 'إداري', icon: 'mdi:gavel' },
  { date: '15 فبراير 2026', title: 'إعلان توزيع الأرباح السنوية لعام 2025', type: 'مالي', icon: 'mdi:cash-multiple' },
  { date: '01 فبراير 2026', title: 'التقرير السنوي لعام 2025', type: 'تقرير', icon: 'mdi:file-chart' },
  { date: '20 يناير 2026', title: 'إعلان دعوة الجمعية العامة الاعتيادية', type: 'اجتماعات', icon: 'mdi:account-group' },
];

const financialReports = [
  { period: 'الربع الأول 2026', type: 'مالي فصلي', date: '15 مارس 2026', icon: 'mdi:file-chart-outline' },
  { period: 'التقرير السنوي 2025', type: 'سنوي', date: '01 فبراير 2026', icon: 'mdi:file-document-outline' },
  { period: 'الربع الرابع 2025', type: 'مالي فصلي', date: '15 ديسمبر 2025', icon: 'mdi:file-chart-outline' },
  { period: 'الربع الثالث 2025', type: 'مالي فصلي', date: '15 سبتمبر 2025', icon: 'mdi:file-chart-outline' },
  { period: 'الربع الثاني 2025', type: 'مالي فصلي', date: '15 يونيو 2025', icon: 'mdi:file-chart-outline' },
  { period: 'التقرير السنوي 2024', type: 'سنوي', date: '01 فبراير 2025', icon: 'mdi:file-document-outline' },
];

const governance = [
  { icon: 'mdi:file-account-outline', title: 'النظام الأساسي للشركة', desc: 'الوثيقة التأسيسية التي تحدد هيكل الشركة وأسس الحوكمة.' },
  { icon: 'mdi:account-group-outline', title: 'مجلس الإدارة', desc: 'تركيبة مجلس الإدارة وسيرة أعضائه واختصاصاته.' },
  { icon: 'mdi:shield-check-outline', title: 'لجنة التدقيق', desc: 'مهام ونتائج لجنة التدقيق الداخلي والرقابة المالية.' },
  { icon: 'mdi:scale-balance', title: 'سياسة الإفصاح', desc: 'معايير الإفصاح والشفافية وآليات التواصل مع المساهمين.' },
  { icon: 'mdi:cash-multiple', title: 'سياسة توزيع الأرباح', desc: 'آلية توزيع الأرباح والمعايير المعتمدة من قبل مجلس الإدارة.' },
  { icon: 'mdi:handshake-outline', title: 'معايير الصفقات مع الأطراف ذات الصلة', desc: 'إجراءات التعامل مع الأطراف المرتبطة وتجنب تضارب المصالح.' },
];

export default function Investors() {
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
            <Icon icon="mdi:chart-line" />
            علاقات المستثمرين
          </div>
          <h1 className="font-black text-white mb-5" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.15 }}>
            شفافية وثقة مع مساهمينا
          </h1>
          <p className="text-emerald-100 leading-loose mx-auto" style={{ maxWidth: '600px' }}>
            نوفر للمستثمرين والمساهمين منصة شفافة للوصول إلى كافة المعلومات المالية والإدارية وقرارات الشركة.
          </p>
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="py-0">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 shadow-xl rounded-2xl overflow-hidden -mt-1 border border-gray-100">
            {[
              { icon: 'mdi:domain', label: 'نوع الشركة', val: 'مساهمة عامة' },
              { icon: 'mdi:calendar-star', label: 'سنة التأسيس', val: '2008' },
              { icon: 'mdi:currency-usd', label: 'المبيعات السنوية', val: 'متاح بالتقارير' },
              { icon: 'mdi:certificate', label: 'الاعتمادات', val: 'ISO 9001' },
            ].map((s, i) => (
              <div key={i} className={`bg-white p-7 text-center flex flex-col items-center gap-2 ${i < 3 ? 'border-l border-gray-100' : ''}`}>
                <Icon icon={s.icon} className="text-2xl" style={{ color: '#059669' }} />
                <p className="font-black text-gray-900">{s.val}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DISCLOSURES */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10 flex-wrap gap-4">
            <div>
              <div className="section-label mb-3">الإفصاحات</div>
              <h2 className="font-black" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', color: '#1a4731' }}>أحدث الإعلانات والإفصاحات</h2>
            </div>
          </div>
          <div className="space-y-3">
            {disclosures.map((item, i) => (
              <div key={i} className="flex items-center gap-5 p-5 bg-white rounded-2xl border border-gray-100 hover:border-emerald-200 hover:shadow-md transition-all group cursor-pointer text-right">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(26,71,49,0.07)', color: '#1a4731' }}>
                  <Icon icon={item.icon} className="text-xl" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">{item.title}</h3>
                  <p className="text-sm text-gray-400 mt-0.5">{item.date}</p>
                </div>
                <span className="text-xs font-bold px-3 py-1.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: 'rgba(5,150,105,0.08)', color: '#059669' }}>
                  {item.type}
                </span>
                <Icon icon="mdi:download-outline" className="text-gray-300 group-hover:text-emerald-500 transition-colors text-xl flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINANCIAL REPORTS */}
      <section className="py-24 px-6" style={{ backgroundColor: '#f8f9f7' }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <div className="section-label mb-3">التقارير المالية</div>
            <h2 className="font-black" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', color: '#1a4731' }}>التقارير المالية الدورية</h2>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {financialReports.map((r, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 flex items-center gap-5 hover:shadow-md hover:border-emerald-200 transition-all group cursor-pointer text-right">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(26,71,49,0.07)', color: '#1a4731' }}>
                  <Icon icon={r.icon} className="text-2xl" />
                </div>
                <div className="flex-1">
                  <p className="font-black text-gray-900 group-hover:text-emerald-700 transition-colors">{r.period}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{r.date}</p>
                  <span className="text-xs font-semibold" style={{ color: '#059669' }}>{r.type}</span>
                </div>
                <Icon icon="mdi:file-download-outline" className="text-gray-300 group-hover:text-emerald-500 transition-colors text-2xl flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOVERNANCE */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="section-label mb-3">الحوكمة</div>
            <h2 className="font-black" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', color: '#1a4731' }}>الحوكمة المؤسسية</h2>
            <p className="text-gray-500 mt-3 max-w-xl">نؤمن بأن الحوكمة الرشيدة هي أساس الثقة بين الشركة ومساهميها وسائر أصحاب المصلحة.</p>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {governance.map((g, i) => (
              <div key={i} className="premium-card text-right group">
                <div className="w-13 h-13 w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: 'rgba(26,71,49,0.08)', color: '#1a4731' }}>
                  <Icon icon={g.icon} className="text-2xl" />
                </div>
                <h3 className="font-black text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors">{g.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{g.desc}</p>
                <div className="flex items-center gap-1.5 mt-4 text-sm font-bold" style={{ color: '#059669' }}>
                  <Icon icon="mdi:arrow-left" className="text-sm" />
                  عرض الوثيقة
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GENERAL ASSEMBLY */}
      <section className="py-24 px-6" style={{ backgroundColor: '#f8f9f7' }}>
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <div className="section-label mb-3">الهيئة العامة</div>
            <h2 className="font-black" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', color: '#1a4731' }}>اجتماعات الهيئة العامة</h2>
          </div>
          <div className="space-y-4">
            {[
              { year: '2026', type: 'الجمعية العامة الاعتيادية', date: '15 أبريل 2026', status: 'قادم', statusColor: '#059669' },
              { year: '2025', type: 'الجمعية العامة الاعتيادية', date: '15 أبريل 2025', status: 'منتهي', statusColor: '#6b7280' },
              { year: '2025', type: 'الجمعية العامة غير الاعتيادية', date: '10 أكتوبر 2025', status: 'منتهي', statusColor: '#6b7280' },
              { year: '2024', type: 'الجمعية العامة الاعتيادية', date: '15 أبريل 2024', status: 'منتهي', statusColor: '#6b7280' },
            ].map((a, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 flex items-center gap-5 text-right">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(26,71,49,0.07)', color: '#1a4731' }}>
                  <Icon icon="mdi:account-group-outline" className="text-xl" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">{a.type} — {a.year}</p>
                  <p className="text-sm text-gray-400 mt-0.5">{a.date}</p>
                </div>
                <span className="text-xs font-bold px-3 py-1.5 rounded-full" style={{ backgroundColor: `${a.statusColor}15`, color: a.statusColor }}>
                  {a.status}
                </span>
                <Icon icon="mdi:file-download-outline" className="text-gray-300 hover:text-emerald-500 transition-colors text-xl cursor-pointer flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTOR CONTACT */}
      <section className="py-20 px-6 text-center" style={{ background: 'linear-gradient(135deg, #1a4731 0%, #0f2d1e 100%)' }}>
        <div className="max-w-xl mx-auto">
          <Icon icon="mdi:email-outline" className="text-5xl mx-auto mb-5" style={{ color: '#34d399' }} />
          <h2 className="font-black text-white mb-3" style={{ fontSize: '1.75rem' }}>لديك سؤال كمستثمر؟</h2>
          <p className="text-emerald-200 mb-8">فريق علاقات المستثمرين لدينا مستعد للإجابة على استفساراتكم.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 font-bold rounded-xl hover:scale-105 transition-all"
            style={{ backgroundColor: 'white', color: '#1a4731' }}>
            <Icon icon="mdi:phone-outline" />
            تواصل مع قسم المستثمرين
          </Link>
        </div>
      </section>
    </div>
  );
}