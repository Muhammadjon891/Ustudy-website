const kurslarRoyxati = [
  {
    id: 'ingliz-umumiy',
    nomi: 'General & Academic English',
    yonalish: 'English Language',
    tavsif: 'Erkin muloqot, grammatika aniqligi va akademik lug‘at boyligini bosqichma-bosqich rivojlantirish kursi.',
    narx: 750000,
    davomiylik: '5 oy · Haftada 3 marta',
    daraja: 'A2 – B2',
    jadval: 'Du, Cho, Ju · 09:00 / 16:00',
    rasm: 'https://i0.wp.com/gbca.edu.au/wp-content/uploads/2020/12/MBANN-960x500px-General-English-01.jpg',
    mavzular: [
      'Nutq ravonligi va tabiiy talaffuz mashqlari',
      'Akademik yozuv hamda matn tahlili asoslari',
      'Haftalik speaking klub va muhokama sessiyalari'
    ]
  },
  {
    id: 'matematika-asos',
    nomi: 'Foundations of Mathematics',
    yonalish: 'Mathematics',
    tavsif: 'Algebra, funksiyalar, geometriya va mantiqiy yechim usullarini chuqur o‘rgatuvchi tizimli kurs.',
    narx: 700000,
    davomiylik: '6 oy · Haftada 3 marta',
    daraja: 'Boshlang‘ich – Yuqori',
    jadval: 'Se, Pa, Sha · 10:30 / 15:00',
    rasm: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk7hCslF-Fpci_CqwNdKzaRdCA3Zk8lQd84AD_MAVIJ8U3gFgfoXzXnFw9&s=10',
    mavzular: [
      'Algebraik tenglamalar, tengsizliklar va grafiklar',
      'Yevklid geometriyasi va fazoviy tasavvur',
      'Noaniq va murakkab masalalarni tahlil qilish'
    ]
  },
  {
    id: 'dasturlash-veb',
    nomi: 'Modern Web & Python Engineering',
    yonalish: 'Programming',
    tavsif: 'Zamonaviy veb-ishlab chiqish, algoritmlar va Python asosida amaliy loyihalar yaratish kursi.',
    narx: 1100000,
    davomiylik: '7 oy · Haftada 3 marta',
    daraja: 'Boshlang‘ich – O‘rta',
    jadval: 'Du, Cho, Ju · 18:00',
    rasm: 'https://cdn.shopaccino.com/igmguru/articles/python-web-development-3879393494806603l-95773373252803_l.webp?v=549',
    mavzular: [
      'Semantik HTML, zamonaviy CSS va interaktiv JavaScript',
      'Python dasturlash, ma’lumotlar tuzilmasi va APIlar',
      'Portfolio uchun 4 ta yakuniy amaliy loyiha'
    ]
  },
  {
    id: 'ielts-tayyorlov',
    nomi: 'IELTS Mastery (7.0+ Target)',
    yonalish: 'IELTS Preparation',
    tavsif: 'Listening, Reading, Writing va Speaking bo‘limlari bo‘yicha imtihon strategiyalari va mock testlar.',
    narx: 890000,
    davomiylik: '4 oy · Haftada 3 marta',
    daraja: 'B1+ – B2',
    jadval: 'Se, Pa, Sha · 09:00 / 17:00',
    rasm: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80',
    mavzular: [
      'Task 1 va Task 2 insholarini band mezonlari asosida tahlil',
      'Tezkor o‘qish va murakkab audio tuzilmalarni ilg‘ash',
      'Har shanba to‘liq mock imtihon va shaxsiy fikr-mulohaza'
    ]
  },
  {
    id: 'sat-tayyorlov',
    nomi: 'Digital SAT Complete Prep',
    yonalish: 'SAT Preparation',
    tavsif: 'Xalqaro universitetlarga kirish uchun Digital SAT Math va Reading/Writing bo‘limlariga intensiv tayyorlov.',
    narx: 950000,
    davomiylik: '4.5 oy · Haftada 3 marta',
    daraja: 'Intermediate+',
    jadval: 'Du, Cho, Ju · 15:30',
    rasm: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    mavzular: [
      'Digital SAT formatiga mos vaqt boshqaruvi texnikalari',
      'Chiziqli algebra, ilg‘or matematika va ma’lumot tahlili',
      'Mantiqiy dalillar, sintaksis va matn mazmunini aniqlash'
    ]
  },
  {
    id: 'dasturlash-tahlil',
    nomi: 'Data Analytics & Logic Lab',
    yonalish: 'Programming',
    tavsif: 'Ma’lumotlarni tozalash, tahlil qilish va vizualizatsiya ko‘nikmalarini rivojlantiruvchi amaliy dastur.',
    narx: 980000,
    davomiylik: '5 oy · Haftada 3 marta',
    daraja: 'Boshlang‘ich – O‘rta',
    jadval: 'Se, Pa, Sha · 18:30',
    rasm: 'https://cdn.sepscience.com/assets/image/3388/data-integrity-ai-analytical-labs-audit-trails-cds-requirements-s.webp',
    mavzular: [
      'Jadval va tahliliy vositalar bilan ishlash asoslari',
      'Statistik ko‘rsatkichlar va trendlarni aniqlash',
      'Real biznes ma’lumotlari asosida hisobot tayyorlash'
    ]
  }
];

