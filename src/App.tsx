import { useState, useEffect } from 'react';
import {
  Network, Wifi, Zap, ShieldCheck, Clock, Users,
  Phone, Mail, MapPin, ChevronDown, Menu, X,
  CheckCircle, Star, Award, Globe, HeadphonesIcon,
  ArrowLeft, ArrowRight, Signal, Gauge
} from 'lucide-react';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const plans = [
    {
      name: 'اقتصادي',
      nameEn: 'Economy',
      speed: 'Mbps 10',
      price: '30,000',
      icon: <Signal className="w-8 h-8" />,
      features: ['سرعة 10 Mbps', 'مناسب للاستخدام العادي', 'تصفح', 'تحميل'],
      color: 'from-gray-400 to-gray-500',
      popular: false
    },
    {
      name: 'بلس',
      nameEn: 'Plus',
      speed: 'Mbps 15',
      price: '35,000',
      icon: <Signal className="w-8 h-8" />,
      features: ['سرعة 15 Mbps', 'مشاهدة الفيديو', 'ألعاب خفيفة', 'دعم فني'],
      color: 'from-blue-400 to-blue-500',
      popular: false
    },
    {
      name: 'ستاندرد',
      nameEn: 'Standard',
      speed: 'Mbps 20',
      price: '40,000',
      icon: <Wifi className="w-8 h-8" />,
      features: ['سرعة 20 Mbps', 'ألعاب أونلاين', 'فيديو عالي الجودة', 'IP ثابت'],
      color: 'from-blue-500 to-blue-600',
      popular: true
    },
    {
      name: 'توربو',
      nameEn: 'Turbo',
      speed: 'Mbps 30',
      price: '55,000',
      icon: <Zap className="w-8 h-8" />,
      features: ['سرعة 30 Mbps', 'تحميل سريع', 'ألعاب متقدمة', 'أولوية الدعم'],
      color: 'from-cyan-500 to-cyan-600',
      popular: false
    },
    {
      name: 'مور',
      nameEn: 'More',
      speed: 'Mbps 50',
      price: '75,000',
      icon: <Gauge className="w-8 h-8" />,
      features: ['سرعة 50 Mbps', 'تحميل فائق السرعة', 'للأعمال', 'DHCP/IP ثابت'],
      color: 'from-red-500 to-red-600',
      popular: false
    },
    {
      name: 'بيزنس برو',
      nameEn: 'Business Pro',
      speed: 'Mbps 100',
      price: '125,000',
      icon: <Award className="w-8 h-8" />,
      features: ['سرعة 100 Mbps', 'للشركات والمؤسسات', 'Service Level Agreement', 'دعم 24/7'],
      color: 'from-red-600 to-red-700',
      popular: false
    }
  ];

  const stats = [
    { number: '+500', label: 'عميل نشط', icon: <Users className="w-6 h-6" /> },
    { number: '+10', label: 'سنوات خبرة', icon: <Award className="w-6 h-6" /> },
    { number: '99.9%', label: 'وقت التشغيل', icon: <Zap className="w-6 h-6" /> },
    { number: '24/7', label: 'دعم فني', icon: <HeadphonesIcon className="w-6 h-6" /> }
  ];

  const whyUs = [
    {
      icon: <Zap className="w-10 h-10" />,
      title: 'سرعة فائقة',
      description: 'أحدث التقنيات لضمان أعلى سرعة ممكنة'
    },
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: 'اتصال مستقر',
      description: 'شبكة قوية ومستقرة على مدار الساعة'
    },
    {
      icon: <Clock className="w-10 h-10" />,
      title: 'دعم متواصل',
      description: 'فريق دعم فني متاح 24/7'
    },
    {
      icon: <Star className="w-10 h-10" />,
      title: 'أسعار منافسة',
      description: 'أفضل العروض والأسعار في السوق'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'
      }`}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#1D6FA5] to-[#E13E35] rounded-xl flex items-center justify-center shadow-lg">
                <Network className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className={`font-bold text-xl ${isScrolled ? 'text-[#0D3B5C]' : 'text-white'}`}>
                  ALKHAFAJI NET
                </h1>
                <p className={`text-xs ${isScrolled ? 'text-[#64748B]' : 'text-white/80'}`}>
                  Internet Services
                </p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {['الرئيسية', 'الباقات', 'لماذا نحن', 'تواصل معنا'].map((item) => (
                <a
                  key={item}
                  href={`#${item === 'الرئيسية' ? 'home' : item === 'الباقات' ? 'plans' : item === 'لماذا نحن' ? 'why-us' : 'contact'}`}
                  className={`font-medium transition-colors hover:text-[#E13E35] ${
                    isScrolled ? 'text-[#334155]' : 'text-white'
                  }`}
                >
                  {item}
                </a>
              ))}
              <button className="btn-primary text-sm py-3 px-6">
                اشترك الآن
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className={`w-7 h-7 ${isScrolled ? 'text-[#334155]' : 'text-white'}`} />
              ) : (
                <Menu className={`w-7 h-7 ${isScrolled ? 'text-[#334155]' : 'text-white'}`} />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl rounded-b-2xl p-6">
              {['الرئيسية', 'الباقات', 'لماذا نحن', 'تواصل معنا'].map((item) => (
                <a
                  key={item}
                  href={`#${item === 'الرئيسية' ? 'home' : item === 'الباقات' ? 'plans' : item === 'لماذا نحن' ? 'why-us' : 'contact'}`}
                  className="block py-3 text-[#334155] font-medium border-b border-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a href="https://wa.me/9647838812771?text=مرحباً، أريد الاشتراك" target="_blank" rel="noopener noreferrer" className="btn-primary w-full mt-4 flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 21l1.198-3.433a9.864 9.864 0 012.693-1.721 10.025 10.025 0 015.931 1.407l.127.215c2.505 4.677 6.222 7.682 10.365 7.682 5.553 0 10.886-4.333 10.889-9.885.001-5.55-4.499-9.836-10.888-9.836z"/></svg>
                  اشترك الآن
                </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center hero-gradient overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 grid-pattern opacity-30"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#0066CC] rounded-full blur-[120px] opacity-30"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#E63946] rounded-full blur-[150px] opacity-20"></div>

        {/* Floating Particles */}
        <div className="particles">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 5}s`
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div className="animate-float inline-block mb-6">
              <span className="bg-white/10 backdrop-blur-sm text-white px-6 py-2 rounded-full text-sm font-medium border border-white/20">
                🌐 أفضل خدمات الإنترنت في العراق
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-slide-up">
              ALKHAFAJI NET
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] to-white">
                للإنترنت
              </span>
            </h1>

            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto animate-slide-up" style={{animationDelay: '0.2s'}}>
              نقدم لك باقات إنترنت متنوعة تناسب جميع احتياجاتك.
              سرعة عالية، اتصال مستقر، وسعر منافس.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{animationDelay: '0.4s'}}>
              <a href="#plans" className="btn-primary flex items-center gap-2 justify-center">
                <span>عرض الباقات</span>
                <ChevronDown className="w-5 h-5" />
              </a>
              <a href="https://wa.me/9647838812771?text=مرحباً، أريد الاستفسار عن خدمات الإنترنت" target="_blank" rel="noopener noreferrer" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold border border-white/30 hover:bg-white/20 transition-all">
                تواصل معنا
              </a>
            </div>

            {/* Stats Bar */}
            <div className="mt-20 bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 animate-slide-up" style={{animationDelay: '0.6s'}}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-item text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <div className="text-[#E63946]">{stat.icon}</div>
                      <span className="text-4xl font-bold text-white">{stat.number}</span>
                    </div>
                    <p className="text-white/70 font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/60" />
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="py-24 bg-gray-50 grid-pattern">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#E13E35] font-semibold text-sm uppercase tracking-wider">باقاتنا</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0D3B5C] mt-3 mb-4">
              أسعار اشتراكات الإنترنت
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              اختر الباقة المناسبة لاحتياجاتك
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`service-card bg-white rounded-2xl p-8 shadow-lg animate-scale-in ${
                  plan.popular ? 'ring-4 ring-[#E13E35] ring-opacity-50' : ''
                }`}
                style={{animationDelay: `${index * 0.1}s`}}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-[#E13E35] text-white px-4 py-1 rounded-full text-sm font-bold">
                      الأكثر طلباً
                    </span>
                  </div>
                )}

                <div className={`w-20 h-20 bg-gradient-to-br ${plan.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg`}>
                  {plan.icon}
                </div>

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-[#0D3B5C]">{plan.name}</h3>
                  <p className="text-gray-500 text-sm">{plan.nameEn}</p>
                </div>

                <div className="bg-gradient-to-r from-[#1D6FA5] to-[#2A8FC2] rounded-xl p-6 mb-6 text-center">
                  <p className="text-white/80 text-sm mb-1">سعر الاشتراك الشهري</p>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-white/80">دينار</span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-center justify-center gap-2 bg-gray-100 rounded-lg py-3 px-4">
                    <Wifi className="w-5 h-5 text-[#1D6FA5]" />
                    <span className="font-bold text-[#1D6FA5]">{plan.speed}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/9647838812771?text=مرحباً، أريد الاشتراك بباقة ${plan.name} (${plan.nameEn}) - ${plan.speed}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-4 rounded-xl font-bold transition-all text-center block ${
                    plan.popular
                      ? 'bg-[#E13E35] text-white hover:bg-[#c13329]'
                      : 'bg-[#1D6FA5] text-white hover:bg-[#155d85]'
                  }`}
                >
                  اشترك الآن
                </a>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              💡 جميع الأسعار بالدينار العراقي وتشمل VAT
            </p>
            <p className="text-gray-500 text-sm">
              * الأسعار قابلة للتغيير، تواصل معنا للحصول على أحدث العروض
            </p>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#0066CC] font-semibold text-sm uppercase tracking-wider">لماذا نحن</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0D3B5C] mt-3 mb-4">
              لماذا تختار ALKHAFAJI NET؟
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              نقدم لك أفضل خدمات الإنترنت مع ضمان الجودة والموثوقية
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUs.map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-xl transition-all animate-scale-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#0066CC] to-[#00B4D8] rounded-2xl flex items-center justify-center text-white mb-6 mx-auto shadow-lg">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-[#001F3F] mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-20 bg-gradient-to-r from-[#001F3F] to-[#0066CC] rounded-3xl p-12 text-center">
            <h3 className="text-3xl font-bold text-white mb-6">
              جاهز للاشتراك؟
            </h3>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              تواصل معنا الآن واختر الباقة المناسبة لك.
              فريقنا جاهز لمساعدتك على مدار الساعة.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="btn-primary">
                تواصل معنا
              </a>
              <a href="https://wa.me/9647838812771?text=مرحباً، أريد الاشتراك بخدمة الإنترنت" target="_blank" rel="noopener noreferrer" className="bg-white text-[#1D6FA5] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all">
                واتساب: 0783881277
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#E13E35] font-semibold text-sm uppercase tracking-wider">تواصل معنا</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0D3B5C] mt-3 mb-4">
              نحن هنا لمساعدتك
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              تواصل معنا اليوم للاشتراك أو للاستفسار
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg flex items-start gap-6 hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 bg-gradient-to-br from-[#1D6FA5] to-[#2A8FC2] rounded-xl flex items-center justify-center text-white flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0D3B5C] text-xl mb-2">اتصل بنا</h3>
                  <p className="text-gray-600 mb-2">نحن متاحون للرد على استفساراتك</p>
                  <p className="text-[#1D6FA5] font-semibold text-lg">+964 783 881 277</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg flex items-start gap-6 hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 bg-gradient-to-br from-[#E13E35] to-[#2A8FC2] rounded-xl flex items-center justify-center text-white flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0D3B5C] text-xl mb-2">راسلنا</h3>
                  <p className="text-gray-600 mb-2">أرسل لنا بريداً إلكترونياً</p>
                  <p className="text-[#1D6FA5] font-semibold text-lg">135.aazz@mail.ru</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg flex items-start gap-6 hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 bg-gradient-to-br from-[#0D3B5C] to-[#1D6FA5] rounded-xl flex items-center justify-center text-white flex-shrink-0">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0D3B5C] text-xl mb-2">موقعنا</h3>
                  <p className="text-gray-600 mb-2">زورنا أو اتصل بنا</p>
                  <p className="text-gray-700 font-medium">بغداد، العراق - بابل</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg flex items-start gap-6 hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 bg-gradient-to-br from-[#2A8FC2] to-[#E13E35] rounded-xl flex items-center justify-center text-white flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0D3B5C] text-xl mb-2">ساعات العمل</h3>
                  <p className="text-gray-600 mb-2">متاحون طوال أيام الأسبوع</p>
                  <p className="text-gray-700 font-medium">24/7</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-[#0D3B5C] mb-6">اشترك الآن</h3>
              <form id="subscribeForm" className="space-y-5">
                <div>
                  <input
                    type="text"
                    id="subName"
                    placeholder="الاسم الكامل"
                    className="form-input"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    id="subPhone"
                    placeholder="رقم الهاتف"
                    className="form-input"
                  />
                </div>
                <div>
                  <select id="subPlan" className="form-input">
                    <option value="">اختر الباقة</option>
                    {plans.map((plan, i) => (
                      <option key={i} value={`${plan.name} (${plan.nameEn}) - ${plan.speed} - ${plan.price} دينار`}>{plan.name} - {plan.price} دينار</option>
                    ))}
                  </select>
                </div>
                <div>
                  <textarea
                    id="subNotes"
                    placeholder="ملاحظات إضافية (اختياري)..."
                    rows={4}
                    className="form-input resize-none"
                  ></textarea>
                </div>
                <button type="button" onClick={() => {
                  const name = (document.getElementById('subName') as HTMLInputElement).value;
                  const phone = (document.getElementById('subPhone') as HTMLInputElement).value;
                  const plan = (document.getElementById('subPlan') as HTMLSelectElement).value;
                  const notes = (document.getElementById('subNotes') as HTMLTextAreaElement).value;
                  const message = `طلب اشتراك جديد:%0A%0Aالاسم: ${name || 'غير محدد'}%0Aالهاتف: ${phone || 'غير محدد'}%0Aالباقة: ${plan || 'غير محددة'}%0Aالملاحظات: ${notes || 'لا توجد'}`;
                  window.open(`https://wa.me/9647838812771?text=${message}`, '_blank');
                }} className="btn-primary w-full flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 21l1.198-3.433a9.864 9.864 0 012.693-1.721 10.025 10.025 0 015.931 1.407l.127.215c2.505 4.677 6.222 7.682 10.365 7.682 5.553 0 10.886-4.333 10.889-9.885.001-5.55-4.499-9.836-10.888-9.836z"/></svg>
                  إرسال عبر واتساب
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0D3B5C] py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#1D6FA5] to-[#E13E35] rounded-xl flex items-center justify-center">
                  <Network className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-xl">ALKHAFAJI NET</h3>
                  <p className="text-white/60 text-sm">Internet Services</p>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed">
                شركة رائدة في مجال خدمات الإنترنت في العراق. نقدم أفضل الباقات بأفضل الأسعار.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6">روابط سريعة</h4>
              <ul className="space-y-3">
                {['الرئيسية', 'الباقات', 'لماذا نحن', 'تواصل معنا'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/70 hover:text-[#E13E35] transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6">باقاتنا</h4>
              <ul className="space-y-3">
                {['Economy - 30,000', 'Plus - 35,000', 'Standard - 40,000', 'Turbo - 55,000', 'More - 75,000', 'Business Pro - 125,000'].map((item) => (
                  <li key={item}>
                    <a href="#plans" className="text-white/70 hover:text-[#E13E35] transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6">تواصل معنا</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-white/70">
                  <Phone className="w-5 h-5 text-[#E13E35]" />
                  <span>+964 783 881 277</span>
                </li>
                <li className="flex items-center gap-3 text-white/70">
                  <Mail className="w-5 h-5 text-[#E13E35]" />
                  <span>135.aazz@mail.ru</span>
                </li>
                <li className="flex items-center gap-3 text-white/70">
                  <Globe className="w-5 h-5 text-[#E13E35]" />
                  <span>ALKHAFAJI NET</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2025 ALKHAFAJI NET. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-4 text-white/60 text-sm">
              <span>العراق - بغداد</span>
              <span>•</span>
              <span>Internet Services</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;