/* =========================================================
   META IT SCHOOL — INTERACTIVE ENGINE & MULTILINGUAL LOGIC
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. LOADER
  const loader = document.getElementById('pageLoader');
  setTimeout(() => {
    if (loader) loader.classList.add('fade-out');
  }, 450);

  // 2. TRANSLATIONS (UZ / RU / EN)
  const TRANSLATIONS = {
    uz: {
      nav_city: "Andijon IT Akademiyasi",
      nav_home: "Bosh sahifa",
      nav_about: "Biz haqimizda",
      nav_courses: "Kurslar",
      nav_mentors: "Mentorlar",
      nav_results: "Natijalar",
      nav_gallery: "Galereya",
      nav_contact: "Aloqa",
      nav_register: "Ro‘yxatdan o‘tish",
      dot_faq: "❓ Ko‘p beriladigan savollar",
      dot_consult: "💬 Bepul maslahat olish",
      dot_admin: "✈️ Administrator (Telegram)",
      hero_badge: "Andijon • 7–19 yoshli o‘quvchilar uchun",
      hero_title_1: "KELAJAK KASBLARINI",
      hero_title_blue: "BUGUNDAN",
      hero_title_2: "EGALLANG!",
      hero_desc: "Andijondagi eng innovatsion IT markazda dasturlash va robototexnika olamini kashf eting!",
      btn_view_courses: "Kurslarni ko‘rish",
      btn_free_consult: "Bepul maslahat olish",
      stat_grads: "Bitiruvchilar",
      stat_years: "yil",
      stat_exp: "Mentorlar tajribasi",
      stat_age_unit: "yosh",
      stat_age: "O‘quvchilar yoshi",
      about_tag: "BIZ HAQIMIZDA",
      about_title: "META IT SCHOOL — ANDIJONDAGI ENG YIRIK IT MARKAZ",
      about_sub: "Zamonaviy texnologiyalar, kuchli mentorlar jamoasi va amaliy ta’lim orqali yoshlarni xalqaro IT bozoriga tayyorlaymiz.",
      ab_1_t: "Andijondagi yirik IT markaz",
      ab_1_d: "Shahar markazida joylashgan qulay va shinam o‘quv binosi.",
      ab_2_t: "8–10 yillik tajribaga ega mentorlar",
      ab_2_d: "Real loyihalarda ishlagan kuchli dasturchi ustozlar.",
      ab_3_t: "3500+ bitiruvchilar va xalqaro natijalar",
      ab_3_d: "Bitiruvchilarimiz orasida chet el IT kompaniyalarida ishlayotgan yoshlar bor.",
      ab_4_t: "Zamonaviy kompyuter xonalari",
      ab_4_d: "Har bir o‘quvchi uchun tezkor kompyuter va yuqori tezlikdagi internet.",
      ab_5_t: "Amaliy mashg‘ulotlar va zamonaviy metodika",
      ab_5_d: "80% amaliyot, real loyihalar va gamifikatsiya asosidagi darslar.",
      courses_tag: "YO‘NALISHLAR",
      courses_title: "ZAMONAVIY IT KURSLARIMIZ",
      courses_sub: "7–19 yosh oralig‘idagi o‘quvchilar uchun maxsus moslashtirilgan o‘quv dasturlari",
      mentors_tag: "JAMOAMIZ",
      mentors_title: "TAJRIBALI MENTORLARIMIZ",
      mentors_sample_note: "* Quyida akademiya mentorlarining namunaviy profillari keltirilgan",
      results_tag: "NATIJALAR",
      results_title: "3500+ BITIRUVCHILAR VA O‘QUVCHILAR LOYIHALARI",
      results_sub: "Xalqaro IT kompaniyalarga ishga kirgan bitiruvchilarimiz va o‘quvchilarimizning muvaffaqiyat hikoyalari (namunaviy)",
      projects_title: "O‘quvchilar yaratgan IT loyihalar",
      gallery_tag: "GALEREYA",
      gallery_title: "META IT SCHOOL HAYOTIDAN LAVHALAR",
      gal_all: "Barchasi",
      gal_lessons: "Dars jarayonlari",
      gal_rooms: "Kompyuter xonalari",
      gal_robotics: "Robototexnika",
      gal_events: "Tadbirlar & Bitiruvchilar",
      faq_title: "KO‘P BERILADIGAN SAVOLLAR",
      contact_tag: "ALOQA",
      contact_title: "BIZ BILAN BOG‘LANING",
      c_phone_lbl: "Telefon raqam",
      c_admin_lbl: "Administrator",
      c_addr_lbl: "Manzil",
      c_addr_val: "Andijon shahri",
      btn_call: "📞 Qo‘ng‘iroq qilish",
      footer_desc: "Andijondagi 7–19 yoshli yoshlar uchun zamonaviy dasturlash, robototexnika va sun’iy intellekt akademiyasi.",
      footer_nav: "Sayt bo‘limlari",
      footer_rights: "Barcha huquqlar himoyalangan.",
      reg_title: "Kursga ro‘yxatdan o‘tish",
      reg_sub: "Ma’lumotlaringizni qoldiring, administratorimiz tez orada bog‘lanadi.",
      f_name: "Ism *",
      f_surname: "Familiya *",
      f_age: "Yosh (7–19) *",
      f_course: "Kursni tanlang *",
      f_phone: "Telefon raqami *",
      f_parent_phone: "Ota-ona telefon raqami *",
      f_submit: "Tasdiqlash va yuborish",
      succ_title: "Ma’lumotlar muvaffaqiyatli tekshirildi!",
      succ_notice: "ℹ️ Eslatma: Sayt hozircha demo (frontend) rejimida ishlamoqda, shu sababli ariza serverga yuborilmadi. Tezkor ro‘yxatdan o‘tish uchun Telegram administratorimizga yozishingiz mumkin:",
      btn_details: "Batafsil",
      btn_enroll: "Yozilish"
    },
    ru: {
      nav_city: "IT Академия в Андижане",
      nav_home: "Главная",
      nav_about: "О нас",
      nav_courses: "Курсы",
      nav_mentors: "Менторы",
      nav_results: "Результаты",
      nav_gallery: "Галерея",
      nav_contact: "Контакты",
      nav_register: "Регистрация",
      dot_faq: "❓ Частые вопросы",
      dot_consult: "💬 Бесплатная консультация",
      dot_admin: "✈️ Администратор (Telegram)",
      hero_badge: "Андижан • Для учеников 7–19 лет",
      hero_title_1: "ОСВОЙТЕ ПРОФЕССИИ БУДУЩЕГО",
      hero_title_blue: "УЖЕ СЕГОДНЯ!",
      hero_title_2: "",
      hero_desc: "Откройте мир программирования и робототехники в самом инновационном IT-центре Андижана!",
      btn_view_courses: "Смотреть курсы",
      btn_free_consult: "Бесплатная консультация",
      stat_grads: "Выпускников",
      stat_years: "лет",
      stat_exp: "Опыт менторов",
      stat_age_unit: "лет",
      stat_age: "Возраст учеников",
      about_tag: "О НАС",
      about_title: "META IT SCHOOL — КРУПНЕЙШИЙ IT-ЦЕНТР В АНДИЖАНЕ",
      about_sub: "Мы готовим молодежь к международному IT-рынку с помощью современных технологий, сильных менторов и практики.",
      ab_1_t: "Крупный IT-центр в Андижане",
      ab_1_d: "Удобное и современное учебное здание в центре города.",
      ab_2_t: "Менторы с опытом 8–10 лет",
      ab_2_d: "Сильные преподаватели-практики с опытом реальных проектов.",
      ab_3_t: "3500+ выпускников и международный успех",
      ab_3_d: "Среди наших выпускников есть специалисты зарубежных IT-компаний.",
      ab_4_t: "Современные компьютерные классы",
      ab_4_d: "Мощные компьютеры и высокоскоростной интернет для каждого ученика.",
      ab_5_t: "Практические занятия и современная методика",
      ab_5_d: "80% практики, реальные проекты и геймификация обучения.",
      courses_tag: "НАПРАВЛЕНИЯ",
      courses_title: "НАШИ СОВРЕМЕННЫЕ IT-КУРСЫ",
      courses_sub: "Программы обучения, специально адаптированные для учеников 7–19 лет",
      mentors_tag: "КОМАНДА",
      mentors_title: "НАШИ ОПЫТНЫЕ МЕНТОРЫ",
      mentors_sample_note: "* Ниже представлены демонстрационные профили менторов академии",
      results_tag: "РЕЗУЛЬТАТЫ",
      results_title: "3500+ ВЫПУСКНИКОВ И ПРОЕКТЫ УЧЕНИКОВ",
      results_sub: "Истории успеха выпускников, работающих в международных IT-компаниях (примеры)",
      projects_title: "IT-проекты наших учеников",
      gallery_tag: "ГАЛЕРЕЯ",
      gallery_title: "КАДРЫ ИЗ ЖИЗНИ META IT SCHOOL",
      gal_all: "Все",
      gal_lessons: "Учебный процесс",
      gal_rooms: "Компьютерные классы",
      gal_robotics: "Робототехника",
      gal_events: "Мероприятия и выпускники",
      faq_title: "ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ",
      contact_tag: "КОНТАКТЫ",
      contact_title: "СВЯЖИТЕСЬ С НАМИ",
      c_phone_lbl: "Номер телефона",
      c_admin_lbl: "Администратор",
      c_addr_lbl: "Адрес",
      c_addr_val: "Город Андижан",
      btn_call: "📞 Позвонить",
      footer_desc: "Современная академия программирования, робототехники и ИИ для молодежи 7–19 лет в Андижане.",
      footer_nav: "Разделы сайта",
      footer_rights: "Все права защищены.",
      reg_title: "Регистрация на курс",
      reg_sub: "Оставьте свои данные, и наш администратор скоро свяжется с вами.",
      f_name: "Имя *",
      f_surname: "Фамилия *",
      f_age: "Возраст (7–19) *",
      f_course: "Выберите курс *",
      f_phone: "Номер телефона *",
      f_parent_phone: "Телефон родителей *",
      f_submit: "Подтвердить и отправить",
      succ_title: "Данные успешно проверены!",
      succ_notice: "ℹ️ Примечание: Сайт работает в демо-режиме (frontend), поэтому заявка не отправлена на сервер. Для быстрой записи напишите администратору в Telegram:",
      btn_details: "Подробнее",
      btn_enroll: "Записаться"
    },
    en: {
      nav_city: "Andijan IT Academy",
      nav_home: "Home",
      nav_about: "About Us",
      nav_courses: "Courses",
      nav_mentors: "Mentors",
      nav_results: "Results",
      nav_gallery: "Gallery",
      nav_contact: "Contact",
      nav_register: "Register",
      dot_faq: "❓ FAQ",
      dot_consult: "💬 Free Consultation",
      dot_admin: "✈️ Administrator (Telegram)",
      hero_badge: "Andijan • For students aged 7–19",
      hero_title_1: "MASTER FUTURE CAREERS",
      hero_title_blue: "STARTING TODAY!",
      hero_title_2: "",
      hero_desc: "Discover the world of programming and robotics at the most innovative IT center in Andijan!",
      btn_view_courses: "Explore Courses",
      btn_free_consult: "Get Free Consultation",
      stat_grads: "Graduates",
      stat_years: "yrs",
      stat_exp: "Mentor Experience",
      stat_age_unit: "yrs",
      stat_age: "Student Age",
      about_tag: "ABOUT US",
      about_title: "META IT SCHOOL — LARGEST IT CENTER IN ANDIJAN",
      about_sub: "We prepare youth for the global IT market through modern technologies, experienced mentors, and hands-on practice.",
      ab_1_t: "Major IT Center in Andijan",
      ab_1_d: "Comfortable and modern campus located in the heart of the city.",
      ab_2_t: "Mentors with 8–10 Years Experience",
      ab_2_d: "Strong practicing software engineers with real-world experience.",
      ab_3_t: "3500+ Graduates & Global Reach",
      ab_3_d: "Our alumni include developers working at international IT companies.",
      ab_4_t: "Modern Computer Labs",
      ab_4_d: "High-speed computers and fast internet access for every student.",
      ab_5_t: "Hands-on Practice & Modern Methodology",
      ab_5_d: "80% practical coding, real projects, and gamified learning.",
      courses_tag: "PROGRAMS",
      courses_title: "OUR MODERN IT COURSES",
      courses_sub: "Curricula specially tailored for students aged 7–19",
      mentors_tag: "OUR TEAM",
      mentors_title: "EXPERIENCED MENTORS",
      mentors_sample_note: "* Sample mentor profiles of the academy are shown below",
      results_tag: "RESULTS",
      results_title: "3500+ GRADUATES & STUDENT PROJECTS",
      results_sub: "Success stories of alumni working in international IT companies (sample profiles)",
      projects_title: "IT Projects Built by Students",
      gallery_tag: "GALLERY",
      gallery_title: "LIFE AT META IT SCHOOL",
      gal_all: "All",
      gal_lessons: "Classes",
      gal_rooms: "Computer Labs",
      gal_robotics: "Robotics",
      gal_events: "Events & Alumni",
      faq_title: "FREQUENTLY ASKED QUESTIONS",
      contact_tag: "CONTACT",
      contact_title: "GET IN TOUCH WITH US",
      c_phone_lbl: "Phone Number",
      c_admin_lbl: "Administrator",
      c_addr_lbl: "Location",
      c_addr_val: "Andijan City",
      btn_call: "📞 Call Now",
      footer_desc: "Modern programming, robotics, and artificial intelligence academy for youth aged 7–19 in Andijan.",
      footer_nav: "Navigation",
      footer_rights: "All rights reserved.",
      reg_title: "Course Registration",
      reg_sub: "Leave your details and our administrator will contact you shortly.",
      f_name: "First Name *",
      f_surname: "Last Name *",
      f_age: "Age (7–19) *",
      f_course: "Select Course *",
      f_phone: "Phone Number *",
      f_parent_phone: "Parent's Phone Number *",
      f_submit: "Confirm & Submit",
      succ_title: "Information Successfully Validated!",
      succ_notice: "ℹ️ Note: The website is currently running in demo (frontend) mode, so the form was not sent to a live server. For instant registration, contact our Telegram admin:",
      btn_details: "Details",
      btn_enroll: "Enroll"
    }
  };

  // 3. DATA ARRAYS
  const COURSES = [
    {
      id: "Frontend Development",
      emoji: "🎨",
      age: "11–19 yosh",
      duration: "6 oy",
      audience: "Veb-saytlar dizayni va interfeyslar yaratishga qiziquvchilar uchun",
      desc: "HTML5, CSS3, JavaScript (ES6+), responsive dizayn va zamonaviy UI animatsiyalarni noldan o‘rganing.",
      syllabus: ["HTML5 & Semantik struktura", "CSS3 Flexbox, Grid va Glassmorphism", "Vanilla JavaScript & DOM", "Portfolio veb-sayt yaratish"]
    },
    {
      id: "Python Programming",
      emoji: "🐍",
      age: "10–19 yosh",
      duration: "6 oy",
      audience: "Dasturlash mantiqi, Telegram botlar va backend asoslarini o‘rganmoqchi bo‘lganlar uchun",
      desc: "Dunyodagi eng mashhur dasturlash tili — Python yordamida algoritmlar, o‘yinlar va Telegram botlar yarating.",
      syllabus: ["Python sintaksisi va ma’lumot turlari", "Funksiyalar va OOP asoslari", "Telegram Bot yaratish", "Ma’lumotlar bazasi bilan ishlash"]
    },
    {
      id: "Robototexnika",
      emoji: "🤖",
      age: "7–16 yosh",
      duration: "5 oy",
      audience: "Muhandislik, elektronika va aqlli qurilmalar yasashga qiziquvchi bolalar va o‘smirlar uchun",
      desc: "Arduino, sensorlar, motorlar va mikrokontrollerlar yordamida harakatlanuvchi aqlli robotlar yarating.",
      syllabus: ["Elektronika va sxemotexnika", "Arduino dasturlash", "Sensorlar va datchiklar", "Musobaqa robotlarini yig‘ish"]
    },
    {
      id: "Sun'iy intellekt (AI)",
      emoji: "🧠",
      age: "12–19 yosh",
      duration: "4 oy",
      audience: "Neyrotarmoqlar, ChatGPT, kompyuter ko‘rishi va kelajak texnologiyalarini o‘rganuvchilar uchun",
      desc: "AI vositalari, prompt muhandisligi, Python’da oddiy neyrotarmoqlar va aqlli yordamchilar yaratish.",
      syllabus: ["AI va Machine Learning asoslari", "Prompt Engineering & Generativ AI", "Computer Vision loyihalari", "AI integratsiyalashgan ilovalar"]
    },
    {
      id: "Kompyuter savodxonligi",
      emoji: "💻",
      age: "7–14 yosh",
      duration: "3 oy",
      audience: "IT olamiga ilk qadam qo‘yayotgan boshlang‘ich o‘quvchilar uchun",
      desc: "Kompyuter tuzilishi, tezkor klaviatura, Office dasturlari, internet xavfsizligi va mantiqiy o‘yinlar.",
      syllabus: ["Windows va fayllar tizimi", "Word, Excel, PowerPoint", "Internet madaniyati va kiberxavfsizlik", "Scratch vizuallashtirilgan dasturlash"]
    },
    {
      id: "Web Development",
      emoji: "🌐",
      age: "13–19 yosh",
      duration: "8 oy",
      audience: "To‘liq funksional veb-platformalar va startap loyihalar yaratmoqchi bo‘lganlar uchun",
      desc: "Frontend va Backend texnologiyalarini birlashtirgan holda to‘liq ishlaydigan veb-saytlar va API’lar qurish.",
      syllabus: ["Zamonaviy Frontend arxitekturasi", "Backend & REST API asoslari", "Ma’lumotlar bazasi dizayni", "Real veb-loyihani deploy qilish"]
    },
    {
      id: "Algoritmik fikrlash",
      emoji: "🧩",
      age: "7–15 yosh",
      duration: "4 oy",
      audience: "Mantiqiy fikrlash, matematika va olimpiada masalalarini yechishni xohlovchilar uchun",
      desc: "Murakkab muammolarni bosqichma-bosqich yechish, blok-sxemalar va dasturlash olimpiadalariga tayyorgarlik.",
      syllabus: ["Mantiqiy masalalar va boshqotirmalar", "Blok-sxemalar va algoritmlar", "Saralash va qidiruv usullari", "Sport dasturlashga kirish"]
    }
  ];

  const MENTORS = [
    {
      name: "Jasurbek Karimov (Namunaviy)",
      role: "Senior Frontend & Web Mentor",
      exp: "9 yillik tajriba",
      img: "images/mentor-1.jpg",
      emoji: "👨‍💻",
      bio: "HTML, CSS, JavaScript va zamonaviy veb-interfeyslar bo‘yicha 800+ o‘quvchiga ustozlik qilgan.",
      details: "Xalqaro veb-loyihalarda ishlagan. O‘quvchilarni noldan real portfolio loyihalar yaratishgacha olib chiqadi."
    },
    {
      name: "Madina Rasulova (Namunaviy)",
      role: "Python & AI Mentori",
      exp: "8 yillik tajriba",
      img: "images/mentor-2.jpg",
      emoji: "👩‍💻",
      bio: "Python dasturlash, Telegram botlar va Sun’iy intellekt yo‘nalishlari bo‘yicha tajribali mutaxassis.",
      details: "Yoshlarga murakkab algoritmlarni sodda va qiziqarli hayotiy misollar orqali o‘rgatadi."
    },
    {
      name: "Sardorbek Tursunov (Namunaviy)",
      role: "Robototexnika & Muhandislik Mentori",
      exp: "10 yillik tajriba",
      img: "images/mentor-3.jpg",
      emoji: "🤖",
      bio: "Arduino, elektronika va respublika robototexnika musobaqalari g‘oliblarini tayyorlagan mentor.",
      details: "7–16 yoshli o‘quvchilar bilan amaliy muhandislik va aqlli qurilmalar ustida ishlaydi."
    },
    {
      name: "Azizbek Rahmonov (Namunaviy)",
      role: "Algoritmlar & Backend Mentori",
      exp: "8 yillik tajriba",
      img: "images/mentor-4.jpg",
      emoji: "⚡",
      bio: "Algoritmik fikrlash va yuqori yuklamali server tizimlari bo‘yicha amaliyotchi dasturchi.",
      details: "O‘quvchilarni xalqaro IT olimpiadalar va texnik suhbatlarga tayyorlaydi."
    }
  ];

  const RESULTS = [
    {
      name: "Muhammadali N. (18 yosh • Namunaviy)",
      company: "Xalqaro IT Kompaniya (Remote Frontend)",
      achievement: "META IT SCHOOL’da Frontend va JavaScript kurslarini tamomlab, xorijiy IT kompaniyaga masofaviy ishga qabul qilindi."
    },
    {
      name: "Shohruhbek A. (17 yosh • Namunaviy)",
      company: "Yevropa Startapi (Python Developer)",
      achievement: "Python va AI yo‘nalishida o‘qib, xalqaro startap jamoasida junior dasturchi sifatida faoliyat boshladi."
    },
    {
      name: "Zilola M. (15 yosh • Namunaviy)",
      company: "Respublika Robototexnika Tanlovi G‘olibi",
      achievement: "Robototexnika kursida yaratgan aqlli issiqxona loyihasi bilan faxrli 1-o‘rinni qo‘lga kiritdi."
    },
    {
      name: "Bekzod K. (19 yosh • Namunaviy)",
      company: "Xalqaro IT Kompaniya (Full-Stack Intern)",
      achievement: "Web Development kursini bitirib, 4 ta tijoriy loyihani muvaffaqiyatli topshirdi."
    }
  ];

  const PROJECTS = [
    {
      title: "Smart Eco-Bot (Arduino & Python)",
      author: "14 yoshli o‘quvchilar jamoasi",
      desc: "Chiqindilarni avtomatik saralovchi va Telegram orqali hisobot yuboruvchi aqlli robot."
    },
    {
      title: "Andijon Guide Web App",
      author: "Frontend guruhi bitiruvchisi (16 yosh)",
      desc: "Sayyohlar uchun Andijonning diqqatga sazovor joylari xaritasi va audio-gid veb-sayti."
    },
    {
      title: "AI Math Tutor Bot",
      author: "Python & AI kursi o‘quvchisi (15 yosh)",
      desc: "Maktab o‘quvchilariga matematika misollarini qadamma-qadam tushuntiruvchi sun’iy intellekt boti."
    },
    {
      title: "EduQuiz Interactive Platform",
      author: "Web Development guruhi (17 yosh)",
      desc: "Sinfdoshlar o‘rtasida real vaqtda IT viktorinalar o‘tkazuvchi veb-platforma."
    }
  ];

  const GALLERY_ITEMS = [
    { cat: "lessons", title: "Frontend dars jarayoni", img: "images/meta-student.jpg", emoji: "👩‍💻" },
    { cat: "rooms", title: "Zamonaviy kompyuter laboratoriyasi", img: "images/meta-classroom.jpg", emoji: "🖥️" },
    { cat: "robotics", title: "Robototexnika amaliy mashg‘uloti", img: "images/gallery-robotics.jpg", emoji: "🤖" },
    { cat: "events", title: "Bitiruvchilarga sertifikat topshirish", img: "images/gallery-grads.jpg", emoji: "🎓" },
    { cat: "lessons", title: "Python va AI loyihalar taqdimoti", img: "images/gallery-python.jpg", emoji: "🐍" },
    { cat: "events", title: "META IT SCHOOL Hackathon", img: "images/gallery-event.jpg", emoji: "🏆" }
  ];

  const FAQS = [
    {
      q: "Necha yoshdan o‘qish mumkin?",
      a: "META IT SCHOOL’da 7 yoshdan 19 yoshgacha bo‘lgan bolalar va o‘smirlar yosh toifasiga qarab alohida guruhlarda tahsil olishadi."
    },
    {
      q: "Qanday kurslar mavjud?",
      a: "Frontend Development, Python Programming, Robototexnika, Sun’iy intellekt (AI), Kompyuter savodxonligi, Web Development va Algoritmik fikrlash kurslari mavjud."
    },
    {
      q: "Kurslar qancha davom etadi?",
      a: "Tanlangan yo‘nalishga qarab kurslar davomiyligi 3 oydan 8 oygacha tashkil etadi."
    },
    {
      q: "Mentorlar kimlar?",
      a: "Darslar 8–10 yillik amaliy tajribaga ega kuchli dasturchi va muhandis mentorlar tomonidan olib boriladi."
    },
    {
      q: "Darslar qanday o‘tiladi?",
      a: "Har bir o‘quvchi zamonaviy kompyuter bilan ta’minlanadi. Darslarning 80% qismi amaliy mashg‘ulotlar va real loyihalar yaratishdan iborat."
    },
    {
      q: "Ro‘yxatdan qanday o‘tiladi?",
      a: "Saytdagi 'Ro‘yxatdan o‘tish' tugmasini bosib formani to‘ldirishingiz yoki +998 94 154-44-88 raqamiga qo‘ng‘iroq qilishingiz mumkin."
    }
  ];

  // 4. RENDER DYNAMIC SECTIONS
  let currentLang = localStorage.getItem('meta_lang') || 'uz';

  function renderCourses() {
    const grid = document.getElementById('coursesGrid');
    const t = TRANSLATIONS[currentLang];
    grid.innerHTML = COURSES.map((c, idx) => `
      <article class="course-card">
        <div class="course-banner">
          <span class="course-emoji">${c.emoji}</span>
          <span class="course-age-pill">${c.age}</span>
        </div>
        <div class="course-body">
          <h3>${c.id}</h3>
          <p>${c.desc}</p>
          <div class="course-meta">
            <span class="meta-chip">⏱ ${c.duration}</span>
            <span class="meta-chip">🎯 ${c.age}</span>
          </div>
          <div class="course-actions">
            <button class="btn btn-outline btn-sm course-detail-btn" data-idx="${idx}">${t.btn_details}</button>
            <button class="btn btn-primary btn-sm course-enroll-btn" data-course="${c.id}">${t.btn_enroll}</button>
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.course-detail-btn').forEach(btn => {
      btn.addEventListener('click', () => openCourseDetail(COURSES[btn.dataset.idx]));
    });
    grid.querySelectorAll('.course-enroll-btn').forEach(btn => {
      btn.addEventListener('click', () => openRegisterModal(false, btn.dataset.course));
    });
  }

  function renderMentors() {
    const track = document.getElementById('mentorsTrack');
    const t = TRANSLATIONS[currentLang];
    track.innerHTML = MENTORS.map((m, idx) => `
      <div class="mentor-card">
        <div class="mentor-avatar-box">
          <img src="${m.img}" alt="${m.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
          <span style="display:none;">${m.emoji}</span>
        </div>
        <div>
          <h3>${m.name}</h3>
          <div class="mentor-role">${m.role}</div>
        </div>
        <span class="mentor-exp">💼 ${m.exp}</span>
        <p class="mentor-bio">${m.bio}</p>
        <button class="btn btn-outline btn-sm mentor-detail-btn" data-idx="${idx}">${t.btn_details}</button>
      </div>
    `).join('');

    track.querySelectorAll('.mentor-detail-btn').forEach(btn => {
      btn.addEventListener('click', () => openMentorDetail(MENTORS[btn.dataset.idx]));
    });
  }

  function renderResultsAndProjects() {
    document.getElementById('resultsTrack').innerHTML = RESULTS.map(r => `
      <div class="result-card">
        <span class="company-badge">${r.company}</span>
        <h3>${r.name}</h3>
        <p class="mentor-bio">${r.achievement}</p>
      </div>
    `).join('');

    document.getElementById('projectsTrack').innerHTML = PROJECTS.map(p => `
      <div class="project-card">
        <span class="meta-chip">🚀 ${p.author}</span>
        <h3>${p.title}</h3>
        <p class="mentor-bio">${p.desc}</p>
      </div>
    `).join('');
  }

  function renderGallery(filter = 'all') {
    const track = document.getElementById('galleryTrack');
    const items = filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(i => i.cat === filter);
    track.innerHTML = items.map((item, idx) => `
      <div class="gallery-card" data-title="${item.title}" data-img="${item.img}" data-emoji="${item.emoji}">
        <img src="${item.img}" alt="${item.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
        <div class="gallery-fallback-tile" style="display:none;">
          <span>${item.emoji}</span>
          <strong>${item.title}</strong>
        </div>
        <div class="gallery-overlay">${item.title}</div>
      </div>
    `).join('');

    track.querySelectorAll('.gallery-card').forEach(card => {
      card.addEventListener('click', () => {
        const body = document.getElementById('galleryModalBody');
        body.innerHTML = `
          <div style="text-align:center;">
            <img src="${card.dataset.img}" alt="${card.dataset.title}" style="max-width:100%; border-radius:16px; margin-bottom:14px;" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
            <div style="display:none; flex-direction:column; align-items:center; justify-content:center; height:220px; background:linear-gradient(135deg,#0866FF,#0055E8); color:#fff; border-radius:16px; margin-bottom:14px; font-size:3rem;">
              ${card.dataset.emoji}
            </div>
            <h3>${card.dataset.title}</h3>
            <p style="color:var(--text-muted); font-size:0.9rem; margin-top:6px;">META IT SCHOOL — Andijon</p>
          </div>
        `;
        document.getElementById('galleryModal').classList.remove('hidden');
      });
    });
  }

  function renderFAQ() {
    const list = document.getElementById('faqList');
    list.innerHTML = FAQS.map((f, i) => `
      <div class="faq-item ${i === 0 ? 'open' : ''}">
        <button class="faq-question">
          <span>${f.q}</span>
          <span class="faq-plus">+</span>
        </button>
        <div class="faq-answer">${f.a}</div>
      </div>
    `).join('');

    list.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.parentElement.classList.toggle('open');
      });
    });
  }

  // 5. LANGUAGE SWITCHING
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('meta_lang', lang);
    document.getElementById('currentLangLabel').textContent = lang.toUpperCase();

    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });

    const dict = TRANSLATIONS[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    renderCourses();
    renderMentors();
  }

  const langBtn = document.getElementById('langBtn');
  const langMenu = document.getElementById('langMenu');
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langMenu.classList.toggle('hidden');
    dotsMenu.classList.add('hidden');
  });

  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.addEventListener('click', () => {
      applyLanguage(opt.dataset.lang);
      langMenu.classList.add('hidden');
    });
  });

  // 6. THREE DOTS MENU & MOBILE HAMBURGER
  const dotsBtn = document.getElementById('dotsBtn');
  const dotsMenu = document.getElementById('dotsMenu');
  dotsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dotsMenu.classList.toggle('hidden');
    langMenu.classList.add('hidden');
  });

  document.addEventListener('click', () => {
    langMenu.classList.add('hidden');
    dotsMenu.classList.add('hidden');
  });

  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  hamburgerBtn.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });

  // 7. THEME TOGGLE (LIGHT / DARK)
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  function setTheme(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    themeIcon.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('meta_dark', isDark ? '1' : '0');
  }

  setTheme(localStorage.getItem('meta_dark') === '1');
  themeToggle.addEventListener('click', () => {
    setTheme(!document.body.classList.contains('dark-mode'));
  });

  // 8. MODALS (REGISTER, CONSULTATION, DETAILS)
  const registerModal = document.getElementById('registerModal');
  const registerForm = document.getElementById('registerForm');
  const formSuccessBox = document.getElementById('formSuccessBox');
  const formError = document.getElementById('formError');

  function openRegisterModal(isConsult = false, preselectCourse = '') {
    registerForm.classList.remove('hidden');
    formSuccessBox.classList.add('hidden');
    formError.classList.add('hidden');
    registerForm.reset();

    const titleEl = document.getElementById('modalTitle');
    const courseSelect = document.getElementById('inpCourse');

    if (isConsult) {
      titleEl.textContent = currentLang === 'ru' ? 'Бесплатная консультация' : currentLang === 'en' ? 'Free Consultation' : 'Bepul maslahat olish';
      courseSelect.value = 'Bepul maslahat';
    } else {
      titleEl.textContent = TRANSLATIONS[currentLang].reg_title;
      if (preselectCourse) courseSelect.value = preselectCourse;
    }
    registerModal.classList.remove('hidden');
  }

  document.querySelectorAll('.open-register-btn').forEach(b => b.addEventListener('click', () => openRegisterModal(false)));
  document.querySelectorAll('.open-consult-btn').forEach(b => b.addEventListener('click', () => openRegisterModal(true)));

  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.close).classList.add('hidden');
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.add('hidden');
    });
  });

  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inpName').value.trim();
    const surname = document.getElementById('inpSurname').value.trim();
    const age = parseInt(document.getElementById('inpAge').value, 10);
    const phone = document.getElementById('inpPhone').value.trim();
    const parentPhone = document.getElementById('inpParentPhone').value.trim();
    const course = document.getElementById('inpCourse').value;

    if (!name || !surname || isNaN(age) || age < 6 || age > 60 || phone.length < 7 || parentPhone.length < 7) {
      formError.textContent = "Iltimos, barcha maydonlarni to‘g‘ri va to‘liq to‘ldiring!";
      formError.classList.remove('hidden');
      return;
    }

    formError.classList.add('hidden');
    registerForm.classList.add('hidden');
    document.getElementById('succDetails').textContent = `${name} ${surname} (${age} yosh) — ${course} | Tel: ${phone}`;
    formSuccessBox.classList.remove('hidden');
  });

  function openCourseDetail(course) {
    const body = document.getElementById('detailModalBody');
    body.innerHTML = `
      <span class="section-tag">${course.age} • ${course.duration}</span>
      <h3 style="font-size:1.5rem; margin-bottom:10px;">${course.emoji} ${course.id}</h3>
      <p style="color:var(--text-muted); margin-bottom:14px;">${course.desc}</p>
      <p style="font-weight:700; margin-bottom:8px;">Kimlar uchun:</p>
      <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:14px;">${course.audience}</p>
      <p style="font-weight:700; margin-bottom:8px;">O‘quv dasturi:</p>
      <ul style="padding-left:18px; color:var(--text-muted); font-size:0.9rem; margin-bottom:20px; display:flex; flex-direction:column; gap:6px;">
        ${course.syllabus.map(s => `<li>${s}</li>`).join('')}
      </ul>
      <button class="btn btn-primary btn-full" id="modalEnrollNow">Kursga yozilish</button>
    `;
    document.getElementById('detailModal').classList.remove('hidden');
    document.getElementById('modalEnrollNow').addEventListener('click', () => {
      document.getElementById('detailModal').classList.add('hidden');
      openRegisterModal(false, course.id);
    });
  }

  function openMentorDetail(mentor) {
    const body = document.getElementById('detailModalBody');
    body.innerHTML = `
      <span class="section-tag">${mentor.exp}</span>
      <h3 style="font-size:1.4rem; margin-bottom:6px;">${mentor.name}</h3>
      <p style="color:var(--primary); font-weight:700; margin-bottom:12px;">${mentor.role}</p>
      <p style="color:var(--text-muted); margin-bottom:12px;">${mentor.bio}</p>
      <p style="color:var(--text-muted); font-size:0.92rem;">${mentor.details}</p>
    `;
    document.getElementById('detailModal').classList.remove('hidden');
  }

  // 9. GALLERY FILTERING
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      renderGallery(chip.dataset.filter);
    });
  });

  // 10. CAROUSEL ARROWS & AUTO-SCROLL
  document.querySelectorAll('.carousel-arrow').forEach(btn => {
    btn.addEventListener('click', () => {
      const track = document.getElementById(btn.dataset.carousel);
      if (!track) return;
      const viewport = track.parentElement;
      const dir = parseInt(btn.dataset.dir, 10);
      viewport.scrollBy({ left: dir * 320, behavior: 'smooth' });
    });
  });

  setInterval(() => {
    document.querySelectorAll('.carousel-viewport[data-auto="true"]').forEach(vp => {
      if (vp.matches(':hover')) return;
      if (vp.scrollLeft + vp.clientWidth >= vp.scrollWidth - 10) {
        vp.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        vp.scrollBy({ left: 310, behavior: 'smooth' });
      }
    });
  }, 4500);

  // 11. COUNT-UP STATS & SCROLL REVEAL & BACK TO TOP
  const counters = document.querySelectorAll('.counter');
  let counted = false;

  function runCounters() {
    if (counted) return;
    counted = true;
    counters.forEach(counter => {
      const target = +counter.dataset.target;
      const step = Math.max(1, Math.ceil(target / 60));
      let current = 0;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = current;
        }
      }, 24);
    });
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        if (entry.target.closest('.stats-grid')) runCounters();
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // INITIALIZE ALL
  renderResultsAndProjects();
  renderGallery('all');
  renderFAQ();
  applyLanguage(currentLang);
});