/*
 * Interface text for all three languages.
 * Keys match the data-i18n attributes in index.html.
 * Lists (courses, projects, activity...) live in data.js.
 */
const I18N = {
  kk: {
    "meta.title": "Жанерке Керімби — портфолио",
    "meta.description": "Жанерке Керімби — ҚБТУ-дың «Ақпараттық жүйелер» мамандығының студенті. Білімі, жобалары, жетістіктері және байланыс.",
    "ui.skip": "Негізгі мазмұнға өту",
    "ui.copied": "көшірілді ✓",

    "nav.about": "Білімі",
    "nav.courses": "Пәндер",
    "nav.projects": "Жобалар",
    "nav.activity": "Белсенділік",
    "nav.plans": "Жоспарлар",
    "nav.contact": "Байланыс",

    "hero.hello": "Сәлем, мен —",
    "hero.name": "Жанерке Керімби",
    "hero.role": "ҚБТУ студенті, «Ақпараттық жүйелер» · бағдарламашы",
    "hero.intro": "Алматыдағы үшінші курс студентімін. Шашыраңқы деректерден нақты қорытынды шығарғанды және қызықты мән беретін жобаларды жасағанды ұнатамын.",
    "hero.ctaProjects": "Жобаларды көру",
    "hero.ctaContact": "Байланысу",

    "about.title": "Білімі",
    "about.kbtuDate": "2024 – 2028",
    "about.kbtu": "Қазақстан-Британ техникалық университеті (ҚБТУ)",
    "about.kbtuMajor": "Бакалавриат, «Ақпараттық жүйелер» мамандығы",
    "about.kbtuPlace": "Алматы, Қазақстан",
    "about.schoolPlace": "Тараз, Қазақстан",
    "about.schoolDate": "2013 – 2024",
    "about.school": "Қаратай Тұрысов атындағы №53 мектеп-гимназиясы",
    "about.schoolNote": "«Алтын белгі» иегері ретінде бітірдім.",
    "about.achTitle": "Жетістіктер",

    "courses.title": "Өткен пәндер",
    "courses.lead": "Бағдарламалау мен деректерге қатысты негізгі курстар және олардан не үйрендім.",
    "google.count": "аяқталған курс",
    "google.profile": "Профильді ашу ↗",
    "courses.github": "GitHub ↗",

    "projects.title": "Жобалар",
    "projects.link": "Кодты көру →",

    "skills.title": "Дағдылар мен тілдер",

    "activity.title": "Тәжірибе және сабақтан тыс іс-шаралар",
    "activity.hobbyTitle": "Хоббилер",
    "projects.personal": "Жеке жобалар",
    "projects.school": "Мектеп жобасы",
    "projects.university": "Университет жобалары",
    "projects.course": "Курс",
    "activity.jobTitle": "Жұмыс тәжірибесі",
    "activity.extraTitle": "Сабақтан тыс іс-шаралар",

    "plans.title": "Болашақ жоспарлар",

    "contact.title": "Байланыс",
    "contact.lead": "Жоба, хакатон немесе тағылымдама туралы жазыңыз — ең жылдам жол электрондық пошта немесе Telegram.",
    "contact.copy": "көшіру",
    "contact.privacyTitle": "Құпиялылық",
    "contact.privacy": "Бұл сайт cookie файлдарын, аналитиканы және трекерлерді қолданбайды. Таңдаған тіліңіз тек өз браузеріңізде сақталады. Мұнда тек өзім бөлісуге келісетін ақпарат жарияланған: телефон нөмірі, мекенжай, бағалар мен құжаттар жоқ.",

    "footer.text": "© 2026 Жанерке Керімби"
  },

  ru: {
    "meta.title": "Жанерке Керимби — портфолио",
    "meta.description": "Жанерке Керимби — студентка КБТУ, «Информационные системы». Образование, проекты, достижения и контакты.",
    "ui.skip": "Перейти к содержанию",
    "ui.copied": "скопировано ✓",

    "nav.about": "Образование",
    "nav.courses": "Предметы",
    "nav.projects": "Проекты",
    "nav.activity": "Активность",
    "nav.plans": "Планы",
    "nav.contact": "Контакты",

    "hero.hello": "Привет, я",
    "hero.name": "Жанерке Керимби",
    "hero.role": "Студентка КБТУ, «Информационные системы» · разработчица",
    "hero.intro": "Учусь на третьем курсе в Алматы. Люблю превращать разрозненные данные в понятные выводы и делать веб-приложения целиком — от схемы базы данных до интерфейса. А ещё я преподаю: провела 73+ часа онлайн-уроков по информатике.",
    "hero.ctaProjects": "Смотреть проекты",
    "hero.ctaContact": "Связаться",

    "about.title": "Образование",
    "about.kbtuDate": "2024 – 2028",
    "about.kbtu": "Казахстанско-Британский технический университет (КБТУ)",
    "about.kbtuMajor": "Бакалавриат, «Информационные системы»",
    "about.kbtuPlace": "Алматы, Казахстан",
    "about.schoolPlace": "Тараз, Казахстан",
    "about.schoolDate": "2013 – 2024",
    "about.school": "Школа-гимназия №53 имени Каратая Турысова",
    "about.schoolNote": "Окончила с отличием «Алтын белгі».",
    "about.achTitle": "Достижения",

    "courses.title": "Пройденные предметы",
    "courses.lead": "Ключевые курсы по программированию и данным — и что я из них вынесла.",
    "google.count": "пройдено курсов",
    "google.profile": "Открыть профиль ↗",
    "courses.github": "GitHub ↗",

    "projects.title": "Проекты",
    "projects.link": "Смотреть код →",

    "skills.title": "Навыки и языки",

    "activity.title": "Опыт и внеучебная деятельность",
    "activity.hobbyTitle": "Хобби",
    "projects.personal": "Личные проекты",
    "projects.school": "Школьный проект",
    "projects.university": "Университетские проекты",
    "projects.course": "Курс",
    "activity.jobTitle": "Опыт работы",
    "activity.extraTitle": "Внеучебная деятельность",

    "plans.title": "Планы на будущее",

    "contact.title": "Контакты",
    "contact.lead": "Пишите о проектах, хакатонах или стажировках — быстрее всего по почте или в Telegram.",
    "contact.copy": "копировать",
    "contact.privacyTitle": "Конфиденциальность",
    "contact.privacy": "Сайт не использует cookie, аналитику и трекеры. Выбранный язык сохраняется только в вашем браузере. Здесь опубликовано лишь то, чем я готова делиться: без телефона, адреса, оценок и документов.",

    "footer.text": "© 2026 Жанерке Керимби"
  },

  en: {
    "meta.title": "Zhanerke Kerimbi — portfolio",
    "meta.description": "Zhanerke Kerimbi, Information Systems student at KBTU. Education, projects, achievements and contact.",
    "ui.skip": "Skip to content",
    "ui.copied": "copied ✓",

    "nav.about": "Education",
    "nav.courses": "Courses",
    "nav.projects": "Projects",
    "nav.activity": "Activity",
    "nav.plans": "Plans",
    "nav.contact": "Contact",

    "hero.hello": "Hello, I'm",
    "hero.name": "Zhanerke Kerimbi",
    "hero.role": "Information Systems student at KBTU · software developer",
    "hero.intro": "I'm a third-year student in Almaty. I like turning scattered data into clear answers and building web apps end to end — from the database schema to the interface. I also teach: I've given 73+ hours of live online informatics lessons.",
    "hero.ctaProjects": "See projects",
    "hero.ctaContact": "Get in touch",

    "about.title": "Education",
    "about.kbtuDate": "2024 – 2028",
    "about.kbtu": "Kazakh-British Technical University (KBTU)",
    "about.kbtuMajor": "Bachelor's programme in Information Systems",
    "about.kbtuPlace": "Almaty, Kazakhstan",
    "about.schoolPlace": "Taraz, Kazakhstan",
    "about.schoolDate": "2013 – 2024",
    "about.school": "School-Gymnasium No. 53 named after Karatay Turysov",
    "about.schoolNote": "Graduated with the Altyn Belgi award for excellence.",
    "about.achTitle": "Achievements",

    "courses.title": "Completed courses",
    "courses.lead": "The core programming and data courses I've taken, and what I took away from each.",
    "google.count": "courses completed",
    "google.profile": "Open profile ↗",
    "courses.github": "GitHub ↗",

    "projects.title": "Projects",
    "projects.link": "View code →",

    "skills.title": "Skills & languages",

    "activity.title": "Experience & extracurriculars",
    "activity.hobbyTitle": "Hobbies",
    "projects.personal": "Personal projects",
    "projects.school": "School project",
    "projects.university": "University projects",
    "projects.course": "Course",
    "activity.jobTitle": "Work experience",
    "activity.extraTitle": "Extracurriculars",

    "plans.title": "Future plans",

    "contact.title": "Contact",
    "contact.lead": "Write to me about projects, hackathons or internships — email or Telegram is fastest.",
    "contact.copy": "copy",
    "contact.privacyTitle": "Privacy",
    "contact.privacy": "This site uses no cookies, analytics or trackers. Your language choice is stored only in your own browser. I publish only what I'm comfortable sharing: no phone number, address, grades or documents.",

    "footer.text": "© 2026 Zhanerke Kerimbi"
  }
};
