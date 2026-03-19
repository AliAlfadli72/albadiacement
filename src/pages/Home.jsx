import { Building2, Layers3, Target, Leaf, FlaskConical, Users, ShieldCheck, Newspaper, Phone } from 'lucide-react';

const features = [
  { icon: Building2, text: "صناعة وطنية رائدة", color: "text-blue-700" },
  { icon: Layers3, text: "طاقة إنتاجية ضخمة (2 مليون طن)", color: "text-emerald-500" },
  { icon: Target, text: "جودة موثوقة عالمياً", color: "text-blue-500" },
  { icon: Leaf, text: "التزام راسخ بالاستدامة البيئية", color: "text-green-500" },
];

const products = [
  { name: "إسمنت بورتلاندي عادي (OPC)", icon: FlaskConical },
  { name: "إسمنت مقاوم للكبريتات (SRC)", icon: Layers3 },
  { name: "إسمنت آبار النفط", icon: FlaskConical },
  { name: "بوزولانا طبيعية", icon: Leaf },
];

export default function Home() {
  return (
    <div className="bg-neutral-50 text-neutral-900 overflow-x-hidden font-sans" dir="rtl">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-neutral-950/70 z-10" />
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1590481816487-f87c53d07e60?q=80&w=2070&auto=format&fit=crop"
            alt="شركة إسمنت البادية - منشأة صناعية حديثة"
            className="w-full h-full object-cover scale-105"
          />
        </div>

        <div className="relative z-20 max-w-5xl mx-auto text-center px-6 md:px-12">
          <span className="inline-block bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 shadow-md">
            نسخة ديمو تجريبية
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.15] mb-8 drop-shadow-lg">
            شراكة راسخة <span className="text-emerald-400">تبني</span> المستقبل
          </h1>
          <p className="text-xl md:text-2xl text-neutral-100 max-w-3xl mx-auto mb-12 font-light leading-relaxed drop-shadow">
            شركة إسمنت البادية: ريادة وطنية، جودة عالمية، والتزام مستدام في قلب صناعة الإنشاءات السورية.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="bg-emerald-600 text-white font-bold px-10 py-4 rounded-xl shadow-xl hover:bg-emerald-700 transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto">
              استكشف حلولنا الإنشائية
            </button>
            <button className="bg-white/10 text-white border border-white/30 px-10 py-4 rounded-xl shadow-lg hover:bg-white/20 transition w-full sm:w-auto">
              من نحن
            </button>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="relative -mt-20 z-30 pb-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Building2, title: "سنة التأسيس", value: "2008", unit: "" },
            { icon: Layers3, title: "الطاقة الإنتاجية سنوياً", value: "2M", unit: "طن" },
            { icon: FlaskConical, title: "أنواع الإسمنت المنتجة", value: "+6", unit: "أصناف" },
            { icon: Users, title: "كوادرنا الوطنية", value: "+500", unit: "موظف" },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-2xl border border-neutral-100 text-center flex flex-col items-center transform transition hover:scale-105">
              <item.icon className="w-12 h-12 text-emerald-600 mb-6" />
              <h3 className="text-5xl font-black text-blue-900 mb-2 tracking-tight">
                {item.value}<span className="text-2xl font-bold text-neutral-400 mr-1">{item.unit}</span>
              </h3>
              <p className="text-lg text-neutral-700 font-medium">{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-6 space-y-6">
            <span className="text-blue-800 font-semibold text-lg flex items-center gap-2">
              <span className="w-8 h-px bg-blue-800"></span> لمحة عن الشركة
            </span>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              ركيزة أساسية في <span className="text-emerald-600">نهضة العمران</span> السوري
            </h2>
            <p className="text-lg text-neutral-700 leading-relaxed font-light">
              تأسست شركة إسمنت البادية كشركة مساهمة سورية، لتكون تجسيداً للشراكة الحقيقية والاستثمار الوطني الواعي. نحن لا ننتج الإسمنت فحسب، بل نقدم حلولاً إنشائية متكاملة تدعم مشاريع البنية التحتية، وتساهم في إعادة الإعمار، ملتزمين بأعلى معايير الجودة العالمية.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="bg-blue-900 text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-800 transition shadow-md">
                رسالتنا وقيمنا
              </button>
            </div>
          </div>
          <div className="md:col-span-6 relative h-96 md:h-[450px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop"
                alt="فريق عمل شركة إسمنت البادية"
                className="w-full h-full object-cover"
              />
          </div>
        </div>
      </section>

      {/* 4. KEY FEATURES */}
      <section className="py-24 px-6 bg-neutral-100">
        <div className="max-w-7xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-5">لماذا إسمنت البادية؟</h2>
            <p className="text-lg text-neutral-700 max-w-2xl mx-auto font-light">نتميز برؤية مؤسسية حديثة وقدرات صناعية متقدمة تضمن القيمة المضافة لشركائنا.</p>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border border-neutral-100 space-y-5 transform transition hover:-translate-y-2 hover:shadow-2xl text-right">
              <feature.icon className={`w-12 h-12 ${feature.color}`} />
              <p className="text-xl font-semibold text-neutral-900 leading-snug">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PRODUCTS SECTION */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">منتجات ذات جودة موثوقة</h2>
          <p className="text-lg text-neutral-700 max-w-3xl mx-auto font-light">تنتج شركة إسمنت البادية تشكيلة متنوعة من الإسمنت عالي الجودة لتلبية احتياجات كافة المشاريع الإنشائية.</p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, i) => (
            <div key={i} className="bg-white border border-neutral-200 rounded-3xl p-8 flex flex-col items-start gap-5 transition-all duration-300 hover:border-emerald-300 hover:shadow-xl group">
                <div className="bg-emerald-50 p-4 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition">
                    <product.icon className="w-8 h-8" />
                </div>
              <h3 className="font-bold text-2xl text-neutral-900 leading-tight text-right">{product.name}</h3>
              <p className="text-neutral-600 text-base leading-relaxed font-light text-right">حلول إنشائية متطورة تلبي أدق المعايير والمواصفات السورية والعالمية.</p>
              <button className="text-emerald-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all pt-2 mt-auto">
                <span className="transition-transform group-hover:-translate-x-1">←</span> عرض المواصفات الفنية
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SUSTAINABILITY & INVESTORS */}
      <section className="bg-blue-950 text-white py-28 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 relative z-10 items-center">
            <div className="space-y-6">
                <ShieldCheck className="w-16 h-16 text-emerald-400" />
                <h2 className="text-4xl md:text-5xl font-bold">الاستدامة والمسؤولية</h2>
                <p className="text-lg text-blue-100 font-light leading-relaxed">نلتزم بالإنتاج المسؤول وحماية البيئة ودعم المجتمعات المحلية كجزء لا يتجزأ من هويتنا.</p>
                <div className="grid grid-cols-2 gap-6 pt-4 text-right">
                    {[
                      { icon: Leaf, text: "حماية البيئة" },
                      { icon: Users, text: "تنمية المجتمع" },
                      { icon: ShieldCheck, text: "السلامة المهنية" },
                      { icon: Target, text: "الحوكمة والشفافية" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 bg-white/10 p-4 rounded-lg">
                        <item.icon className="w-6 h-6 text-emerald-300 flex-shrink-0" />
                        <span className="text-white font-medium">{item.text}</span>
                      </div>
                    ))}
                </div>
            </div>
             <div className="bg-white text-neutral-900 p-12 rounded-3xl shadow-2xl space-y-6 border border-neutral-100 text-right">
                <Target className="w-14 h-14 text-blue-900" />
                <h3 className="text-3xl font-bold text-blue-900">علاقات المساهمين</h3>
                <p className="text-lg text-neutral-700 font-light leading-relaxed">نوفر للمستثمرين منصة شفافة للوصول إلى التقارير المالية وإعلانات الشركة لتعزيز الثقة المتبادلة.</p>
                <button className="bg-blue-900 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-blue-800 transition w-full shadow-lg">
                  مركز بيانات المستثمرين
                </button>
            </div>
        </div>
      </section>

      {/* 7. NEWS SECTION */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between mb-16 gap-6">
          <div className="text-right">
            <h2 className="text-4xl md:text-5xl font-bold">آخر الأخبار والفعاليات</h2>
            <p className="text-lg text-neutral-700 font-light mt-2">ابقَ على اطلاع بأحدث مستجدات شركة إسمنت البادية وإنجازاتها.</p>
          </div>
          <button className="border-2 border-blue-900 text-blue-900 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition flex items-center gap-2">
            عرض كافة الأخبار <Newspaper className="w-5 h-5" />
          </button>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { title: "إسمنت البادية تعلن نتائجها المالية للربع الأول 2026", date: "15 مايو 2026", image: "https://images.unsplash.com/photo-1543286386-713bdd548678?q=80&w=2070" },
            { title: "تدشين خط إنتاج جديد بتقنيات متطورة وصديقة للبيئة", date: "02 مايو 2026", image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=2070" },
            { title: "شراكة استراتيجية لدعم مشاريع إعادة الإعمار في حلب", date: "20 أبريل 2026", image: "https://images.unsplash.com/photo-1590481816487-f87c53d07e60?q=80&w=2070" },
          ].map((news, i) => (
            <div key={i} className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-lg transition-all hover:shadow-2xl group flex flex-col text-right">
              <div className="h-60 relative overflow-hidden">
                <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 flex-grow flex flex-col gap-3">
                <span className="text-emerald-600 font-medium text-sm">{news.date}</span>
                <h3 className="font-bold text-2xl text-neutral-900 leading-snug flex-grow">{news.title}</h3>
                <button className="text-blue-900 font-semibold flex items-center gap-2 pt-3 mt-auto group-hover:gap-3 transition-all justify-end">
                   اقرأ المزيد <span className="transition-transform group-hover:-translate-x-1">←</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CALL TO ACTION */}
      <section className="bg-emerald-600 text-white py-24 px-6 md:px-12">
        <div className="max-w-5xl mx-auto text-center space-y-8 p-12 bg-white/5 rounded-3xl border border-white/10 shadow-2xl">
          <Phone className="w-16 h-16 text-emerald-300 mx-auto" />
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">جاهزون لبناء <span className="text-emerald-200">مستقبلك</span></h2>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto font-light leading-relaxed">
            للاستفسارات التجارية، طلبات الاقتباس، أو معلومات إضافية حول منتجاتنا وحلولنا، فريقنا المتخصص في خدمتكم.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
            <button className="bg-white text-emerald-700 font-bold px-10 py-4 rounded-xl shadow-lg hover:bg-neutral-100 transition w-full sm:w-auto text-lg">
              تواصل معنا الآن
            </button>
            <button className="bg-emerald-700/50 text-white border border-emerald-400/30 px-10 py-4 rounded-xl shadow-lg hover:bg-emerald-700/70 transition w-full sm:w-auto text-lg">
              طلب اقتباس سعر
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}