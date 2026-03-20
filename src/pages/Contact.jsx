import { useState } from 'react';
import { Icon } from '@iconify/react';

const departments = [
  { icon: 'mdi:store-outline', name: 'قسم المبيعات', email: 'sales@albadia-cement.com', phone: '+963 11 000 0001', desc: 'للاستفسار عن المنتجات والأسعار وطلبات الاقتباس' },
  { icon: 'mdi:chart-line', name: 'علاقات المستثمرين', email: 'ir@albadia-cement.com', phone: '+963 11 000 0002', desc: 'للاستفسارات المالية والمساهمين والتقارير الرسمية' },
  { icon: 'mdi:account-group-outline', name: 'الموارد البشرية', email: 'hr@albadia-cement.com', phone: '+963 11 000 0003', desc: 'للتواصل حول الوظائف والتدريب والتيقف الوظيفي' },
  { icon: 'mdi:help-circle-outline', name: 'الاستفسارات العامة', email: 'info@albadia-cement.com', phone: '+963 11 000 0000', desc: 'للتواصل العام والملاحظات والاقتراحات' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', department: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
            <Icon icon="mdi:phone-outline" />
            اتصل بنا
          </div>
          <h1 className="font-black text-white mb-5" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.15 }}>
            تواصل مع فريقنا
          </h1>
          <p className="text-emerald-100 leading-loose mx-auto" style={{ maxWidth: '550px' }}>
            نحن هنا لمساعدتك. سواء كنت عميلاً أو مستثمراً أو شريكاً محتملاً — فريقنا في خدمتك.
          </p>
        </div>
      </section>

      {/* CONTACT INFO + FORM */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16">

          {/* LEFT: Company Info */}
          <div className="lg:col-span-5 space-y-10">

            {/* Company Details */}
            <div>
              <div className="section-label mb-5">معلومات الاتصال</div>
              <div className="space-y-5">
                {[
                  {
                    icon: 'mdi:map-marker-outline',
                    label: 'العنوان',
                    val: 'الجمهورية العربية السورية — المنطقة الصناعية، المبنى الإداري الرئيسي',
                  },
                  {
                    icon: 'mdi:phone-outline',
                    label: 'الهاتف الرئيسي',
                    val: '+963 11 000 0000',
                    ltr: true,
                  },
                  {
                    icon: 'mdi:fax',
                    label: 'الفاكس',
                    val: '+963 11 000 0001',
                    ltr: true,
                  },
                  {
                    icon: 'mdi:email-outline',
                    label: 'البريد الإلكتروني',
                    val: 'info@albadia-cement.com',
                  },
                  {
                    icon: 'mdi:clock-outline',
                    label: 'ساعات العمل',
                    val: 'الأحد – الخميس: 8:00 ص – 5:00 م',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-5 rounded-2xl" style={{ backgroundColor: '#f8f9f7' }}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(5,150,105,0.1)', color: '#059669' }}>
                      <Icon icon={item.icon} className="text-xl" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 mb-0.5">{item.label}</p>
                      <p className="font-semibold text-gray-800 text-sm" dir={item.ltr ? 'ltr' : undefined}>{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div>
              <div className="section-label mb-5">الموقع الجغرافي</div>
              <div
                className="h-64 rounded-2xl flex items-center justify-center border border-gray-100 overflow-hidden relative"
                style={{ backgroundColor: '#f0f4f0' }}
              >
                <div className="text-center">
                  <Icon icon="mdi:map-marker-radius-outline" className="text-5xl mb-2" style={{ color: '#1a4731' }} />
                  <p className="font-semibold text-gray-600 text-sm">عرض الخريطة</p>
                  <p className="text-xs text-gray-400">سوريا — المنطقة الصناعية</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="lg:col-span-7">
            <div className="section-label mb-5">أرسل رسالة</div>

            {submitted ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center space-y-5 py-16">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto" style={{ backgroundColor: 'rgba(5,150,105,0.1)' }}>
                    <Icon icon="mdi:check-circle-outline" className="text-4xl" style={{ color: '#059669' }} />
                  </div>
                  <h3 className="text-2xl font-black" style={{ color: '#1a4731' }}>تم إرسال رسالتك بنجاح!</h3>
                  <p className="text-gray-500">سيتواصل معك فريقنا المختص في أقرب وقت ممكن.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-primary mx-auto"
                  >
                    <Icon icon="mdi:email-outline" />
                    إرسال رسالة أخرى
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">الاسم الكامل *</label>
                    <input
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="الاسم الكامل"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none transition-all focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                      style={{ fontFamily: "'Cairo', sans-serif" }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">البريد الإلكتروني *</label>
                    <input
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none transition-all focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">رقم الهاتف</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+963 ..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none transition-all focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">القسم المعني</label>
                    <select
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none transition-all focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 bg-white"
                      style={{ fontFamily: "'Cairo', sans-serif" }}
                    >
                      <option value="">اختر القسم</option>
                      <option>المبيعات</option>
                      <option>علاقات المستثمرين</option>
                      <option>الموارد البشرية</option>
                      <option>الاستفسارات العامة</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">موضوع الرسالة *</label>
                  <input
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="موضوع رسالتك"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none transition-all focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">الرسالة *</label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="اكتب رسالتك هنا..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none transition-all focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 resize-none"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full justify-center py-4 text-base"
                >
                  <Icon icon="mdi:send-outline" className="text-lg" />
                  إرسال الرسالة
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="py-24 px-6" style={{ backgroundColor: '#f8f9f7' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-label mx-auto mb-4" style={{ justifyContent: 'center' }}>أقسامنا</div>
            <h2 className="font-black" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', color: '#1a4731' }}>تواصل مع القسم المناسب</h2>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {departments.map((dept, i) => (
              <div key={i} className="premium-card text-right group">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all group-hover:scale-110"
                  style={{ backgroundColor: 'rgba(26,71,49,0.07)', color: '#1a4731' }}>
                  <Icon icon={dept.icon} className="text-2xl" />
                </div>
                <h3 className="font-black text-gray-900 mb-2">{dept.name}</h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-5">{dept.desc}</p>
                <div className="space-y-2 border-t border-gray-100 pt-4">
                  <a href={`mailto:${dept.email}`} className="flex items-center gap-2 text-xs text-gray-500 hover:text-emerald-600 transition-colors">
                    <Icon icon="mdi:email-outline" className="text-sm flex-shrink-0" style={{ color: '#059669' }} />
                    {dept.email}
                  </a>
                  <a href={`tel:${dept.phone}`} className="flex items-center gap-2 text-xs text-gray-500 hover:text-emerald-600 transition-colors" dir="ltr">
                    <Icon icon="mdi:phone-outline" className="text-sm flex-shrink-0" style={{ color: '#059669' }} />
                    {dept.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}