const oquvchiSharhlari = [
  {
    matn: 'Ilmhubdagi IELTS kursi menga nafaqat imtihon texnikalarini, balki ingliz tilida erkin fikrlashni ham o‘rgatdi. Mock testlar natijasida real imtihonda 8.0 ball oldim.',
    ism: 'Dilnoza Abdullayeva',
    holat: 'IELTS Preparation · Overall 8.0',
    rasm: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
  },
  {
    matn: 'Dasturlash kursida nazariyadan ko‘ra amaliyotga katta e’tibor beriladi. Ustozlar har bir kodni tushuntirib beradi va xatolarni mustaqil topishga o‘rgatadi.',
    ism: 'Temurjon Qodirov',
    holat: 'Programming · Junior Frontend Developer',
    rasm: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
  },
  {
    matn: 'SAT tayyorlov kursida murakkab masalalarni tez yechish usullarini o‘rgandim. Ustozlarning individual e’tibori natijasida umumiy ballimni 1460 ga olib chiqdim.',
    ism: 'Shahlo Ergasheva',
    holat: 'SAT Preparation · 1460 / 1600',
    rasm: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80'
  }
];

const tarjimalar = {
  uz: {
    menyuBosh: 'Home',
    menyuKurslar: 'Courses',
    menyuOqituvchilar: 'Teachers',
    menyuHaqimizda: 'About Us',
    menyuBoglanish: 'Contact',
    kirishTugma: 'Login',
    royxatTugma: 'Register',
    qahramonNishon: 'Xalqaro standartdagi zamonaviy ta’lim maskani',
    qahramonSarlavha: 'Kelajagingizni <span class="urguli-soz">bilim</span> bilan yarating.',
    qahramonMatn: 'Ilmhub akademik intizom, kuchli ustozlar mentorligi va amaliy metodikani birlashtirgan zamonaviy o‘quv markazidir. Tillar, aniq fanlar, dasturlash hamda xalqaro imtihonlarga puxta tayyorgarlik ko‘ring.',
    kurslarniKorish: 'Kurslarni ko‘rish',
    bizHaqimizdaTugma: 'Biz haqimizda',
    qahramonStat1: 'O‘rtacha IELTS natijasi',
    qahramonStat2: 'Bitiruvchilar muvaffaqiyati',
    qahramonStat3: 'Guruhdagi o‘rtacha nisbat',
    eslatmaSarlavha: 'Haftalik amaliy seminarlar',
    eslatmaMatn: 'Mock imtihonlar va individual tahlillar',
    haqimizdaYorliq: 'Biz haqimizda',
    haqimizdaSarlavha: 'Ilm va amaliyot uyg‘unlashgan maskan',
    haqimizdaTavsif: 'Ilmhub ta’lim markazi yoshlar va mutaxassislarga zamonaviy bilim, tanqidiy fikrlash hamda xalqaro sertifikatlar olish yo‘lida tizimli ko‘mak beradi.',
    haqimizdaBarSarlavha: 'Samarqand markazida xalqaro akademik muhit',
    haqimizdaBarMatn: 'Har bir o‘quvchining salohiyatini aniq maqsadga yo‘naltiramiz',
    missiyaSarlavha: 'Missiyamiz',
    missiyaMatn: 'Har bir o‘quvchiga kuchli ustozlar, dolzarb o‘quv dasturlari va doimiy mentorlik yordamida yuqori akademik natijalarga erishish imkonini berish.',
    vizionSarlavha: 'Vizionimiz',
    vizionMatn: 'Markaziy Osiyoda yetakchi akademik va texnologik ta’lim markaziga aylanib, global bozorda raqobatbardosh yetakchilarni tayyorlash.',
    kurslarYorliq: 'O‘quv dasturlari',
    kurslarSarlavha: 'Kurslarimiz bilan tanishing',
    kurslarTavsif: 'Yo‘nalish bo‘yicha saralang, kalit so‘z orqali qidiring va o‘zingizga mos dasturni savatga qo‘shing.',
    oqituvchilarYorliq: 'Ustozlar jamoasi',
    oqituvchilarSarlavha: 'Tajribali ustozlarimiz',
    oqituvchilarTavsif: 'Xalqaro sertifikatlar va ko‘p yillik amaliy tajribaga ega mentorlar har bir darsni natijaga yo‘naltiradi.',
    ustunlikYorliq: 'Afzalliklarimiz',
    ustunlikSarlavha: 'Nima uchun aynan Ilmhub?',
    ustunlikTavsif: 'O‘quv jarayonining har bir bosqichi sizning vaqtingiz va maqsadingizni qadrlagan holda tuzilgan.',
    afzallik1Nomi: 'Tajribali ustozlar',
    afzallik1Matn: 'Yuqori natijalarga erishgan va o‘qitish metodikasini mukammal egallagan mutaxassislar jamoasi.',
    afzallik2Nomi: 'Zamonaviy o‘quv metodlari',
    afzallik2Matn: 'Interaktiv mashg‘ulotlar, raqamli resurslar va haftalik natija monitoringi bilan boyitilgan dasturlar.',
    afzallik3Nomi: 'Amaliy darslar',
    afzallik3Matn: 'Nazariya real loyihalar, speaking sessiyalar va imtihon simulyatsiyalari bilan mustahkamlanadi.',
    afzallik4Nomi: 'Individual yondashuv',
    afzallik4Matn: 'Har bir o‘quvchining kuchli va bo‘sh jihatlari aniqlanib, shaxsiy o‘sish rejasi tuziladi.',
    afzallik5Nomi: 'Sertifikatlar',
    afzallik5Matn: 'Kursni muvaffaqiyatli tamomlagan bitiruvchilarga Ilmhub rasmiy sertifikati va tavsiyanomalar taqdim etiladi.',
    afzallik6Nomi: 'Doimiy mentorlik',
    afzallik6Matn: 'Darsdan tashqari vaqtlarda ham savollarga javob beruvchi kuratorlar va qo‘shimcha amaliy guruhlar.',
    statOquvchilar: 'O‘quvchilar soni',
    statUstozlar: 'Tajribali ustozlar',
    statKurslar: 'Mavjud kurslar',
    statBitiruvchilar: 'Muvaffaqiyatli bitiruvchilar',
    sharhYorliq: 'O‘quvchilar fikri',
    sharhSarlavha: 'Bitiruvchilarimiz taassurotlari',
    sharhTavsif: 'Ilmhub dasturlari yordamida o‘z maqsadlariga erishgan talabalarimizning samimiy fikrlari.',
    aloqaYorliq: 'Bog‘lanish',
    aloqaSarlavha: 'Biz bilan bog‘laning',
    aloqaTavsif: 'Kurslar, jadval yoki bepul konsultatsiya bo‘yicha savollaringiz bormi? Xabar qoldiring.',
    ismYorliq: 'Ismingiz',
    telefonYorliq: 'Telefon raqamingiz',
    xabarYorliq: 'Xabaringiz',
    xabarYuborishTugma: 'Xabar yuborish',
    kampusSarlavha: 'Ilmhub Akademik Kampusi',
    kampusIzoh: 'Samarqand shahrining markazida joylashgan qulay o‘quv binomizga tashrif buyuring.',
    manzilNomi: 'Manzil',
    telefonNomi: 'Telefon',
    vaqtNomi: 'Ish vaqti',
    pastkiTavsif: 'Ilmhub — bilim, intizom va zamonaviy ko‘nikmalar markazi. Kelajagingizni mustahkam poydevor bilan quring.',
    pastkiMenyuSarlavha: 'Tezkor havolalar',
    pastkiKurslarSarlavha: 'Mashhur kurslar',
    pastkiAloqaSarlavha: 'Aloqa ma’lumotlari',
    huquqlarMatni: 'Barcha huquqlar himoyalangan.',
    pastkiShior: 'Bilim bilan kelajak sari',
    savatSarlavha: 'Savat',
    savatJamiYorliq: 'Jami summa',
    savatYakunlash: 'Ro‘yxatdan o‘tishni yakunlash'
  },
  en: {
    menyuBosh: 'Home',
    menyuKurslar: 'Courses',
    menyuOqituvchilar: 'Teachers',
    menyuHaqimizda: 'About Us',
    menyuBoglanish: 'Contact',
    kirishTugma: 'Login',
    royxatTugma: 'Register',
    qahramonNishon: 'Modern Academic Institution with Global Standards',
    qahramonSarlavha: 'Build your future with <span class="urguli-soz">knowledge</span>.',
    qahramonMatn: 'Ilmhub unites academic discipline, dedicated faculty mentorship, and practical pedagogy. Prepare thoroughly for languages, quantitative sciences, programming, and international exams.',
    kurslarniKorish: 'Kurslarni ko‘rish',
    bizHaqimizdaTugma: 'Biz haqimizda',
    qahramonStat1: 'Average IELTS Score',
    qahramonStat2: 'Graduate Success Rate',
    qahramonStat3: 'Average Group Ratio',
    eslatmaSarlavha: 'Weekly Practice Workshops',
    eslatmaMatn: 'Mock exams and individualized feedback',
    haqimizdaYorliq: 'About Us',
    haqimizdaSarlavha: 'Where Scholarship Meets Practice',
    haqimizdaTavsif: 'Ilmhub empowers learners with structured knowledge, critical thinking, and international credentials through a focused academic community.',
    haqimizdaBarSarlavha: 'International Academic Hub in Samarkand',
    haqimizdaBarMatn: 'Guiding every learner’s potential toward clear milestones',
    missiyaSarlavha: 'Our Mission',
    missiyaMatn: 'Enable every student to achieve strong academic outcomes through accomplished instructors, current curricula, and continuous mentorship.',
    vizionSarlavha: 'Our Vision',
    vizionMatn: 'Grow into a leading regional center of academic and technical education preparing globally competitive leaders.',
    kurslarYorliq: 'Curriculum',
    kurslarSarlavha: 'Explore Our Courses',
    kurslarTavsif: 'Filter by track, search by topic, and add programs directly to your enrollment cart.',
    oqituvchilarYorliq: 'Faculty',
    oqituvchilarSarlavha: 'Meet Our Teachers',
    oqituvchilarTavsif: 'Experienced mentors with recognized credentials lead every session toward measurable progress.',
    ustunlikYorliq: 'Advantages',
    ustunlikSarlavha: 'Why Choose Ilmhub?',
    ustunlikTavsif: 'Every stage of the learning journey is structured around clarity, accountability, and real outcomes.',
    afzallik1Nomi: 'Experienced Teachers',
    afzallik1Matn: 'Instructors with proven track records and refined classroom methodology.',
    afzallik2Nomi: 'Modern Learning Methods',
    afzallik2Matn: 'Interactive sessions, digital study materials, and weekly progress tracking.',
    afzallik3Nomi: 'Practical Lessons',
    afzallik3Matn: 'Theory reinforced through real projects, speaking labs, and exam simulations.',
    afzallik4Nomi: 'Individual Approach',
    afzallik4Matn: 'Personalized growth plans tailored to each student’s strengths and gaps.',
    afzallik5Nomi: 'Certificates',
    afzallik5Matn: 'Official Ilmhub certificates and letters of recommendation upon completion.',
    afzallik6Nomi: 'Continuous Mentorship',
    afzallik6Matn: 'Dedicated coordinators and extra practice hours outside regular classes.',
    statOquvchilar: 'Active Students',
    statUstozlar: 'Experienced Teachers',
    statKurslar: 'Available Courses',
    statBitiruvchilar: 'Successful Graduates',
    sharhYorliq: 'Testimonials',
    sharhSarlavha: 'Student Success Stories',
    sharhTavsif: 'Reflections from learners who achieved their academic and career goals at Ilmhub.',
    aloqaYorliq: 'Contact',
    aloqaSarlavha: 'Get in Touch',
    aloqaTavsif: 'Have questions about courses, schedules, or admissions? Send us a message.',
    ismYorliq: 'Your Name',
    telefonYorliq: 'Phone Number',
    xabarYorliq: 'Your Message',
    xabarYuborishTugma: 'Send Message',
    kampusSarlavha: 'Ilmhub Academic Campus',
    kampusIzoh: 'Visit our study campus located in central Samarkand.',
    manzilNomi: 'Location',
    telefonNomi: 'Phone',
    vaqtNomi: 'Working Hours',
    pastkiTavsif: 'Ilmhub — a center of scholarship, discipline, and modern skills for your future.',
    pastkiMenyuSarlavha: 'Quick Links',
    pastkiKurslarSarlavha: 'Featured Courses',
    pastkiAloqaSarlavha: 'Contact Details',
    huquqlarMatni: 'All rights reserved.',
    pastkiShior: 'Advancing futures through knowledge',
    savatSarlavha: 'Enrollment Cart',
    savatJamiYorliq: 'Total Amount',
    savatYakunlash: 'Complete Enrollment'
  },
  ru: {
    menyuBosh: 'Главная',
    menyuKurslar: 'Курсы',
    menyuOqituvchilar: 'Преподаватели',
    menyuHaqimizda: 'О нас',
    menyuBoglanish: 'Контакты',
    kirishTugma: 'Войти',
    royxatTugma: 'Регистрация',
    qahramonNishon: 'Современный образовательный центр международных стандартов',
    qahramonSarlavha: 'Создавайте будущее с помощью <span class="urguli-soz">знаний</span>.',
    qahramonMatn: 'Ilmhub объединяет академическую дисциплину, наставничество сильных преподавателей и практическую методику для изучения языков, математики, программирования и экзаменов.',
    kurslarniKorish: 'Kurslarni ko‘rish',
    bizHaqimizdaTugma: 'Biz haqimizda',
    qahramonStat1: 'Средний балл IELTS',
    qahramonStat2: 'Успешность выпускников',
    qahramonStat3: 'Средний состав групп',
    eslatmaSarlavha: 'Еженедельные практикумы',
    eslatmaMatn: 'Пробные экзамены и разбор ошибок',
    haqimizdaYorliq: 'О центре',
    haqimizdaSarlavha: 'Гармония науки и практики',
    haqimizdaTavsif: 'Образовательный центр Ilmhub помогает студентам и специалистам осваивать актуальные знания, критическое мышление и международные сертификаты.',
    haqimizdaBarSarlavha: 'Академическая среда в Самарканде',
    haqimizdaBarMatn: 'Направляем потенциал каждого ученика к измеримой цели',
    missiyaSarlavha: 'Наша миссия',
    missiyaMatn: 'Дать каждому студенту возможность достигать высоких результатов благодаря сильным преподавателям, актуальным программам и наставничеству.',
    vizionSarlavha: 'Наше видение',
    vizionMatn: 'Стать ведущим образовательным центром региона, готовящим конкурентоспособных специалистов.',
    kurslarYorliq: 'Программы',
    kurslarSarlavha: 'Наши курсы',
    kurslarTavsif: 'Выберите направление, воспользуйтесь поиском и добавьте курс в корзину.',
    oqituvchilarYorliq: 'Команда',
    oqituvchilarSarlavha: 'Наши преподаватели',
    oqituvchilarTavsif: 'Опытные педагоги и практики помогают раскрыть потенциал каждого студента.',
    ustunlikYorliq: 'Преимущества',
    ustunlikSarlavha: 'Почему выбирают Ilmhub?',
    ustunlikTavsif: 'Каждый этап обучения выстроен с фокусом на качество, практику и результат.',
    afzallik1Nomi: 'Опытные преподаватели',
    afzallik1Matn: 'Сильная команда наставников с подтвержденным опытом и эффективной методикой.',
    afzallik2Nomi: 'Современные методики',
    afzallik2Matn: 'Интерактивные занятия, цифровые материалы и регулярный контроль прогресса.',
    afzallik3Nomi: 'Практические занятия',
    afzallik3Matn: 'Теория закрепляется через реальные проекты, разговорную практику и тесты.',
    afzallik4Nomi: 'Индивидуальный подход',
    afzallik4Matn: 'Персональный план развития с учетом сильных сторон и зон роста.',
    afzallik5Nomi: 'Сертификаты',
    afzallik5Matn: 'Официальный сертификат Ilmhub и рекомендации по завершении обучения.',
    afzallik6Nomi: 'Постоянное менторство',
    afzallik6Matn: 'Поддержка кураторов и дополнительные практические сессии.',
    statOquvchilar: 'Студентов',
    statUstozlar: 'Преподавателей',
    statKurslar: 'Курсов',
    statBitiruvchilar: 'Выпускников',
    sharhYorliq: 'Отзывы',
    sharhSarlavha: 'Отзывы наших студентов',
    sharhTavsif: 'Истории выпускников, достигших высоких результатов в Ilmhub.',
    aloqaYorliq: 'Связь',
    aloqaSarlavha: 'Свяжитесь с нами',
    aloqaTavsif: 'Оставьте заявку на консультацию или задайте вопрос о расписании курсов.',
    ismYorliq: 'Ваше имя',
    telefonYorliq: 'Номер телефона',
    xabarYorliq: 'Сообщение',
    xabarYuborishTugma: 'Отправить',
    kampusSarlavha: 'Кампус Ilmhub',
    kampusIzoh: 'Ждем вас в нашем учебном центре в центре Самарканда.',
    manzilNomi: 'Адрес',
    telefonNomi: 'Телефон',
    vaqtNomi: 'График работы',
    pastkiTavsif: 'Ilmhub — центр знаний, дисциплины и современных навыков для вашего будущего.',
    pastkiMenyuSarlavha: 'Навигация',
    pastkiKurslarSarlavha: 'Популярные курсы',
    pastkiAloqaSarlavha: 'Контакты',
    huquqlarMatni: 'Все права защищены.',
    pastkiShior: 'К будущему через знания',
    savatSarlavha: 'Корзина',
    savatJamiYorliq: 'Итого',
    savatYakunlash: 'Оформить запись'
  }
};

