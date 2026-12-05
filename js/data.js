/*
 * Site content as data. To add a project, course or activity,
 * copy an existing object and fill in all three languages.
 * Text fields are objects: { kk: "...", ru: "...", en: "..." }.
 */
const DATA = {
  // Achievements are grouped by where they happened. Years go in [square brackets].
  // Optional fields: link (makes the text a link), desc (small note under it).
  achievements: {
    "uni": [
      {
        "text": {
          "kk": "Толық мемлекеттік грант негізінде оқимын",
          "ru": "Учусь на полном государственном гранте",
          "en": "Studying on a full state scholarship"
        }
      },
      {
        "text": {
          "kk": "Сенат (Білім департаменті) және AI Research Club мүшесі [2025 қыркүйек — қазір]",
          "ru": "Участница Сената (Департамент образования) и AI Research Club [сент. 2025 — н.в.]",
          "en": "Member of the Senate (Education Department) and AI Research Club [Sep 2025 – now]"
        }
      },
      {
        "text": {
          "kk": "@Kaspi.kz Сеньор Дата-инженерімен қонақ дәрісін ұйымдастырдым",
          "ru": "Лично организовала гостевую лекцию со старшим дата-инженером @Kaspi.kz",
          "en": "Personally organised a Guest Lecture with a Senior Data Engineer @Kaspi.kz"
        }
      },
      {
        "text": {
          "kk": "Ұйыммен SITE студенттеріне арналған техникалық воркшоптар мен митаптар өткіземіз",
          "ru": "Командой проводим технические воркшопы и митапы для студентов SITE",
          "en": "With the team we run technical workshops and meetups for SITE Students"
        }
      },
      {
        "text": {
          "kk": "Cisco Cybersecurity Defense Analyst Career Path (Splunk-пен бірлесіп)",
          "ru": "Cisco Cybersecurity Defense Analyst Career Path (совместно со Splunk)",
          "en": "Cisco Cybersecurity Defense Analyst Career Path (with Splunk)"
        },
        "link": "https://www.credly.com/badges/03f0c366-b86b-4db8-85b1-91c6a742b351/linked_in_profile",
        "desc": {
          "kk": "Cisco мен Splunk растаған: SOC-та жұмыс дағдылары, SIEM және Splunk арқылы инциденттерді бақылау, тергеу, іздеу және оларға жауап беру — 30 сағаттық практикалық оқу.",
          "ru": "Подтверждено Cisco совместно со Splunk: навыки работы в SOC, SIEM и Splunk для мониторинга, расследования, поиска угроз и реагирования на инциденты — 30 часов практики.",
          "en": "Verified by Cisco in collaboration with Splunk: SOC skills, SIEM, and using Splunk to monitor, investigate, hunt and respond to security incidents — 30 hours of hands-on learning."
        }
      }
    ],
    "school": [
      {
        "text": {
          "kk": "«Алтын белгі» атестатымен бітірдім (тек «5»)",
          "ru": "Окончила школу с «Алтын белгі» (все пятёрки)",
          "en": "Graduated with the Altyn Belgi (straight A's)"
        }
      },
      {
        "text": {
          "kk": "«Қаржылық және экономикалық процестердің математикалық моделі» ғылыми жобасы — Қолданбалы математика секциясы бойынша республикалық кезеңге қатысушы («Дарын», ҚР БҒМ) [2023]",
          "ru": "Научный проект «Математическая модель финансовых и экономических процессов» — участница республиканского этапа по секции «Прикладная математика» («Дарын», МОН РК) [2023]",
          "en": "Research project “A mathematical model of financial and economic processes” — national-stage participant in the Applied Mathematics section (Daryn, Ministry of Education) [2023]"
        }
      },
      {
        "text": {
          "kk": "«Тараз қаласының тарихи-мәдени мұралары» ғылыми жобасы — Өлкетану секциясы бойынша республикалық кезеңге қатысушы («Дарын», ҚР БҒМ) [2022]",
          "ru": "Научный проект «Тараз қаласының тарихи-мәдени мұралары» (историко-культурное наследие Тараза) — участница республиканского этапа по секции «Краеведение» («Дарын», МОН РК) [2022]",
          "en": "Research project “Historical and cultural heritage of Taraz” — national-stage participant in the Local History section (Daryn, Ministry of Education) [2022]"
        }
      },
      {
        "text": {
          "kk": "Қазақстан тарихы пәнінен облыстық кезеңнің екі дүркін жеңімпазы [2021, 2022]",
          "ru": "Двукратная победительница областного этапа олимпиады по истории Казахстана [2021, 2022]",
          "en": "Two-time winner of the regional stage of the History of Kazakhstan olympiad [2021, 2022]"
        }
      },
      {
        "text": {
          "kk": "Қаратай Тұрысов қорының 150 000 теңгелік стипендиясы [2022]",
          "ru": "Стипендия фонда Каратая Турысова в размере 150 000 тенге [2022]",
          "en": "Karatay Turysov Foundation scholarship of 150,000 tenge [2022]"
        }
      },
      {
        "text": {
          "kk": "11 жыл бойы сынып старостасы болдым",
          "ru": "Все 11 лет была старостой класса",
          "en": "Class president (starosta) for all 11 years"
        }
      }
    ]
  },

  // Google Skills showcase (profile link + completed courses).
  google: {
    "url": "https://www.skills.google/public_profiles/1c45b03d-5446-4c27-8de5-3cf9a23626d0",
    "meta": {
      "kk": "2024 жылдан бері мүше · Bronze League",
      "ru": "Участница с 2024 · Bronze League",
      "en": "Member since 2024 · Bronze League"
    },
    "courses": [
      "Gemini for DevOps Engineers",
      "Gemini for Network Engineers",
      "Gemini for Data Scientists and Analysts",
      "Machine Learning Operations (MLOps) for Generative AI",
      "Introduction to Vertex AI Studio",
      "Transformer Models and BERT Model",
      "Create Image Captioning Models",
      "Encoder-Decoder Architecture",
      "Attention Mechanism",
      "Introduction to Image Generation",
      "Gemini for end-to-end SDLC",
      "Prompt Design in Agent Platform",
      "Responsible AI: Applying AI Principles with Google Cloud",
      "Introduction to Large Language Models",
      "Introduction to Generative AI"
    ]
  },

  // link: optional GitHub folder for the course labs.
  courses: [
    {
      "code": "ADS",
      "name": {
        "kk": "Алгоритмдер және деректер құрылымдары",
        "ru": "Алгоритмы и структуры данных",
        "en": "Algorithms & Data Structures"
      },
      "text": {
        "kk": "Күрделілікті бағалау, сұрыптау, ағаштар, графтар және хэш-кестелер.",
        "ru": "Оценка сложности, сортировки, деревья, графы и хеш-таблицы.",
        "en": "Complexity analysis, sorting, trees, graphs and hash tables."
      },
      "link": "https://github.com/kerimbi/ADS_Labs_Fall25"
    },
    {
      "code": "OOP",
      "name": {
        "kk": "Объектіге бағытталған бағдарламалау (Java)",
        "ru": "Объектно-ориентированное программирование (Java)",
        "en": "Object-Oriented Programming (Java)"
      },
      "text": {
        "kk": "Кластар, мұрагерлік, интерфейстер және кластар иерархиясын жобалау.",
        "ru": "Классы, наследование, интерфейсы и проектирование иерархий классов.",
        "en": "Classes, inheritance, interfaces and designing class hierarchies."
      },
      "link": "https://github.com/kerimbi/OOP_Spring26"
    },
    {
      "code": "DB",
      "name": {
        "kk": "Дерекқор жүйелері",
        "ru": "Системы баз данных",
        "en": "Database Systems"
      },
      "text": {
        "kk": "Реляциялық модельдеу, нормализация, SQL сұраулары және транзакциялар.",
        "ru": "Реляционное моделирование, нормализация, SQL-запросы и транзакции.",
        "en": "Relational modelling, normalisation, SQL queries and transactions."
      }
    },
    {
      "code": "NET",
      "name": {
        "kk": "Компьютерлік желілер",
        "ru": "Компьютерные сети",
        "en": "Computer Networks"
      },
      "text": {
        "kk": "OSI және TCP/IP модельдері, адрестеу мен маршруттау.",
        "ru": "Модели OSI и TCP/IP, адресация и маршрутизация.",
        "en": "OSI and TCP/IP models, addressing and routing."
      }
    },
    {
      "code": "SEC",
      "name": {
        "kk": "Киберқауіпсіздік",
        "ru": "Кибербезопасность",
        "en": "Cybersecurity"
      },
      "text": {
        "kk": "Қауіптер мен шабуылдар, жүйелер мен деректерді қорғау, криптография негіздері.",
        "ru": "Угрозы и атаки, защита систем и данных, основы криптографии.",
        "en": "Threats and attacks, protecting systems and data, cryptography basics."
      }
    },
    {
      "code": "WEB",
      "name": {
        "kk": "Веб-әзірлеу",
        "ru": "Веб-разработка",
        "en": "Web Development"
      },
      "text": {
        "kk": "HTML, CSS, TypeScript, Angular фронтенді және Django бэкенді — TaxiClone жобасы осы курста жасалды.",
        "ru": "HTML, CSS, TypeScript, фронтенд на Angular и бэкенд на Django — в рамках курса сделан TaxiClone.",
        "en": "HTML, CSS, TypeScript, an Angular frontend and a Django backend — TaxiClone was built in this course."
      },
      "link": "https://github.com/kerimbi/Web-Dev"
    },
    {
      "code": "STAT",
      "name": {
        "kk": "Тереңдетілген статистика",
        "ru": "Продвинутая статистика",
        "en": "Advanced Statistics"
      },
      "text": {
        "kk": "Ықтималдық, гипотезаларды тексеру және регрессия — машиналық оқытуға негіз.",
        "ru": "Вероятность, проверка гипотез и регрессия — основа для моих ML-проектов.",
        "en": "Probability, hypothesis testing and regression — the base for my ML work."
      }
    },
    {
      "code": "SE",
      "name": {
        "kk": "Бағдарламалық инженерия",
        "ru": "Программная инженерия",
        "en": "Software Engineering"
      },
      "text": {
        "kk": "Талаптар, UML арқылы жобалау, тестілеу және Agile. Осы сайт — курстың жобасы.",
        "ru": "Требования, проектирование в UML, тестирование и Agile. Этот сайт — проект курса.",
        "en": "Requirements, UML design, testing and Agile. This website is the course project."
      }
    }
  ],

  // group: "personal", "school" or "university". University projects name their course; school ones use meta.
  projects: [
    {
      "name": "NBK FX Pipeline",
      "stack": [
        "Python",
        "PostgreSQL",
        "SQL",
        "Pydantic",
        "Docker",
        "pytest"
      ],
      "date": "2026-11",
      "type": {
        "kk": "ETL / деректер",
        "ru": "ETL / данные",
        "en": "ETL / data"
      },
      "link": "https://github.com/kerimbi/nbk-fx-pipeline",
      "status": {
        "kk": "әзірлеуде",
        "ru": "в разработке",
        "en": "in progress"
      },
      "summary": {
        "kk": "ҚР Ұлттық Банкінің ресми валюта бағамдары бойынша деректер пайплайны: жүктеу, сақтау, сапаны тексеру.",
        "ru": "Пайплайн данных на официальных курсах валют Национального Банка РК: загрузка, хранение, проверка качества.",
        "en": "A data pipeline built on the official exchange rates of the National Bank of Kazakhstan: loading, storage, quality checks."
      },
      "points": {
        "kk": [
          "ETL құрдым: ҰБК XML бағамдарын PostgreSQL-ге күн сайын жүктеу, қайталанусыз идемпотентті жазу және тарихты бэкфилдеу.",
          "raw → staging → marts қабаттарын жобаладым, деректер сапасының тексерулерін қостым, парсинг пен жүктеуді pytest тесттерімен қамтыдым."
        ],
        "ru": [
          "Построила ETL: ежедневная загрузка XML-курсов НБК в PostgreSQL с идемпотентной записью без дублей и бэкфилом истории.",
          "Спроектировала слои raw → staging → marts, добавила проверки качества данных и покрыла парсинг и загрузку тестами pytest."
        ],
        "en": [
          "Built the ETL: daily load of NBK XML rates into PostgreSQL with idempotent, duplicate-free writes and history backfill.",
          "Designed raw → staging → marts layers, added data-quality checks and covered parsing and loading with pytest tests."
        ]
      },
      "group": "personal"
    },
    {
      "name": {
        "kk": "Қаржылық және экономикалық процестердің математикалық моделі",
        "ru": "Математическая модель финансовых и экономических процессов",
        "en": "A Mathematical Model of Financial and Economic Processes"
      },
      "group": "school",
      "stack": [
        "Delphi",
        "Financial mathematics",
        "Game theory",
        "Mathematical modelling"
      ],
      "date": "2023",
      "type": {
        "kk": "ғылыми жоба / математика",
        "ru": "научный проект / математика",
        "en": "Research / math"
      },
      "meta": {
        "kk": "Қолданбалы математика секциясы · №53 мектеп-гимназия, Тараз",
        "ru": "Секция «Прикладная математика» · школа-гимназия №53, Тараз",
        "en": "Applied Mathematics section · School-Gymnasium No. 53, Taraz"
      },
      "link": "",
      "summary": {
        "kk": "Несиелеудің математикалық есептеу тәсілдері мен қаржылық тәуекелдерге арналған ғылыми жоба: пайызды есептеу әдістерін салыстыру және ойындар теориясын қолдану.",
        "ru": "Научный проект о математических методах кредитования и финансовых рисках: сравнение способов расчёта процентов и применение теории игр.",
        "en": "A research project on the mathematics of lending and financial risk: comparing ways of calculating interest and applying game theory."
      },
      "points": {
        "kk": [
          "Пайызды есептеу әдістерін салыстырдым: аннуитеттік төлем, күрделі, номиналды және үздіксіз пайыз мөлшерлемелері.",
          "Төрт балама несиелік нұсқаның ортақ сипаттамасын құрдым, сонда қарыз алушы өзіне тиімдісін таңдай алады; тәуекелдерді ойындар теориясымен қарастырдым.",
          "Есептеулерді Delphi тілінде жасадым: көрсеткіштерді өзгертуге болады, нәтиже график және сан түрінде шығады.",
          "«Дарын» байқауының республикалық кезеңіне қатыстым [2023]."
        ],
        "ru": [
          "Сравнила методы расчёта процентов: аннуитетный платёж, сложные, номинальные и непрерывные процентные ставки.",
          "Составила общую характеристику четырёх альтернативных вариантов кредита, чтобы заёмщик мог выбрать оптимальный; риски рассмотрела с помощью теории игр.",
          "Сделала расчёты на Delphi: параметры можно менять, результат выводится графиком и числами.",
          "Участница республиканского этапа конкурса «Дарын» [2023]."
        ],
        "en": [
          "Compared ways of calculating interest: annuity payments, compound, nominal and continuous interest rates.",
          "Built a common description of four alternative loan options so a borrower can pick the best one, and looked at risk through game theory.",
          "Built the calculations in Delphi: inputs can be changed and results appear as graphs and numbers.",
          "National-stage participant of the Daryn competition [2023]."
        ]
      }
    },
    {
      "name": "Pima Diabetes",
      "stack": [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Jupyter"
      ],
      "date": "2026-05",
      "type": {
        "kk": "ML / деректер",
        "ru": "ML / данные",
        "en": "ML / data"
      },
      "link": "https://github.com/kerimbi/pima-diabetes-research",
      "summary": {
        "kk": "Pima деректер жиынында диабет қаупін болжайтын бинарлық классификация моделі.",
        "ru": "Модель бинарной классификации, предсказывающая риск диабета на датасете Pima.",
        "en": "A binary classification model that predicts diabetes risk on the Pima dataset."
      },
      "points": {
        "kk": [
          "Деректерді Pandas-та тазалап, EDA жүргіздім және негізгі факторларды анықтадым.",
          "Logistic Regression мен Random Forest модельдерін precision, recall және ROC-AUC бойынша салыстырдым."
        ],
        "ru": [
          "Очистила данные в Pandas, провела EDA и выявила ключевые факторы.",
          "Сравнила Logistic Regression и Random Forest по precision, recall и ROC-AUC."
        ],
        "en": [
          "Cleaned the data in Pandas, ran exploratory analysis and identified the key factors.",
          "Compared Logistic Regression and Random Forest on precision, recall and ROC-AUC."
        ]
      },
      "group": "university",
      "course": {
        "kk": "Машиналық оқытуға кіріспе",
        "ru": "Введение в машинное обучение",
        "en": "Intro to Machine Learning"
      }
    },
    {
      "name": "TaxiClone",
      "stack": [
        "Django",
        "PostgreSQL",
        "Angular",
        "TypeScript"
      ],
      "date": "2026-04",
      "type": {
        "kk": "веб / командалық",
        "ru": "веб / командный",
        "en": "web / team"
      },
      "link": "https://github.com/kerimbi/TaxiClone_WebDev_Project",
      "summary": {
        "kk": "Такси шақыруға арналған толық стекті веб-қосымша (командалық жоба).",
        "ru": "Полностековое веб-приложение для заказа такси (командный проект).",
        "en": "A full-stack taxi-ordering web app built as a team project."
      },
      "points": {
        "kk": [
          "PostgreSQL-де дерекқор сызбасын жобаладым және SQL-мен жұмыс жасадым.",
          "Angular фронтендіне арналған Django REST API әзірледім."
        ],
        "ru": [
          "Спроектировала схему базы данных в PostgreSQL и работала с SQL.",
          "Разработала REST API на Django для фронтенда на Angular."
        ],
        "en": [
          "Designed the PostgreSQL database schema and wrote the SQL.",
          "Built the Django REST API used by the Angular frontend."
        ]
      },
      "group": "university",
      "course": {
        "kk": "Веб-әзірлеу",
        "ru": "Веб-разработка",
        "en": "Web Development"
      }
    }
  ],

  skills: [
    {
      "label": {
        "kk": "Деректер және ML",
        "ru": "Данные и ML",
        "en": "Data & ML"
      },
      "items": [
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Jupyter",
        "EDA",
        "ROC-AUC"
      ]
    },
    {
      "label": {
        "kk": "Бағдарламалау",
        "ru": "Программирование",
        "en": "Programming"
      },
      "items": [
        "Python",
        "SQL",
        "Java",
        "C++",
        "JavaScript",
        "TypeScript",
        "HTML",
        "CSS"
      ]
    },
    {
      "label": {
        "kk": "Құралдар",
        "ru": "Инструменты",
        "en": "Tools"
      },
      "items": [
        "Git",
        "Docker",
        "Django",
        "Angular",
        "PostgreSQL"
      ]
    },
    {
      "label": {
        "kk": "Тілдер",
        "ru": "Языки",
        "en": "Languages"
      },
      "items": [
        {
          "kk": "қазақ — ана тілі",
          "ru": "казахский — родной",
          "en": "Kazakh — native"
        },
        {
          "kk": "орыс — ана тілі",
          "ru": "русский — родной",
          "en": "Russian — native"
        },
        {
          "kk": "ағылшын — B2",
          "ru": "английский — B2",
          "en": "English — B2"
        }
      ]
    }
  ],

  // group: "job" (official work) or "extra" (extracurriculars).
  activity: [
    {
      "date": {
        "kk": "2024 желтоқсан — 2025 мамыр",
        "ru": "дек. 2024 — май 2025",
        "en": "Dec 2024 — May 2025"
      },
      "role": {
        "kk": "Информатика пәнінің менторы",
        "ru": "Ментор по информатике",
        "en": "Informatics Mentor"
      },
      "org": {
        "kk": "Arystan Online Academy",
        "ru": "Arystan Online Academy",
        "en": "Arystan Online Academy"
      },
      "stats": [
        {
          "value": 73,
          "suffix": "+",
          "label": {
            "kk": "сағат онлайн сабақ",
            "ru": "часа онлайн-уроков",
            "en": "hours of live lessons"
          }
        },
        {
          "value": 115,
          "suffix": "",
          "label": {
            "kk": "бейнесабақ пен талдау",
            "ru": "видеоуроков и разборов",
            "en": "videos and homework reviews"
          }
        }
      ],
      "points": {
        "kk": [
          "100+ студентке асинхронды түрде менторлық жасадым.",
          "Сабаққа арналған материалдарды дайындадым.",
          "Интерактивті ойындар әзірледім.",
          "Платформаға 52 тақырып бойынша тесттер қостым."
        ],
        "ru": [
          "Асинхронно менторила 100+ студентов.",
          "Самостоятельно создавала материалы для уроков.",
          "Делала интерактивные игры для занятий.",
          "Добавляла тесты на платформу — по 52 темам."
        ],
        "en": [
          "Mentored 100+ students asynchronously.",
          "Created lesson materials myself.",
          "Built interactive games for the lessons.",
          "Added tests on the platform, covering 52 topics."
        ]
      },
      "group": "job"
    },
    {
      "date": {
        "kk": "2026",
        "ru": "2026",
        "en": "2026"
      },
      "role": {
        "kk": "Жарыстар мен хакатондар",
        "ru": "Соревнования и хакатоны",
        "en": "Competitions & hackathons"
      },
      "org": {
        "kk": "Қатысушы",
        "ru": "Участница",
        "en": "Participant"
      },
      "points": {
        "kk": [
          "nFactorial AI Cup 2026 (жеке ойын жобасы: Google Dino-ның қазақша нұсқасы)",
          "Mastercard Data Quest 2026 (команда лидері, финтех мәселесіне арналған модель)",
          "Halyk CTF 2026 (командамен 20 сағаттық жарыста 7 флаг алдық)",
          "BCC Hub AI Fintech Hackathon 2026 (құжаттармен жұмыс істейтін AI-агент)"
        ],
        "ru": [
          "nFactorial AI Cup 2026 (соло-игровой проект: сделала казахскую версию Google Dino)",
          "Mastercard Data Quest 2026 (тимлид, создала модель для финтех-задачи)",
          "Halyk CTF 2026 (с командой взяли 7 флагов за 20 часов соревнования)",
          "BCC Hub AI Fintech Hackathon 2026 (создала AI-агента для работы с документами)"
        ],
        "en": [
          "nFactorial AI Cup 2026 (Solo Game Project, I made a Qazaqsha Google Dino)",
          "Mastercard Data Quest 2026 (Team Leader, created a model for a fintech problem)",
          "Halyk CTF 2026 (got 7 flags with the team in a 20-hour competition)",
          "BCC Hub AI Fintech Hackathon 2026 (built an AI agent for documents)"
        ]
      },
      "group": "extra"
    },
    {
      "role": {
        "kk": "Волонтер",
        "ru": "Волонтёр",
        "en": "Volunteer"
      },
      "org": {
        "kk": "NASA Space Apps Challenge 2024 және 2025, Алматы",
        "ru": "NASA Space Apps Challenge 2024 и 2025, Алматы",
        "en": "NASA Space Apps Challenge 2024 & 2025, Almaty"
      },
      "points": {
        "kk": [
          "Алматыдағы хост — American Corner.",
          "Контент-мейкер болдым: Reels түсіру және монтаждаумен қатар кәсіби камерамен бейнелер таспаладым"
        ],
        "ru": [
          "Площадка в Алматы — American Corner (хост).",
          "Была контент-мейкером: снимала рилсы и параллельно фотографировала на профессиональную камеру в течение всего хакатона."
        ],
        "en": [
          "Almaty host venue: American Corner.",
          "I was the content maker: shot Reels and, in parallel, took photos on a professional camera throughout the whole hackathon."
        ]
      },
      "group": "extra"
    }
  ],

  // One list per language, so the languages can differ.
  hobbies: {
    "kk": [
      "Кітап оқу",
      "Тамақ әзірлеу",
      "LEGO",
      "Кесте және моншақтан сөмке тігу",
      "Фотография"
    ],
    "ru": [
      "Читаю разные книги",
      "Готовлю",
      "Собираю LEGO",
      "Вышиваю",
      "Делаю сумки из бисера",
      "Фотографирую"
    ],
    "en": [
      "Reading all kinds of books",
      "Cooking",
      "Building LEGO sets",
      "Embroidery",
      "Making beaded bags",
      "Photography"
    ]
  },

  /* Future plans (confirmed by the author, kept intentionally general). */
  plans: [
    {
      "kk": "Деректер талдау және машиналық оқыту саласында тереңірек дамып, статистикалық білімімді нығайту.",
      "ru": "Глубже развиваться в анализе данных и машинном обучении, укрепить базу по статистике.",
      "en": "Go deeper into data analysis and machine learning, building on my statistics foundation."
    },
    {
      "kk": "IT-компанияда тағылымдамадан өту.",
      "ru": "Пройти стажировку в IT-компании.",
      "en": "Complete an internship at a tech company."
    },
    {
      "kk": "Хакатондар мен студенттік AI қауымдастығын дамытуды жалғастыру.",
      "ru": "Продолжать развивать хакатоны и студенческое AI-сообщество.",
      "en": "Keep growing hackathons and the student AI community."
    }
  ]
};
