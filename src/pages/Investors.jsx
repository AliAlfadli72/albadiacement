import { FileDown, PieChart, ShieldCheck, TrendingUp, HelpCircle, Mail, Download, ExternalLink, ChevronDown } from 'lucide-react';

export default function Investors() {
  const reports = [
    { title: "التقرير المالي السنوي 2025", type: "تقارير سنوية", date: "مارس 2025", size: "4.2 MB" },
    { title: "بيان الأرباح والخسائر - الربع الرابع", type: "تقارير ربعية", date: "يناير 2025", size: "2.1 MB" },
    { title: "إعلان توزيع أرباح المساهمين", type: "إعلانات", date: "فبراير 2025", size: "1.5 MB" },
    { title: "محضر اجتماع الجمعية العمومية العادية", type: "اجتماعات", date: "ديسمبر 2024", size: "3.8 MB" },
    { title: "دليل حوكمة الشركات وتضارب المصالح", type: "حوكمة", date: "أكتوبر 2024", size: "5.0 MB" },
    { title: "تقرير الاستدامة والمسؤولية الاجتماعية", type: "تقارير", date: "سبتمبر 2024", size: "6.4 MB" },
  ];

  return (
    <div className="bg-neutral-50 text-neutral-900 font-sans" dir="rtl">
      
      {/* 1. HERO SECTION - Professional Corporate Look */}
      <section className="relative py-24 bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=2070" 
            alt="Stock Market Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <span className="inline-block bg-emerald-500/20 text-emerald-400 px-4 py-1 rounded-full text-sm font-bold mb-6 border border-emerald-500/30">
            بوابة المساهمين
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-6">علاقات المستثمرين</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
            نحن نؤمن بأن الشفافية هي حجر الزاوية في علاقتنا مع مساهمينا. نوفر هنا كافة البيانات والتقارير التي تضمن لكم رؤية واضحة لأداء الشركة ونموها.
          </p>
        </div>
      </section>

      {/* 2. KEY HIGHLIGHTS - Trust Cards */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <TrendingUp className="text-emerald-600" />, title: "أداء مالي مستدام", desc: "سجل حافل من النمو في الإيرادات وصافي الأرباح يعكس قوة نموذج أعمالنا." },
            { icon: <ShieldCheck className="text-blue-600" />, title: "التزام بالحوكمة", desc: "نطبق أعلى معايير الحوكمة الرشيدة لضمان حقوق كافة المساهمين والشركاء." },
            { icon: <PieChart className="text-purple-600" />, title: "رؤية مستقبلية", desc: "خطط توسعية مدروسة تهدف إلى تعظيم القيمة الرأسمالية على المدى الطويل." }
          ].map((card, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-neutral-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-blue-950 mb-3">{card.title}</h3>
              <p className="text-neutral-600 leading-relaxed font-light">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. DOWNLOADABLE REPORTS - Modern List */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="text-right">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-4">مركز التقارير والإفصاحات</h2>
              <p className="text-neutral-500 font-light">يمكنكم تحميل كافة الوثائق الرسمية والتقارير المالية بصيغة PDF</p>
            </div>
            <div className="flex gap-3">
              <button className="bg-neutral-100 text-neutral-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-neutral-200 transition">تصفية حسب السنة</button>
              <button className="bg-neutral-100 text-neutral-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-neutral-200 transition">كل الأنواع</button>
            </div>
          </div>

          <div className="grid gap-4">
            {reports.map((item, i) => (
              <div
                key={i}
                className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-white border border-neutral-100 rounded-2xl hover:border-emerald-500 hover:bg-emerald-50/30 transition-all shadow-sm"
              >
                <div className="flex items-center gap-5 mb-4 md:mb-0">
                  <div className="hidden sm:flex w-12 h-12 bg-red-50 text-red-500 rounded-xl items-center justify-center">
                    <FileDown size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-blue-950 group-hover:text-emerald-700 transition-colors">{item.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-neutral-500 mt-1">
                      <span className="flex items-center gap-1"><span className="w-2 h-2 bg-neutral-300 rounded-full"></span> {item.type}</span>
                      <span>{item.date}</span>
                      <span className="bg-neutral-100 px-2 py-0.5 rounded text-xs">{item.size}</span>
                    </div>
                  </div>
                </div>

                <button className="flex items-center justify-center gap-2 bg-white border border-neutral-300 text-neutral-700 px-6 py-2.5 rounded-xl font-bold hover:bg-blue-950 hover:text-white hover:border-blue-950 transition-all group/btn">
                  <Download size={18} className="group-hover/btn:animate-bounce" />
                  تحميل الملف
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQ - Investor Specific */}
      <section className="py-24 bg-neutral-50 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <HelpCircle size={48} className="mx-auto text-emerald-600 mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950">الأسئلة المتكررة للمساهمين</h2>
          </div>

          <div className="space-y-4">
            {[
              { q: "متى يتم الإعلان عن النتائج المالية الربعية؟", a: "يتم الإعلان عادةً خلال 45 يوماً من نهاية الفترة المالية الربعية عبر الموقع الرسمي وهيئة الأوراق المالية." },
              { q: "ما هي آلية توزيع الأرباح المتبعة في الشركة؟", a: "يتم اقتراح توزيع الأرباح من قبل مجلس الإدارة بناءً على النتائج المحققة، ويتم إقراره في اجتماع الجمعية العمومية السنوي." },
              { q: "كيف يمكنني تحديث بياناتي كمساهم؟", a: "يمكنكم التواصل مع قسم علاقات المستثمرين مباشرة أو من خلال المصرف المعتمد لإدارة سجل المساهمين." },
            ].map((faq, i) => (
              <div key={i} className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
                <button className="w-full flex items-center justify-between p-6 text-right font-bold text-blue-950 hover:bg-neutral-50 transition">
                  {faq.q}
                  <ChevronDown size={20} className="text-neutral-400" />
                </button>
                <div className="px-6 pb-6 text-neutral-600 font-light leading-relaxed border-t border-neutral-50 pt-4">
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INVESTOR CONTACT CTA */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-blue-950 rounded-[2.5rem] p-12 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="relative z-10">
            <Mail size={48} className="mx-auto text-emerald-400 mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">تواصل مباشر مع علاقات المستثمرين</h2>
            <p className="text-blue-200 mb-10 max-w-2xl mx-auto">
              نحن هنا للإجابة على كافة استفساراتكم المتعلقة بالأداء المالي، الحوكمة، أو شؤون المساهمين.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:investors@badia-cement.com" className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2">
                investors@badia-cement.com
                <ExternalLink size={18} />
              </a>
              <button className="bg-white/10 border border-white/20 hover:bg-white/20 text-white px-10 py-4 rounded-2xl font-bold transition-all">
                طلب موعد اجتماع
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}