let tanlanganKategoriya = 'All';
let qidiruvSorovi = '';
let savatMahsulotlari = [];
let joriySharhIndeksi = 0;

function narxniFormatlash(summa) {
  return Number(summa || 0).toLocaleString('uz-UZ') + ' UZS';
}

function tilniOzgartir(til) {
  const lugat = tarjimalar[til] || tarjimalar.uz;
  document.querySelectorAll('[data-tarjima]').forEach((element) => {
    const kalit = element.getAttribute('data-tarjima');
    if (lugat[kalit] !== undefined) {
      if (kalit === 'qahramonSarlavha') {
        element.innerHTML = lugat[kalit];
      } else {
        element.textContent = lugat[kalit];
      }
    }
  });
  document.getElementById('joriyTilMatni').textContent = til.toUpperCase();
  document.querySelectorAll('.til-bandi').forEach((band) => {
    band.classList.toggle('tanlangan', band.getAttribute('data-til') === til);
  });
}

function kurslarniChizish() {
  const tor = document.getElementById('kurslarTor');
  const soniEl = document.getElementById('kursNatijaSoni');
  const qidiruvMatni = qidiruvSorovi.trim().toLowerCase();

  const saralangan = kurslarRoyxati.filter((kurs) => {
    const kategoriyaMos = tanlanganKategoriya === 'All' || kurs.yonalish === tanlanganKategoriya;
    const qidiruvMos =
      !qidiruvMatni ||
      kurs.nomi.toLowerCase().includes(qidiruvMatni) ||
      kurs.yonalish.toLowerCase().includes(qidiruvMatni) ||
      kurs.tavsif.toLowerCase().includes(qidiruvMatni);
    return kategoriyaMos && qidiruvMos;
  });

  soniEl.textContent = `${saralangan.length} ta kurs ko‘rsatilmoqda`;

  if (saralangan.length === 0) {
    tor.innerHTML = `
      <div class="bosh-natija">
        <p style="font-weight:600;color:var(--kok-rang);margin-bottom:8px;">Mos kurs topilmadi</p>
        <p style="font-size:0.88rem;color:var(--matn-ikkinchi);margin-bottom:16px;">Boshqa kalit so‘z yoki kategoriyani tanlab ko‘ring.</p>
        <button type="button" class="tugma tugma-chegarali tugma-kichik" id="filtrlarniTozalash">Filtrlarni tozalash</button>
      </div>
    `;
    const tozalashTugma = document.getElementById('filtrlarniTozalash');
    if (tozalashTugma) {
      tozalashTugma.addEventListener('click', () => {
        tanlanganKategoriya = 'All';
        qidiruvSorovi = '';
        document.getElementById('kursQidiruvInput').value = '';
        document.querySelectorAll('.kategoriya-tugma').forEach((t) => {
          t.classList.toggle('faol', t.getAttribute('data-kategoriya') === 'All');
        });
        kurslarniChizish();
      });
    }
    return;
  }

  tor.innerHTML = saralangan
    .map(
      (kurs) => `
      <article class="kurs-kartasi">
        <div class="kurs-rasm-qismi">
          <img
            src="${kurs.rasm}"
            alt="${kurs.nomi}"
         
          >
          <span class="kurs-yonalish-yorliq">${kurs.yonalish}</span>
          <span class="kurs-daraja-yorliq">${kurs.daraja}</span>
        </div>
        <div class="kurs-mazmuni">
          <h3 class="kurs-nomi">${kurs.nomi}</h3>
          <p class="kurs-tavsifi">${kurs.tavsif}</p>
          <div class="kurs-malumot">
            <span class="kurs-davomiyligi">${kurs.davomiylik}</span>
            <span class="kurs-narxi">${narxniFormatlash(kurs.narx)}</span>
          </div>
          <div class="kurs-tugmalari">
            <button type="button" class="tugma tugma-chegarali tugma-kichik batafsil-ochish-tugma" data-id="${kurs.id}">Batafsil</button>
            <button type="button" class="tugma tugma-asosiy tugma-kichik savatga-qoshish-tugma" data-id="${kurs.id}">Savatga qo‘shish</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  tor.querySelectorAll('.batafsil-ochish-tugma').forEach((tugma) => {
    tugma.addEventListener('click', () => kursBatafsilOchish(tugma.getAttribute('data-id')));
  });

  tor.querySelectorAll('.savatga-qoshish-tugma').forEach((tugma) => {
    tugma.addEventListener('click', () => {
      kursniSavatgaQosh(tugma.getAttribute('data-id'));
      savatOynasiniOchish();
    });
  });
}

function kursBatafsilOchish(kursId) {
  const kurs = kurslarRoyxati.find((item) => item.id === kursId);
  if (!kurs) return;

  const qoplama = document.getElementById('kursBatafsilQoplama');
  document.getElementById('batafsilSarlavha').textContent = kurs.nomi;
  document.getElementById('batafsilMazmuni').innerHTML = `
    <img
      src="${kurs.rasm}"
      alt="${kurs.nomi}"
      class="batafsil-rasm"
     
    >
    <div class="batafsil-belgilar">
      <span class="batafsil-belgi">${kurs.yonalish}</span>
      <span class="batafsil-belgi">${kurs.daraja}</span>
      <span class="batafsil-belgi">${kurs.davomiylik}</span>
    </div>
    <p style="font-size:0.92rem;color:var(--matn-ikkinchi);line-height:1.68;">${kurs.tavsif}</p>
    <p style="font-size:0.86rem;font-weight:600;color:var(--kok-rang);margin-top:12px;">Jadval: ${kurs.jadval}</p>
    <ul class="batafsil-royxat">
      ${kurs.mavzular.map((mavzu) => `<li>${mavzu}</li>`).join('')}
    </ul>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:14px;border-top:1px solid var(--chegara-mayin);">
      <div>
        <div style="font-size:0.78rem;color:var(--matn-ikkinchi);">Oylik to‘lov</div>
        <div style="font-size:1.15rem;font-weight:700;color:var(--bordo-rang);">${narxniFormatlash(kurs.narx)}</div>
      </div>
      <button type="button" class="tugma tugma-urguli" id="modalSavatgaQoshish">Savatga qo‘shish</button>
    </div>
  `;

  qoplama.classList.add('ochiq');

  const qoshishTugma = document.getElementById('modalSavatgaQoshish');
  if (qoshishTugma) {
    qoshishTugma.addEventListener('click', () => {
      kursniSavatgaQosh(kurs.id);
      qoplama.classList.remove('ochiq');
      savatOynasiniOchish();
    });
  }
}

function kursniSavatgaQosh(kursId) {
  const kurs = kurslarRoyxati.find((c) => c.id === kursId);
  if (!kurs) return;

  const mavjud = savatMahsulotlari.find((item) => item.id === kursId);
  if (mavjud) {
    mavjud.miqdor += 1;
  } else {
    savatMahsulotlari.push({
      id: kurs.id,
      nomi: kurs.nomi,
      narx: kurs.narx,
      rasm: kurs.rasm,
      miqdor: 1
    });
  }
  document.getElementById('savatTasdiqXabari').classList.remove('korinadigan');
  savatniYangilash();
}

function savatMiqdoriniOzgartir(kursId, ozgarish) {
  const element = savatMahsulotlari.find((item) => item.id === kursId);
  if (!element) return;
  element.miqdor += ozgarish;
  if (element.miqdor <= 0) {
    savatMahsulotlari = savatMahsulotlari.filter((item) => item.id !== kursId);
  }
  savatniYangilash();
}

function savatdanOchirish(kursId) {
  savatMahsulotlari = savatMahsulotlari.filter((item) => item.id !== kursId);
  savatniYangilash();
}

function savatniYangilash() {
  const hisoblagich = document.getElementById('savatHisoblagich');
  const tana = document.getElementById('savatTanasi');
  const jamiSummaEl = document.getElementById('savatJamiSumma');

  const umumiySoni = savatMahsulotlari.reduce((summa, item) => summa + item.miqdor, 0);
  const umumiyNarx = savatMahsulotlari.reduce((summa, item) => summa + item.narx * item.miqdor, 0);

  hisoblagich.textContent = umumiySoni;
  jamiSummaEl.textContent = narxniFormatlash(umumiyNarx);

  if (savatMahsulotlari.length === 0) {
    tana.innerHTML = '<div class="savat-bosh-holati">Savatingiz hozircha bo‘sh. Kurs tanlash uchun "Savatga qo‘shish" tugmasini bosing.</div>';
    return;
  }

  tana.innerHTML = savatMahsulotlari
    .map(
      (item) => `
      <div class="savat-mahsuloti">
        <img
          src="${item.rasm}"
          alt="${item.nomi}"
          class="savat-mahsulot-rasmi"
         
        >
        <div class="savat-mahsulot-malumot">
          <div class="savat-mahsulot-nomi">${item.nomi}</div>
          <div class="savat-mahsulot-narxi">${narxniFormatlash(item.narx * item.miqdor)}</div>
          <div class="savat-mahsulot-amallar">
            <div class="miqdor-boshqaruv">
              <button type="button" class="miqdor-tugma kamaytirish-tugma" data-id="${item.id}" aria-label="Kamaytirish">−</button>
              <span class="miqdor-qiymati">${item.miqdor}</span>
              <button type="button" class="miqdor-tugma kopaytirish-tugma" data-id="${item.id}" aria-label="Ko‘paytirish">+</button>
            </div>
            <button type="button" class="ochirish-tugmasi" data-id="${item.id}">O‘chirish</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  tana.querySelectorAll('.kamaytirish-tugma').forEach((tugma) => {
    tugma.addEventListener('click', () => savatMiqdoriniOzgartir(tugma.getAttribute('data-id'), -1));
  });
  tana.querySelectorAll('.kopaytirish-tugma').forEach((tugma) => {
    tugma.addEventListener('click', () => savatMiqdoriniOzgartir(tugma.getAttribute('data-id'), 1));
  });
  tana.querySelectorAll('.ochirish-tugmasi').forEach((tugma) => {
    tugma.addEventListener('click', () => savatdanOchirish(tugma.getAttribute('data-id')));
  });
}

function savatOynasiniOchish() {
  document.getElementById('savatQoplama').classList.add('ochiq');
  document.getElementById('savatOynasi').classList.add('ochiq');
}

function savatOynasiniYopish() {
  document.getElementById('savatQoplama').classList.remove('ochiq');
  document.getElementById('savatOynasi').classList.remove('ochiq');
}

function mobilMenyuniOchish() {
  document.getElementById('mobilQoplama').classList.add('ochiq');
  document.getElementById('mobilPanel').classList.add('ochiq');
}

function mobilMenyuniYopish() {
  document.getElementById('mobilQoplama').classList.remove('ochiq');
  document.getElementById('mobilPanel').classList.remove('ochiq');
}

function kabinetModaliniOchish(holat) {
  const modal = document.getElementById('kabinetModalQoplama');
  const kirishForm = document.getElementById('kirishFormasi');
  const royxatForm = document.getElementById('royxatFormasi');
  const kirishVaraq = document.getElementById('kirishVaraqTugma');
  const royxatVaraq = document.getElementById('royxatVaraqTugma');

  const kirishHolati = holat === 'kirish';
  kirishForm.style.display = kirishHolati ? 'block' : 'none';
  royxatForm.style.display = kirishHolati ? 'none' : 'block';
  kirishVaraq.classList.toggle('faol', kirishHolati);
  royxatVaraq.classList.toggle('faol', !kirishHolati);

  modal.classList.add('ochiq');
}

function sharhSlaydniChizish(indeks) {
  const togriIndeks = (indeks + oquvchiSharhlari.length) % oquvchiSharhlari.length;
  joriySharhIndeksi = togriIndeks;
  const sharh = oquvchiSharhlari[togriIndeks];

  document.getElementById('sharhMatni').textContent = `“${sharh.matn}”`;
  document.getElementById('sharhMuallifIsmi').textContent = sharh.ism;
  document.getElementById('sharhMuallifHolati').textContent = sharh.holat;
  const rasmEl = document.getElementById('sharhMuallifRasmi');
  rasmEl.src = sharh.rasm;
  rasmEl.alt = sharh.ism;
}



 

function faolBolimniYangila() {


  bolimlar.forEach((bolim) => {
    if (window.scrollY >= bolim.offsetTop - 130) {
      faolId = bolim.getAttribute('id');
    }
  });

  havolalar.forEach((havola) => {
    havola.classList.toggle('faol', havola.getAttribute('data-bolim') === faolId);
  });
}

function formalarniSozlash() {
  const boglanishForm = document.getElementById('boglanishFormasi');
  boglanishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const ismInput = document.getElementById('murojaatIsm');
    const telInput = document.getElementById('murojaatTelefon');
    const xabarInput = document.getElementById('murojaatXabar');

    const ismXato = document.getElementById('murojaatIsmXato');
    const telXato = document.getElementById('murojaatTelefonXato');
    const xabarXato = document.getElementById('murojaatXabarXato');
    const muvaffaqiyat = document.getElementById('boglanishMuvaffaqiyat');

    let togri = true;
    ismXato.textContent = '';
    telXato.textContent = '';
    xabarXato.textContent = '';
    muvaffaqiyat.classList.remove('korinadigan');
    [ismInput, telInput, xabarInput].forEach((k) => k.classList.remove('xato'));

    if (ismInput.value.trim().length < 2) {
      ismXato.textContent = 'Iltimos, ismingizni kiriting.';
      ismInput.classList.add('xato');
      togri = false;
    }

    if (telInput.value.replace(/\D/g, '').length < 9) {
      telXato.textContent = 'To‘g‘ri telefon raqamini kiriting.';
      telInput.classList.add('xato');
      togri = false;
    }

    if (xabarInput.value.trim().length < 6) {
      xabarXato.textContent = 'Xabar matnini kiriting.';
      xabarInput.classList.add('xato');
      togri = false;
    }

    if (togri) {
      muvaffaqiyat.classList.add('korinadigan');
      boglanishForm.reset();
    }
  });

  const royxatForm = document.getElementById('royxatFormasi');
  royxatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const ismEl = document.getElementById('royxatIsm');
    const telEl = document.getElementById('royxatTelefon');
    const parolEl = document.getElementById('royxatParol');
    const ismXato = document.getElementById('royxatIsmXato');
    const telXato = document.getElementById('royxatTelefonXato');
    const parolXato = document.getElementById('royxatParolXato');
    const muvaffaqiyat = document.getElementById('royxatMuvaffaqiyat');

    ismXato.textContent = '';
    telXato.textContent = '';
    parolXato.textContent = '';
    muvaffaqiyat.classList.remove('korinadigan');
    let togri = true;

    if (ismEl.value.trim().length < 3) {
      ismXato.textContent = 'To‘liq ism-sharifingizni kiriting.';
      togri = false;
    }
    if (telEl.value.replace(/\D/g, '').length < 9) {
      telXato.textContent = 'Telefon raqamni kiriting.';
      togri = false;
    }
    if (parolEl.value.trim().length < 6) {
      parolXato.textContent = 'Parol kamida 6 belgidan iborat bo‘lsin.';
      togri = false;
    }
    if (togri) {
      muvaffaqiyat.classList.add('korinadigan');
      royxatForm.reset();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('joriyYil').textContent = new Date().getFullYear();

  kurslarniChizish();
  savatniYangilash();
  sharhSlaydniChizish(0);
  statistikaIshgaTush();
  formalarniSozlash();
  



  tilTugma.addEventListener('click', (e) => {
    e.stopPropagation();
    const ochiq = tilRoyxat.classList.toggle('ochiq');
    tilTugma.setAttribute('aria-expanded', String(ochiq));
  });

  document.querySelectorAll('.til-bandi').forEach((band) => {
    band.addEventListener('click', () => {
      tilniOzgartir(band.getAttribute('data-til'));
      tilRoyxat.classList.remove('ochiq');
      tilTugma.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', () => {
    tilRoyxat.classList.remove('ochiq');
    tilTugma.setAttribute('aria-expanded', 'false');
  });

  document.getElementById('kursQidiruvInput').addEventListener('input', (e) => {
    qidiruvSorovi = e.target.value;
    kurslarniChizish();
  });

  document.querySelectorAll('.kategoriya-tugma').forEach((tugma) => {
    tugma.addEventListener('click', () => {
      tanlanganKategoriya = tugma.getAttribute('data-kategoriya');

      tugma.classList.add('faol');
      kurslarniChizish();
    });
  });

  document.getElementById('savatOchishTugmasi').addEventListener('click', savatOynasiniOchish);
  document.getElementById('savatYopishTugmasi').addEventListener('click', savatOynasiniYopish);
  document.getElementById('savatQoplama').addEventListener('click', savatOynasiniYopish);

  document.getElementById('savatYakunlashTugma').addEventListener('click', () => {
    if (savatMahsulotlari.length === 0) return;
    document.getElementById('savatTasdiqXabari').classList.add('korinadigan');
  });

  document.getElementById('mobilMenyuOchish').addEventListener('click', mobilMenyuniOchish);
  document.getElementById('mobilMenyuYopish').addEventListener('click', mobilMenyuniYopish);
  document.getElementById('mobilQoplama').addEventListener('click', mobilMenyuniYopish);
  document.querySelectorAll('.mobil-havola').forEach((havola) => {
    havola.addEventListener('click', mobilMenyuniYopish);
  });

  document.getElementById('kirishModalTugmasi').addEventListener('click', () => kabinetModaliniOchish('kirish'));
  document.getElementById('royxatModalTugmasi').addEventListener('click', () => kabinetModaliniOchish('royxat'));
  document.getElementById('mobilKirishTugma').addEventListener('click', () => {
    mobilMenyuniYopish();
    kabinetModaliniOchish('kirish');
  });
  document.getElementById('mobilRoyxatTugma').addEventListener('click', () => {
    mobilMenyuniYopish();
    kabinetModaliniOchish('royxat');
  });
  document.getElementById('kabinetYopishTugma').addEventListener('click', () => {
    document.getElementById('kabinetModalQoplama').classList.remove('ochiq');
  });
  document.getElementById('kirishVaraqTugma').addEventListener('click', () => kabinetModaliniOchish('kirish'));
  document.getElementById('royxatVaraqTugma').addEventListener('click', () => kabinetModaliniOchish('royxat'));

  document.getElementById('batafsilYopishTugma').addEventListener('click', () => {
    document.getElementById('kursBatafsilQoplama').classList.remove('ochiq');
  });

  document.getElementById('kabinetModalQoplama').addEventListener('click', (e) => {
    if (e.target.id === 'kabinetModalQoplama') e.currentTarget.classList.remove('ochiq');
  });
  document.getElementById('kursBatafsilQoplama').addEventListener('click', (e) => {
    if (e.target.id === 'kursBatafsilQoplama') e.currentTarget.classList.remove('ochiq');
  });

  document.getElementById('oldingiSharhTugma').addEventListener('click', () => sharhSlaydniChizish(joriySharhIndeksi - 1));
  document.getElementById('keyingiSharhTugma').addEventListener('click', () => sharhSlaydniChizish(joriySharhIndeksi + 1));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      savatOynasiniYopish();
      mobilMenyuniYopish();
      document.getElementById('kabinetModalQoplama').classList.remove('ochiq');
      document.getElementById('kursBatafsilQoplama').classList.remove('ochiq');
    }
  });
});