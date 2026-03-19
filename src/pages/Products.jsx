import { Droplets, ShieldAlert, Zap, Factory, Paintbrush, ThermometerSnowflake, FileText, MessageSquare, ArrowLeft } from 'lucide-react';

export default function Products() {
  const products = [
    {
      name: "إسمنت بورتلاندي عادي (OPC)",
      desc: "المنتج الأكثر استخداماً في العالم، يتميز بمتانة عالية وقدرة تحمل فائقة.",
      uses: "الخرسانة المسلحة، الجسور، الهياكل السكنية العامة.",
      icon: <Factory className="w-8 h-8" />,
      tag: "الأكثر مبيعاً"
    },
    {
      name: "إسمنت مقاوم للكبريتات (SRC)",
      desc: "مصمم خصيصاً لمقاومة الأملاح والكبريتات في التربة والمياه الجوفية.",
      uses: "الأساسات، خطوط الصرف الصحي، المنشآت البحرية.",
      icon: <ShieldAlert className="w-8 h-8" />,
      tag: "بيئات قاسية"
    },
    {
      name: "إسمنت سريع التصلب",
      desc: "مثالي للمشاريع التي تتطلب سرعة في الإنجاز وفك القوالب الخشبية في وقت قياسي.",
      uses: "إصلاح الطرق، الصبات الخرسانية العاجلة، الأجواء الباردة.",
      icon: <Zap className="w-8 h-8" />,
      tag: "إنجاز سريع"
    },
    {
      name: "إسمنت بوزولاني",
      desc: "يتميز بانبعاث حراري منخفض ومقاومة ممتازة للعوامل الكيميائية طويلة الأمد.",
      uses: "البنية التحتية الضخمة، الموانئ، المنشآت المائية.",
      icon: <Droplets className="w-8 h-8" />,
      tag: "استدامة عالية"
    },
    {
      name: "إسمنت أبيض عالي الجودة",
      desc: "يجمع بين القوة الإنشائية والجمال البصري، مثالي للتصاميم المعمارية الحديثة.",
      uses: "التشطيبات النهائية، أحجار الديكور، الرخام الصناعي.",
      icon: <Paintbrush className="w-8 h-8" />,
      tag: "لمسات جمالية"
    },
    {
      name: "إسمنت منخفض الحرارة",
      desc: "يستخدم للتحكم في درجات الحرارة الناتجة عن التفاعلات الكيميائية في الكتل الضخمة.",
      uses: "بناء السدود، القواعد الخرسانية العملاقة، الصبات الكبيرة.",
      icon: <ThermometerSnowflake className="w-8 h-8" />,
      tag: "مشاريع ضخمة"
    },
  ];

  return (
    <div className="bg-neutral-50 text-neutral-900 overflow-x-hidden font-sans" dir="rtl">

      {/* 1. HEADER - Modern Corporate Hero */}
      <section className="relative py-24 bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000" 
            alt="صناعة الإسمنت" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-6">حلولنا الإنشائية</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
            ننتج تشكيلة واسعة من الإسمنت عالي الجودة، المصمم وفق أدق المعايير العالمية 
            ليكون الركيزة الأساسية لمشاريعكم الطموحة.
          </p>
        </div>
      </section>

      {/* 2. PRODUCTS GRID */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, i) => (
            <div
              key={i}
              className="group bg-white rounded-3xl overflow-hidden border border-neutral-200 hover:border-emerald-500 transition-all duration-300 hover:shadow-2xl flex flex-col"
            >
              {/* IMAGE PLACEHOLDER WITH TAG */}
              <div className="relative h-56 bg-neutral-200">
                <img 
                  src={`https://images.unsplash.com/photo-1589939705384-5185138a0470?q=80&w=800&auto=format&fit=crop`} // Concrete texture/construction
                  alt={product.name}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute top-4 right-4 bg-blue-950 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  {product.tag}
                </div>
                <div className="absolute -bottom-8 left-8 bg-emerald-600 text-white p-4 rounded-2xl shadow-xl group-hover:scale-110 transition-transform">
                  {product.icon}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-8 pt-12 flex-grow">
                <h3 className="text-2xl font-bold text-blue-950 mb-4 group-hover:text-emerald-600 transition-colors">
                  {product.name}
                </h3>

                <p className="text-neutral-600 text-base mb-6 font-light leading-relaxed">
                  {product.desc}
                </p>

                <div className="bg-neutral-50 p-4 rounded-xl mb-8">
                  <h4 className="text-sm font-bold text-blue-950 mb-2 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                    أبرز الاستخدامات:
                  </h4>
                  <p className="text-neutral-500 text-sm leading-relaxed leading-loose">
                    {product.uses}
                  </p>
                </div>

                {/* ACTIONS */}
                <div className="flex gap-4 mt-auto">
                  <button className="flex-grow flex items-center justify-center gap-2 bg-blue-950 text-white px-5 py-3 rounded-xl font-bold hover:bg-blue-900 transition-colors">
                    <FileText size={18} />
                    المواصفات الفنية
                  </button>
                  <button className="flex-shrink-0 bg-emerald-50 text-emerald-700 p-3 rounded-xl hover:bg-emerald-600 hover:text-white transition-all">
                    <MessageSquare size={22} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TECHNICAL SUPPORT CTA */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto bg-emerald-600 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 L100 0 L100 100 Z" fill="currentColor" />
            </svg>
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black mb-6">
              هل تحتاج لمواصفة فنية خاصة؟
            </h2>
            <p className="text-xl text-emerald-50 mb-10 max-w-2xl mx-auto font-light">
              نحن في شركة إسمنت البادية نمتلك مختبرات متطورة قادرة على تخصيص 
              خلطات إسمنتية تلبي احتياجات المشاريع الهندسية الكبرى.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-emerald-700 px-10 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                طلب استشارة تقنية
              </button>
              <button className="bg-emerald-700/50 border border-emerald-400/30 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all">
                تحميل الكتالوج الكامل
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}