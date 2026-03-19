import { Phone, Mail, MapPin, Clock, Send, MessageSquare, Headphones, Building2, Users } from 'lucide-react';

export default function Contact() {
  const contactMethods = [
    { 
      icon: <Phone className="w-6 h-6" />, 
      title: "اتصل بنا", 
      details: "+963 11 000 0000", 
      sub: "متاحون من 8 صباحاً - 4 مساءً",
      color: "text-blue-600 bg-blue-50"
    },
    { 
      icon: <Mail className="w-6 h-6" />, 
      title: "البريد الإلكتروني", 
      details: "info@albadia-cement.com", 
      sub: "نرد خلال 24 ساعة عمل",
      color: "text-emerald-600 bg-emerald-50"
    },
    { 
      icon: <MapPin className="w-6 h-6" />, 
      title: "المقر الرئيسي", 
      details: "دمشق، أوتوستراد المزة", 
      sub: "بناء البادية، الطابق الخامس",
      color: "text-amber-600 bg-amber-50"
    }
  ];

  const departments = [
    { name: "إدارة المبيعات", email: "sales@albadia.com", icon: <Building2 size={18} /> },
    { name: "الدعم التقني للمشاريع", email: "tech@albadia.com", icon: <Headphones size={18} /> },
    { name: "علاقات المستثمرين", email: "investors@albadia.com", icon: <Users size={18} /> },
    { name: "الموارد البشرية", email: "hr@albadia.com", icon: <MessageSquare size={18} /> },
  ];

  return (
    <div className="bg-white text-neutral-900 font-sans" dir="rtl">

      {/* 1. HEADER - Modern Minimalist */}
      <section className="relative py-24 bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069" alt="Office" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight font-arabic">تواصل معنا</h1>
          <p className="text-xl text-blue-100/80 max-w-2xl mx-auto font-light leading-relaxed">
            فريقنا المتخصص مستعد دائماً لتقديم المشورة الفنية وتلبية احتياجاتكم الإنشائية في أي وقت.
          </p>
        </div>
      </section>

      {/* 2. CONTACT CARDS - Quick Access */}
      <section className="relative -mt-16 z-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {contactMethods.map((method, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-xl border border-neutral-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className={`${method.color} p-4 rounded-2xl mb-6 group-hover:scale-110 transition-transform`}>
                {method.icon}
              </div>
              <h3 className="text-lg font-bold text-blue-950 mb-2">{method.title}</h3>
              <p className="text-xl font-bold text-neutral-800 mb-1" dir="ltr">{method.details}</p>
              <p className="text-sm text-neutral-500 font-light">{method.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. MAIN CONTACT SECTION - Form & Departments */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid lg:grid-cols-12 gap-16">
        
        {/* FORM SIDE */}
        <div className="lg:col-span-7 bg-neutral-50 p-8 md:p-12 rounded-[2.5rem] border border-neutral-200">
          <div className="mb-10 text-right">
            <h2 className="text-3xl font-bold text-blue-950 mb-4 font-arabic">أرسل استفسارك</h2>
            <p className="text-neutral-500 font-light italic">سيتم توجيه رسالتك للقسم المختص فوراً.</p>
          </div>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-blue-950 mr-2">الاسم الكامل</label>
                <input type="text" placeholder="مثلاً: سامر الأحمد" className="w-full bg-white border border-neutral-200 p-4 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-blue-950 mr-2">البريد الإلكتروني</label>
                <input type="email" placeholder="example@mail.com" className="w-full bg-white border border-neutral-200 p-4 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" dir="ltr" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-blue-950 mr-2">الموضوع</label>
              <select className="w-full bg-white border border-neutral-200 p-4 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none appearance-none transition-all">
                <option>طلب عروض أسعار</option>
                <option>استشارة فنية</option>
                <option>وظائف شاغرة</option>
                <option>أخرى</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-blue-950 mr-2">الرسالة</label>
              <textarea placeholder="كيف يمكننا مساعدتك؟" rows="5" className="w-full bg-white border border-neutral-200 p-4 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"></textarea>
            </div>

            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-5 rounded-2xl shadow-lg shadow-emerald-100 flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02]">
              <Send size={20} />
              إرسال الرسالة
            </button>
          </form>
        </div>

        {/* INFO SIDE */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-blue-950 mb-8 font-arabic text-right">أقسام الشركة المباشرة</h2>
            <div className="space-y-4">
              {departments.map((dept, i) => (
                <div key={i} className="flex items-center justify-between p-5 bg-white border border-neutral-100 rounded-2xl hover:border-blue-200 hover:bg-blue-50/50 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {dept.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-950 text-sm">{dept.name}</h4>
                      <p className="text-xs text-neutral-500" dir="ltr">{dept.email}</p>
                    </div>
                  </div>
                  <button className="text-blue-400 hover:text-blue-700">
                    <Mail size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* MAP / LOCATION VIEW */}
          <div className="mt-auto relative rounded-[2.5rem] overflow-hidden h-72 border border-neutral-200 shadow-inner group">
            <div className="absolute inset-0 bg-neutral-200 flex flex-col items-center justify-center text-neutral-500 gap-3">
              <MapPin size={40} className="text-emerald-500 animate-bounce" />
              <p className="font-bold">عرض على خرائط Google</p>
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors pointer-events-none"></div>
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=800" 
                className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale" 
                alt="Map Preview"
              />
            </div>
            <a href="#" className="absolute bottom-6 left-6 right-6 bg-white py-3 rounded-xl text-center text-sm font-bold shadow-xl text-blue-950 hover:bg-neutral-50 transition-colors">
              فتح الخرائط
            </a>
          </div>
        </div>
      </section>

      {/* 4. OFFICE HOURS BANNER */}
      <section className="bg-neutral-50 py-12 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white rounded-full shadow-sm text-emerald-600">
              <Clock />
            </div>
            <div>
              <p className="text-sm text-neutral-500">ساعات العمل الرسمية</p>
              <p className="font-bold text-blue-950">الأحد - الخميس: 08:00 صباحاً - 04:30 مساءً</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3 rtl:space-x-reverse">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-neutral-300">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} className="rounded-full" alt="Staff" />
                </div>
              ))}
            </div>
            <p className="text-sm font-medium text-neutral-600">فريق الدعم متاح الآن لمساعدتك</p>
          </div>
        </div>
      </section>

    </div>
  );
}