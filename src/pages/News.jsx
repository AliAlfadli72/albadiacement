import { Calendar, ArrowLeft, Bell, Newspaper, Users, Globe } from 'lucide-react';

export default function News() {
  const news = [
    {
      title: "إعلان نتائج الربع الأول لعام 2026: نمو قياسي في الأرباح",
      date: "12 مارس 2026",
      category: "أخبار مالية",
      image: "https://images.unsplash.com/photo-1543286386-713bcd534a77?q=80&w=800",
      desc: "حققت شركة إسمنت البادية قفزة نوعية في إيراداتها بنسبة نمو بلغت 15% مقارنة بالعام الماضي، مما يعكس كفاءة العمليات التشغيلية.",
    },
    {
      title: "توسعة الخط الإنتاجي الثالث بأحدث التقنيات الألمانية",
      date: "5 فبراير 2026",
      category: "توسعة",
      image: "https://images.unsplash.com/photo-1581094288338-2314dddb7903?q=80&w=800",
      desc: "بدأ الفريق الهندسي بتركيب أنظمة تحكم ذكية تهدف لزيادة الطاقة الإنتاجية للمصنع بمقدار 500 ألف طن سنوياً.",
    },
    {
      title: "مشاركة متميزة في معرض 'ليبني' الدولي للبناء 2026",
      date: "20 يناير 2026",
      category: "فعاليات",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800",
      desc: "استعرضت الشركة حلولها المبتكرة للإسمنت الأخضر الصديق للبيئة وسط إشادة واسعة من كبار المطورين العقاريين.",
    },
    {
      title: "إطلاق استراتيجية 'البادية الخضراء' للاستدامة البيئية",
      date: "10 ديسمبر 2025",
      category: "استدامة",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=800",
      desc: "مبادرة وطنية شاملة لتقليل الانبعاثات الكربونية في مصانعنا بنسبة 20% بحلول عام 2030 من خلال الطاقة البديلة.",
    },
    {
      title: "انعقاد الجمعية العمومية والموافقة على توزيع الأرباح",
      date: "2 نوفمبر 2025",
      category: "إعلانات",
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800",
      desc: "صادقت الجمعية العمومية على تقرير مجلس الإدارة ووافقت على توزيع أرباح نقدية مجزية للمساهمين عن السنة المالية المنتهية.",
    },
    {
      title: "حصول مختبراتنا على شهادة الآيزو العالمية للجودة",
      date: "15 أكتوبر 2025",
      category: "إنجازات",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800",
      desc: "تأكيداً على التزامنا بأعلى المعايير، حصلت مختبرات ضبط الجودة في الشركة على اعتماد ISO 17025 العالمي.",
    },
  ];

  return (
    <div className="bg-neutral-50 text-neutral-900 font-sans" dir="rtl">

      {/* 1. DYNAMIC HEADER */}
      <section className="relative py-28 bg-blue-950 text-white overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
           <div className="absolute inset-0 bg-gradient-to-b from-blue-950/80 to-blue-950 z-10"></div>
           <img src="https://images.unsplash.com/photo-1504333638930-c8787321eee0?q=80&w=2000" className="w-full h-full object-cover opacity-30" alt="News BG" />
        </div>
        
        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
          <div className="flex justify-center mb-6">
            <span className="p-3 bg-emerald-500/20 rounded-2xl border border-emerald-500/30 text-emerald-400">
              <Newspaper size={32} />
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">المركز الإعلامي</h1>
          <p className="text-xl text-blue-100/80 max-w-2xl mx-auto font-light leading-relaxed">
            ابقَ على اطلاع دائم بآخر التطورات، الإعلانات الرسمية، وقصص النجاح في شركة إسمنت البادية.
          </p>
        </div>
      </section>

      {/* 2. FILTER BAR - Modern Pill Design */}
      <section className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-neutral-200 py-6 px-6">
        <div className="max-w-7xl mx-auto flex gap-3 justify-center overflow-x-auto no-scrollbar">
          {["الكل", "أخبار الشركة", "النتائج المالية", "الاستدامة", "الفعاليات"].map((cat, i) => (
            <button
              key={i}
              className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold transition-all ${
                i === 0 ? "bg-emerald-600 text-white shadow-lg shadow-emerald-200" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 3. NEWS GRID - Magazine Style */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {news.map((item, i) => (
            <article
              key={i}
              className="group bg-white rounded-3xl overflow-hidden border border-neutral-200 hover:border-emerald-500/50 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] flex flex-col"
            >
              {/* Image with Overlay */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt={item.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-4 right-4">
                  <span className="bg-emerald-600 text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-md shadow-lg">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-2 text-neutral-400 text-xs mb-4">
                  <Calendar size={14} />
                  <span>{item.date}</span>
                </div>

                <h3 className="font-bold text-xl mb-4 text-blue-950 group-hover:text-emerald-700 transition-colors leading-snug">
                  {item.title}
                </h3>

                <p className="text-neutral-600 text-sm mb-6 line-clamp-3 font-light leading-relaxed">
                  {item.desc}
                </p>

                <div className="mt-auto pt-6 border-t border-neutral-100">
                  <button className="flex items-center gap-2 text-emerald-600 font-bold text-sm group/btn">
                    تفاصيل الخبر
                    <ArrowLeft size={16} className="group-hover/btn:-translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}

        </div>

        {/* PAGINATION (UI) */}
        <div className="mt-16 flex justify-center gap-2">
            {[1, 2, 3].map(n => (
                <button key={n} className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${n === 1 ? 'bg-blue-950 text-white' : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50'}`}>
                    {n}
                </button>
            ))}
        </div>
      </section>

      {/* 4. NEWSLETTER / ALERT CTA */}
      <section className="py-24 px-6 bg-blue-950 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -mb-48 -mr-48"></div>
        
        <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] p-10 md:p-16 shadow-2xl relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 text-right">
            <div className="flex items-center gap-3 mb-4 text-emerald-600">
                <Bell className="animate-ring" />
                <span className="font-bold uppercase tracking-wider text-sm">خدمة الإشعارات</span>
            </div>
            <h2 className="text-3xl font-bold text-blue-950 mb-4">
              ابقَ أول من يعلم
            </h2>
            <p className="text-neutral-500 font-light">
              اشترك في نشرتنا البريدية لتصلك آخر الإعلانات الرسمية والتقارير المالية مباشرة إلى بريدك الإلكتروني.
            </p>
          </div>

          <div className="flex-1 w-full">
            <form className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="بريدك الإلكتروني" 
                className="flex-grow px-6 py-4 rounded-2xl bg-neutral-100 border-none focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-emerald-200 transition-all">
                اشترك الآن
              </button>
            </form>
            <p className="text-[10px] text-neutral-400 mt-4 text-center">
                نحن نحترم خصوصيتك. يمكنك إلغاء الاشتراك في أي وقت.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}