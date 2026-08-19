import { CelestialObject } from '../types';

const svgToDataUrl = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;

// Procedural SVG Avatars for Alien Races
export const RACE_AVATARS = {
  esler: svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
    <defs>
      <radialGradient id="eslerGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#1e3a8a" stop-opacity="0.3"/>
      </radialGradient>
      <linearGradient id="skin" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#e0f2fe"/>
        <stop offset="50%" stop-color="#93c5fd"/>
        <stop offset="100%" stop-color="#3b82f6"/>
      </linearGradient>
    </defs>
    <circle cx="100" cy="100" r="95" fill="#090d16" stroke="#38bdf8" stroke-width="3"/>
    <circle cx="100" cy="100" r="85" fill="url(#eslerGlow)"/>
    <path d="M75 160 L125 160 L120 120 L80 120 Z" fill="url(#skin)"/>
    <ellipse cx="100" cy="90" rx="42" ry="55" fill="url(#skin)"/>
    <ellipse cx="80" cy="85" rx="14" ry="9" fill="#0284c7" transform="rotate(-8 80 85)"/>
    <ellipse cx="80" cy="85" rx="9" ry="5" fill="#38bdf8" transform="rotate(-8 80 85)"/>
    <circle cx="82" cy="83" r="3" fill="#ffffff"/>
    <ellipse cx="120" cy="85" rx="14" ry="9" fill="#0284c7" transform="rotate(8 120 85)"/>
    <ellipse cx="120" cy="85" rx="9" ry="5" fill="#38bdf8" transform="rotate(8 120 85)"/>
    <circle cx="118" cy="83" r="3" fill="#ffffff"/>
    <path d="M100 60 L100 115" stroke="#38bdf8" stroke-width="1.5" opacity="0.6"/>
    <path d="M88 125 Q100 130 112 125" stroke="#0369a1" stroke-width="2" fill="none"/>
    <circle cx="100" cy="45" r="4" fill="#38bdf8"/>
    <path d="M70 55 Q100 40 130 55" stroke="#67e8f9" stroke-width="1.5" fill="none"/>
  </svg>`),

  disnit: svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
    <defs>
      <radialGradient id="aquaGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="#042f2e" stop-opacity="0.4"/>
      </radialGradient>
      <linearGradient id="aquaSkin" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#99f6e4"/>
        <stop offset="50%" stop-color="#14b8a6"/>
        <stop offset="100%" stop-color="#0f766e"/>
      </linearGradient>
    </defs>
    <circle cx="100" cy="100" r="95" fill="#031317" stroke="#2dd4bf" stroke-width="3"/>
    <circle cx="100" cy="100" r="85" fill="url(#aquaGlow)"/>
    <path d="M60 90 Q100 40 140 90 Q135 145 100 155 Q65 145 60 90 Z" fill="url(#aquaSkin)"/>
    <path d="M55 95 Q65 105 55 115" stroke="#5eead4" stroke-width="3" fill="none"/>
    <path d="M145 95 Q135 105 145 115" stroke="#5eead4" stroke-width="3" fill="none"/>
    <ellipse cx="78" cy="86" rx="16" ry="12" fill="#042f2e"/>
    <ellipse cx="78" cy="86" rx="12" ry="8" fill="#10b981"/>
    <circle cx="76" cy="84" r="4" fill="#a7f3d0"/>
    <ellipse cx="122" cy="86" rx="16" ry="12" fill="#042f2e"/>
    <ellipse cx="122" cy="86" rx="12" ry="8" fill="#10b981"/>
    <circle cx="124" cy="84" r="4" fill="#a7f3d0"/>
    <path d="M100 65 L100 80" stroke="#5eead4" stroke-width="2"/>
    <circle cx="100" cy="65" r="3" fill="#a7f3d0"/>
    <path d="M85 130 Q100 135 115 130" stroke="#0d9488" stroke-width="2.5" fill="none"/>
  </svg>`),

  tumesout: svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
    <defs>
      <radialGradient id="tumesGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.85"/>
        <stop offset="100%" stop-color="#451a03" stop-opacity="0.3"/>
      </radialGradient>
      <linearGradient id="tumesSkin" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="50%" stop-color="#d97706"/>
        <stop offset="100%" stop-color="#78350f"/>
      </linearGradient>
    </defs>
    <circle cx="100" cy="100" r="95" fill="#160e05" stroke="#f59e0b" stroke-width="3"/>
    <circle cx="100" cy="100" r="85" fill="url(#tumesGlow)"/>
    <path d="M58 85 Q100 30 142 85 Q135 145 100 160 Q65 145 58 85 Z" fill="url(#tumesSkin)"/>
    <polygon points="100,55 106,65 100,75 94,65" fill="#fde047" stroke="#b45309" stroke-width="1.5"/>
    <circle cx="100" cy="65" r="2.5" fill="#ffffff"/>
    <ellipse cx="76" cy="95" rx="13" ry="8" fill="#78350f" transform="rotate(-5 76 95)"/>
    <ellipse cx="76" cy="95" rx="8" ry="4" fill="#f59e0b" transform="rotate(-5 76 95)"/>
    <ellipse cx="124" cy="95" rx="13" ry="8" fill="#78350f" transform="rotate(5 124 95)"/>
    <ellipse cx="124" cy="95" rx="8" ry="4" fill="#f59e0b" transform="rotate(5 124 95)"/>
    <path d="M85 45 L115 45 M90 40 L110 40" stroke="#fde68a" stroke-width="1.5" opacity="0.8"/>
  </svg>`),

  burkhad: svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
    <defs>
      <radialGradient id="burkGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#f472b6" stop-opacity="0.9"/>
        <stop offset="60%" stop-color="#c084fc" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#3b0764" stop-opacity="0.3"/>
      </radialGradient>
      <linearGradient id="etherealSkin" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="40%" stop-color="#f5d0fe"/>
        <stop offset="80%" stop-color="#c084fc"/>
        <stop offset="100%" stop-color="#7e22ce"/>
      </linearGradient>
    </defs>
    <circle cx="100" cy="100" r="95" fill="#11091e" stroke="#e879f9" stroke-width="3"/>
    <circle cx="100" cy="100" r="85" fill="url(#burkGlow)"/>
    <circle cx="100" cy="85" r="48" fill="none" stroke="#f0abfc" stroke-width="2" stroke-dasharray="6,4" opacity="0.8"/>
    <ellipse cx="100" cy="90" rx="38" ry="50" fill="url(#etherealSkin)"/>
    <ellipse cx="82" cy="86" rx="12" ry="7" fill="#4a044e" transform="rotate(-6 82 86)"/>
    <ellipse cx="82" cy="86" rx="8" ry="4" fill="#f472b6" transform="rotate(-6 82 86)"/>
    <circle cx="80" cy="85" r="2.5" fill="#ffffff"/>
    <ellipse cx="118" cy="86" rx="12" ry="7" fill="#4a044e" transform="rotate(6 118 86)"/>
    <ellipse cx="118" cy="86" rx="8" ry="4" fill="#f472b6" transform="rotate(6 118 86)"/>
    <circle cx="120" cy="85" r="2.5" fill="#ffffff"/>
    <circle cx="100" cy="60" r="3" fill="#fdf4ff"/>
    <path d="M100 48 L100 72" stroke="#ffffff" stroke-width="1.5" opacity="0.7"/>
    <path d="M88 60 L112 60" stroke="#ffffff" stroke-width="1.5" opacity="0.7"/>
  </svg>`),

  base18: svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
    <defs>
      <radialGradient id="baseGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#34d399" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#064e3b" stop-opacity="0.4"/>
      </radialGradient>
      <linearGradient id="medicArmor" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f0fdf4"/>
        <stop offset="50%" stop-color="#86efac"/>
        <stop offset="100%" stop-color="#15803d"/>
      </linearGradient>
    </defs>
    <circle cx="100" cy="100" r="95" fill="#021f17" stroke="#10b981" stroke-width="3"/>
    <circle cx="100" cy="100" r="85" fill="url(#baseGlow)"/>
    <path d="M62 90 Q100 45 138 90 Q130 145 100 152 Q70 145 62 90 Z" fill="url(#medicArmor)"/>
    <path d="M70 82 Q100 75 130 82 L126 100 Q100 95 74 100 Z" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
    <line x1="75" y1="90" x2="125" y2="90" stroke="#4ade80" stroke-width="1.5" stroke-dasharray="4,2"/>
    <polygon points="100,56 103,63 110,63 105,68 107,75 100,71 93,75 95,68 90,63 97,63" fill="#22c55e"/>
    <path d="M85 125 Q100 130 115 125" stroke="#14532d" stroke-width="2" fill="none"/>
  </svg>`),
};

export const CELESTIAL_OBJECTS: CelestialObject[] = [
  {
    id: 'planet-esler',
    name: 'Esler',
    russianName: 'Планета Эслер',
    type: 'planet',
    constellation: 'Волопас (Bootes)',
    distanceFromEarth: '36 световых лет от Солнца',
    distanceLightYears: 36,
    alliance: 'Межзвездный Союз',
    status: 'Активный участник программы контактов',
    specialFeatures: [
      'Астральные и физические контакты с Землей',
      'Исследования биологии гуманоидов',
      'Кураторство над земной эволюцией',
      'Атмосфера с мягким изумрудно-фиолетовым свечением',
    ],
    race: {
      name: 'Эслеровцы',
      type: 'Гуманоидная высокотехнологичная раса',
      description:
        'Высокоразвитая гуманоидная цивилизация, глубоко понимающая тонкие биоэнергетические структуры и физиологию. Участвуют в курировании земных процессов и ведут прямой телепатический и физический диалог.',
      image: RACE_AVATARS.esler,
      traits: ['Телепатическая связь', 'Ксенобиологическая инженерия', 'Тонкоматериальное сканирование'],
      techLevel: 'Тип II по шкале Кардашёва (Тонкоэнергетический синтез)',
    },
    representative: {
      name: 'МидгасКаус',
      role: 'Ксенобиолог, куратор и ведущий специалист по контактам с Землей',
      location: 'Базируется на подземной станции (север Московской области, Земля)',
      specialization: 'Биология землян, настройка астральных мостов, вибрационная адаптация',
      notes: 'Ведет активный диалог с контактерами, передает знания об устройстве мироздания и строении тонких тел.',
    },
    historicalRole:
      'Ведущая цивилизация сектора Волопаса. На протяжении веков ведет мониторинг психоэмоционального поля землян и предотвращает глобальные биогенные катастрофы.',
    activities: 'Астральные и физические контакты, исследование биологии и кураторство Земли.',
    
    // 3D Parameters
    orbitRadius: 28,
    orbitSpeed: 0.008,
    size: 2.2,
    color: '#60a5fa',
    emissiveColor: '#1e3a8a',
    glowColor: '#38bdf8',
    hasAtmosphere: true,
    atmosphereColor: '#38bdf8',
    hasRings: false,
    texturePattern: 'terrestrial',
    rotationSpeed: 0.015,
    tiltAngle: 0.2,
  },
  {
    id: 'planet-disnit',
    name: 'Disnit',
    russianName: 'Планета Диснит',
    type: 'planet',
    constellation: 'Орел (Aquila)',
    distanceFromEarth: '110 световых лет от Земли',
    distanceLightYears: 110,
    alliance: 'Межзвездный Союз / Галактический Союз',
    status: 'Входит в Галактический Союз',
    specialFeatures: [
      'Полностью покрыта океанами с гигантскими подводными мегаполисами',
      'Высокоразвитое производство биороботов и синтетических организмов',
      'Биолюминесцентные глубоководные энергетические кристаллы',
      'Станция на обратной стороне Луны',
    ],
    race: {
      name: 'Диснитцы',
      type: 'Водная / Амфибийная цивилизация',
      description:
        'Раса амфибийного происхождения. Живут в глубоководных купольных мегаполисах под колоссальным гидростатическим давлением. Мастера биоробототехники и адаптивной органики.',
      image: RACE_AVATARS.disnit,
      traits: ['Амфибийная физиология', 'Синтез биороботов', 'Глубоководная крио-архитектура'],
      techLevel: 'Тип II (Биороботизированные водные миры)',
    },
    representative: {
      name: 'Сен Тит',
      role: 'Ведущий биолог и координатор лунных программ',
      location: 'Научно-исследовательская база на обратной стороне Луны',
      specialization: 'Создание автономных биороботов, мониторинг гидросферы планет',
      notes: 'Руководит исследовательской станцией на Луне, анализирует пробы воды и биологические образцы.',
    },
    bases: ['Научно-исследовательская база на обратной стороне Луны (Сектор Дальнего Полюса)'],
    historicalRole:
      'Один из главных поставщиков автоматических биороботов и защитных систем для дальних миссий Межзвездного Союза.',
    activities: 'Исследования океанических глубин, разработка биологических интерфейсов, координация лунных баз.',

    // 3D Parameters
    orbitRadius: 42,
    orbitSpeed: 0.0055,
    size: 2.8,
    color: '#0d9488',
    emissiveColor: '#042f2e',
    glowColor: '#2dd4bf',
    hasAtmosphere: true,
    atmosphereColor: '#14b8a6',
    hasRings: true,
    ringInnerRadius: 3.4,
    ringOuterRadius: 4.8,
    ringColor: '#2dd4bf',
    texturePattern: 'aquatic',
    rotationSpeed: 0.012,
    tiltAngle: 0.35,
  },
  {
    id: 'planet-tumesout',
    name: 'Tumesout',
    russianName: 'Планета Тумесоут',
    type: 'planet',
    constellation: 'Центральный кластер Ориона/Лиры',
    distanceFromEarth: 'Древний сектор основания (~240 св. лет)',
    distanceLightYears: 240,
    alliance: 'Межзвездный Союз (Основатель)',
    status: 'Одна из 5 цивилизаций-основателей первоначального Межзвездного Союза',
    specialFeatures: [
      'Основатели Союза (15 миллионов лет назад)',
      'Открыли Землю 5 миллионов лет назад',
      'Авторы эпохального генетического эксперимента по созданию человека',
      'Гибридизация гетто-кода приматов с генами бурхадцев, селбетовцев и тумесоутцев',
    ],
    race: {
      name: 'Тумесоутцы',
      type: 'Древняя раса генетиков-созидателей',
      description:
        'Одна из старейших цивилизаций в нашей ветви Галактики. Величайшие мастера генетического кода, стоявшие у истоков зарождения разумной жизни на тысячах планет.',
      image: RACE_AVATARS.tumesout,
      traits: ['Генетическая инженерия космоса', 'Архивация галактической хроники', 'Транс-эволюционный дизайн'],
      techLevel: 'Тип II+ (Древняя пра-цивилизация)',
    },
    representative: {
      name: 'Тиар',
      role: 'Главный историк, исследователь хроник сотворения миров',
      location: 'Академия Хроник Тумесоута / Экспедиционные корабли Союза',
      specialization: 'Галактическая история, реконструкция прото-геномов, хроно-археология',
      notes: 'Хранит полные архивы экспедиции на Землю 5 млн лет назад и записи этапов гибридизации человеческого генома.',
    },
    historicalRole:
      'Создали Межзвездный Союз 15 млн лет назад вместе с Бурхадом и другими пра-расами. Открыли Землю 5 млн лет назад и провели гибридизацию с генами приматов, бурхадцев, селбетовцев и тумесоутцев.',
    activities: 'Хранение галактических хроник, мониторинг генетической целостности земного человечества.',

    // 3D Parameters
    orbitRadius: 58,
    orbitSpeed: 0.004,
    size: 3.4,
    color: '#d97706',
    emissiveColor: '#78350f',
    glowColor: '#fbbf24',
    hasAtmosphere: true,
    atmosphereColor: '#f59e0b',
    hasRings: false,
    texturePattern: 'desert_tech',
    rotationSpeed: 0.009,
    tiltAngle: 0.12,
  },
  {
    id: 'planet-burkhad',
    name: 'Burkhad',
    russianName: 'Планета Бурхад',
    type: 'planet',
    constellation: 'Лебедь (Cygnus)',
    distanceFromEarth: 'Столичный сектор Лебедя (~70 св. лет)',
    distanceLightYears: 70,
    alliance: 'Межзвездный Союз (Столица)',
    status: 'Столица Межзвездного Союза, один из основателей Союза (15 млн лет назад)',
    specialFeatures: [
      'Столица и Верховный Совет Межзвездного Союза',
      'Долгое время не строили космических кораблей, развивая астральные путешествия',
      'Кристаллическая световая архитектура',
      'Фокус на духовном совершенствовании и гармонии вибраций',
    ],
    race: {
      name: 'Бурхадцы',
      type: 'Высокодуховная световая цивилизация',
      description:
        'Светлая высокочастотная цивилизация, стоящая во главе Межзвездного Союза. Достигли абсолютного мастерства в управлении тонкими энергиями и астральном перемещении сознания по Вселенной.',
      image: RACE_AVATARS.burkhad,
      traits: ['Мгновенные астральные перемещения', 'Энергетическая гармонизация', 'Кристаллический резонанс'],
      techLevel: 'Тип II-III (Духовно-энергетический абсолют)',
    },
    representative: {
      name: 'Раом Тийан',
      role: 'Специалист по энергетическим взаимодействиям и куратор контактов с землянами',
      location: 'Центральный Храм Энергий Бурхада / Межзвездный Совет',
      specialization: 'Энергетическая защита, передача духовных учений, гармонизация тонких полей',
      notes: 'Осуществляет кураторство контактов с человечеством, передает принципы духовной эволюции и законы Вселенной.',
    },
    historicalRole:
      'Сооснователь Союза 15 млн лет назад. Духовный и политический центр Межзвездного Союза. Передали часть своего светового генома для формирования высших центров сознания человека.',
    activities: 'Курирование Совета Союза, подготовка Земли к официальному вступлению в Союз, обучение контактеров.',

    // 3D Parameters
    orbitRadius: 76,
    orbitSpeed: 0.0028,
    size: 3.6,
    color: '#e879f9',
    emissiveColor: '#581c87',
    glowColor: '#f0abfc',
    hasAtmosphere: true,
    atmosphereColor: '#c084fc',
    hasRings: true,
    ringInnerRadius: 4.5,
    ringOuterRadius: 6.8,
    ringColor: '#e879f9',
    texturePattern: 'crystal_ethereal',
    rotationSpeed: 0.008,
    tiltAngle: 0.4,
  },
  {
    id: 'base-moon-18',
    name: 'Base #18 (Moon)',
    russianName: 'База №18 (Луна)',
    type: 'base',
    constellation: 'Околоземное пространство (Луна)',
    distanceFromEarth: '384 400 км от Земли (Спутник Луна)',
    distanceLightYears: 0.00000004,
    alliance: 'Межзвездный Союз',
    status: 'Действующая подповерхностная база и исследовательский госпиталь',
    specialFeatures: [
      'Гигантская пещера высотой 20 метров, размером с 5 футбольных полей',
      'Искусственная атмосфера, прохладный воздух, запах как в каменном погребе',
      'Ослабленная гравитация для комфорта различных рас Союза',
      'Центр медицинского сканирования и установки эфирных чипов-маяков',
    ],
    race: {
      name: 'Межрасовый корпус Союза',
      type: 'Дараальцы, Эслеровцы, Диснитцы и медицинские исследователи',
      description:
        'Специализированный контингент врачей, физиологов и инженеров Союза, обслуживающий подземную базу №18 на естественном спутнике Земли.',
      image: RACE_AVATARS.base18,
      traits: ['Нейрочипирование и диагностика', 'Адаптационная медицина', 'Подповерхностная маскировка'],
      techLevel: 'Межзвездный медицинский модуль',
    },
    representative: {
      name: 'Пержитон (Дараалец)',
      role: 'Главный врач-диагност и ведущий исследователь базы №18',
      location: 'Сектор B-4, Подповерхностная база №18, Луна',
      specialization: 'Нейро-имплантация, биорезонансная коррекция, установка защитных биочипов',
      notes: 'Проводит процедуры сканирования землян, находящихся на борту, на теплых мягких столах овальных комнат.',
    },
    characteristics:
      'Гигантская пещера высотой 20 метров, размером с 5 футбольных полей. Запах как в погребе, искусственная атмосфера, прохладно, ослабленная гравитация.',
    architecture:
      'Извилистые каменные коридоры, квадратные коричневые двери (опускаются вертикально в пол), овальные зеленые комнаты с теплыми мягкими столами для установки чипов.',
    contingent: 'Врачи (например, дараалец Пержитон) и исследователи.',
    historicalRole:
      'Ключевой перевалочный пункт и медицинский госпиталь для деликатной работы с земными контактерами без нарушения плотности земной ноосферы.',
    activities: 'Медицинская диагностика, установка энерго-чипов, мониторинг околоземного пространства.',
    isSubsurfaceBase: true,

    // 3D Parameters
    orbitRadius: 16,
    orbitSpeed: 0.018,
    size: 1.4,
    color: '#94a3b8',
    emissiveColor: '#0f172a',
    glowColor: '#34d399',
    hasAtmosphere: false,
    atmosphereColor: '#10b981',
    hasRings: false,
    texturePattern: 'lunar_base',
    rotationSpeed: 0.005,
    tiltAngle: 0.05,
  },
];
