import { Target, Lightbulb, Shield, Briefcase, Award, TrendingUp, Users, Calendar } from 'lucide-react';

const values = [
  { icon: Target, title: "رؤيتنا", text: "أن نكون الخيار الأول والركيزة الأساسية في صناعة الإسمنت على مستوى المنطقة، مساهمين في نهضة العمران بمسؤولية.", color: "bg-blue-50 text-blue-600" },
  { icon: Lightbulb, title: "رسالتنا", text: "تقديم حلول إنشائية ومنتجات إسمنتية عالية الجودة تضمن الأمان والاستدامة لمشاريع عملائنا ومجتمعنا.", color: "bg-emerald-50 text-emerald-600" },
  { icon: Shield, title: "قيمنا", text: "النزاهة، الجودة المطلقة، الابتكار التقني، والالتزام البيئي هي المحركات الأساسية لكل قرار نتخذه.", color: "bg-amber-50 text-amber-600" },
];

const milestones = [
  { year: "2008", title: "تأسيس الشركة", description: "انطلاق الرحلة كشركة مساهمة سورية برؤية عالمية." },
  { year: "2011", title: "بدء الإنتاج التجاري", description: "تشغيل أحدث الخطوط الإنتاجية بطاقة استيعابية ضخمة." },
  { year: "2018", title: "تطوير الجودة", description: "الحصول على شهادات المطابقة الدولية وتعزيز الحصة السوقية." },
  { year: "2024", title: "التحول المستدام", description: "تبني تقنيات خضراء لتقليل الانبعاثات الكربونية في التصنيع." },
];

export default function About() {
  return (
    <div className="bg-white text-neutral-900 overflow-x-hidden font-sans" dir="rtl">
      
      {/* 1. SOPHISTICATED HEADER */}
      <section className="relative py-28 bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070" alt="background" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto text-center px-6">
          <h1 className="text-5xl md:text-6xl font-black mb-8 leading-tight">من نحن</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
            إسمنت البادية ليست مجرد منشأة صناعية، بل هي قصة نجاح وطنية تجمع بين الخبرة العريقة والتقنيات المستقبلية.
          </p>
        </div>
      </section>

      {/* 2. DETAILED INTRO WITH IMAGE */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 text-emerald-600 font-bold tracking-wide">
                <span className="w-10 h-1 bg-emerald-600 rounded-full"></span>
                إرث من التميز
            </div>
            <h2 className="text-4xl font-bold text-blue-950 leading-tight">عقد من الريادة في دعم البنية التحتية الوطنية</h2>
            <div className="space-y-6 text-lg text-neutral-600 leading-relaxed font-light">
                <p>
                    تأسست شركة إسمنت البادية استجابةً للحاجة الملحة لحلول إنشائية عالية الاعتمادية. ومنذ ذلك الحين، قمنا بتطوير منشآت صناعية تعد الأحدث من نوعها في المنطقة، مع التركيز الكامل على الجودة والمواصفات الفنية الدقيقة.
                </p>
                <p>
                    نحن نؤمن بأن كل كيس إسمنت يخرج من مصانعنا هو لبنة في بناء مستقبل سورية، ولذلك نطبق صرامة رقابية تضمن تفوق منتجاتنا في أقسى الظروف البيئية والإنشائية.
                </p>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-emerald-100 rounded-2xl -z-10 group-hover:scale-105 transition-transform duration-500"></div>
            <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070" 
                alt="Industrial Site" 
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. VISION / MISSION / VALUES - Modern Grid */}
      <section className="py-24 bg-neutral-50 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div key={i} className="bg-white p-10 rounded-3xl shadow-xl border border-neutral-100 hover:shadow-2xl transition-all group">
              <div className={`${v.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                <v.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-blue-950">{v.title}</h3>
              <p className="text-neutral-600 leading-relaxed font-light">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. LEADERSHIP - Professional Profiles */}
      <section className="py-24 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4 text-blue-950">القيادة الإستراتيجية</h2>
        <p className="text-lg text-neutral-600 mb-16 font-light">نخبة من الخبرات الوطنية والعالمية تقود مسيرة التطوير</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { role: "رئيس مجلس الإدارة", name: "أ.د. سليمان العلي" },
            { role: "المدير التنفيذي", name: "المهندس سامر منصور" },
            { role: "مدير العمليات الصناعية", name: "المهندس خالد الأحمد" }
          ].map((leader, i) => (
            <div key={i} className="group overflow-hidden bg-white border border-neutral-200 rounded-2xl hover:border-emerald-300 transition-colors">
              <div className="h-72 bg-neutral-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-blue-950/20 group-hover:bg-transparent transition-colors"></div>
                {/* Placeholder image icon */}
                <div className="flex items-center justify-center h-full text-neutral-400">
                    <Users size={64} strokeWidth={1} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-blue-950 mb-1">{leader.name}</h3>
                <p className="text-emerald-600 font-medium">{leader.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. STATS BANNER */}
      <section className="bg-blue-900 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center text-white">
          {[
            { label: "خبرة في السوق", val: "+15 عام" },
            { label: "طاقة إنتاجية", val: "2M طن" },
            { label: "فريق العمل", val: "+500" },
            { label: "الاعتمادات الدولية", val: "ISO 9001" },
          ].map((s, i) => (
            <div key={i}>
                <div className="text-3xl md:text-4xl font-black mb-2 text-emerald-400">{s.val}</div>
                <div className="text-sm md:text-base text-blue-200 uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TIMELINE - Modern Vertical Approach */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center text-blue-950">مسيرتنا عبر الزمن</h2>
          <div className="relative border-r-2 border-emerald-100 pr-10 space-y-16">
            {milestones.map((m, i) => (
              <div key={i} className="relative">
                {/* Dot */}
                <div className="absolute -right-[47px] top-0 w-8 h-8 bg-white border-4 border-emerald-600 rounded-full z-10"></div>
                
                <div className="bg-neutral-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    <span className="inline-block px-4 py-1 bg-emerald-600 text-white rounded-full text-sm font-bold mb-4">
                        {m.year}
                    </span>
                    <h3 className="text-2xl font-bold text-blue-950 mb-3">{m.title}</h3>
                    <p className="text-neutral-600 font-light leading-relaxed">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}