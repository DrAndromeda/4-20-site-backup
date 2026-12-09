import type { Lang } from '../i18n/ui';

/** Original archive photos (public/images/original) with optimized AVIF/WebP siblings in public/images. */
export interface PageImage { file: string; ext: 'jpg' | 'png'; w: number; h: number; alt: Record<Lang, string> }

const trichomes: PageImage = {
  file: 'chto-takoe-tgk', ext: 'jpg', w: 1200, h: 533,
  alt: {
    ru: 'Макрофото соцветия каннабиса, покрытого железистыми трихомами со смолой',
    uk: 'Макрофото суцвіття канабісу, вкритого залозистими трихомами зі смолою',
    en: 'Macro photo of a cannabis flower covered in glandular trichomes (resin glands)',
    es: 'Macrofotografía de una flor de cannabis cubierta de tricomas glandulares (glándulas de resina)',
    he: 'צילום מאקרו של תפרחת קנאביס מכוסה בטריכומים בלוטיים (בלוטות שרף)',
  },
};
const trichomesWide: PageImage = {
  file: 'chto-takoe-tgk-i-kbd', ext: 'jpg', w: 1220, h: 342,
  alt: {
    ru: 'Крупный план листьев каннабиса с трихомами',
    uk: 'Великий план листя канабісу з трихомами',
    en: 'Close-up of cannabis leaves with trichomes',
    es: 'Primer plano de hojas de cannabis con tricomas',
    he: 'תקריב של עלי קנאביס עם טריכומים',
  },
};
const research: PageImage = {
  file: 'le4enie-marihyanoi', ext: 'png', w: 710, h: 473,
  alt: {
    ru: 'Исследователь в белом халате рядом с цветущим растением каннабиса в теплице',
    uk: 'Дослідник у білому халаті поруч із квітучою рослиною канабісу в теплиці',
    en: 'A researcher in a white coat next to a flowering cannabis plant in a greenhouse',
    es: 'Investigador con bata blanca junto a una planta de cannabis en flor en un invernadero',
    he: 'חוקר במעיל לבן ליד צמח קנאביס פורח בחממה',
  },
};
const hash: PageImage = {
  file: 'chto-takoe-gashish', ext: 'jpg', w: 686, h: 417,
  alt: {
    ru: 'Куски гашиша — спрессованной смолы каннабиса',
    uk: 'Шматки гашишу — спресованої смоли канабісу',
    en: 'Pieces of hashish, pressed cannabis resin',
    es: 'Trozos de hachís, resina de cannabis prensada',
    he: 'חתיכות חשיש, שרף קנאביס דחוס',
  },
};
const indoor: PageImage = {
  file: 'kak-virashivat-marihyany', ext: 'png', w: 1147, h: 582,
  alt: {
    ru: 'Помещение для выращивания с рядами светильников над молодыми растениями',
    uk: 'Приміщення для вирощування з рядами світильників над молодими рослинами',
    en: 'An indoor growing room with rows of lights above young plants',
    es: 'Sala de cultivo interior con filas de luminarias sobre plantas jóvenes',
    he: 'חדר גידול סגור עם שורות של גופי תאורה מעל צמחים צעירים',
  },
};
const flower: PageImage = {
  file: 'kak-virastit-avtocvet', ext: 'jpg', w: 1078, h: 470,
  alt: {
    ru: 'Цветущая верхушка растения каннабиса с белыми пестиками и фиолетовыми листьями',
    uk: 'Квітуча верхівка рослини канабісу з білими песточками та фіолетовим листям',
    en: 'Flowering top of a cannabis plant with white pistils and purple-tinged leaves',
    es: 'Cogollo de una planta de cannabis con pistilos blancos y hojas moradas',
    he: 'ראש פורח של צמח קנאביס עם שערות לבנות ועלים בגוון סגול',
  },
};

const plantGeneral: PageImage = {
  file: 'marihyana', ext: 'jpg', w: 483, h: 315,
  alt: {
    ru: 'Растение каннабиса крупным планом',
    uk: 'Рослина канабісу крупним планом',
    en: 'Close-up of a cannabis plant',
    es: 'Primer plano de una planta de cannabis',
    he: 'תקריב של צמח קנאביס',
  },
};
const allAbout: PageImage = {
  file: 'vse-o-marihyane', ext: 'png', w: 500, h: 328,
  alt: {
    ru: 'Все о марихуане: растение каннабиса и связанные темы',
    uk: 'Все про марихуану: рослина канабісу та повʼязані теми',
    en: 'All about marijuana: the cannabis plant and related topics',
    es: 'Todo sobre la marihuana: la planta de cannabis y temas relacionados',
    he: 'הכל על מריחואנה: צמח הקנאביס ונושאים קשורים',
  },
};
const hempAll: PageImage = {
  file: 'все-о-конопле', ext: 'png', w: 400, h: 518,
  alt: {
    ru: 'Конопля: растение, промышленное и медицинское применение',
    uk: 'Коноплі: рослина, промислове та медичне застосування',
    en: 'Hemp: the plant, industrial and medical uses',
    es: 'Cáñamo: la planta y sus usos industriales y médicos',
    he: 'המפ: הצמח, שימושיו התעשייתיים והרפואיים',
  },
};
const smoking: PageImage = {
  file: 'kyrenie-travki', ext: 'jpg', w: 1167, h: 499,
  alt: {
    ru: 'Курение каннабиса: способы употребления и их риски',
    uk: 'Куріння канабісу: способи вживання та їхні ризики',
    en: 'Smoking cannabis: routes of use and their risks',
    es: 'Fumar cannabis: vías de consumo y sus riesgos',
    he: 'עישון קנאביס: דרכי שימוש וסיכוניהן',
  },
};
const smokingAlt: PageImage = {
  file: 'kurenie-travki', ext: 'jpg', w: 433, h: 604,
  alt: {
    ru: 'Курение травки: как THC попадает в организм',
    uk: 'Куріння трави: як THC потрапляє в організм',
    en: 'Smoking weed: how THC enters the body',
    es: 'Fumar marihuana: cómo llega el THC al organismo',
    he: 'עישון גראס: איך THC חודר לגוף',
  },
};
const influence: PageImage = {
  file: 'vlijanie-marihyani', ext: 'jpg', w: 1171, h: 373,
  alt: {
    ru: 'Влияние марихуаны на организм человека',
    uk: 'Вплив марихуани на організм людини',
    en: 'How marijuana affects the human body',
    es: 'Cómo afecta la marihuana al cuerpo humano',
    he: 'כיצד מריחואנה משפיע על גוף האדם',
  },
};
const influenceWide: PageImage = {
  file: 'влияния-марихуаны', ext: 'png', w: 1600, h: 518,
  alt: {
    ru: 'Влияние каннабиса на мозг и тело: основные системы организма',
    uk: 'Вплив канабісу на мозок і тіло: основні системи організму',
    en: 'Effects of cannabis on brain and body: the main body systems',
    es: 'Efectos del cannabis en cerebro y cuerpo: los principales sistemas',
    he: 'השפעות הקנאביס על המוח והגוף: מערכות הגוף העיקריות',
  },
};
const harm: PageImage = {
  file: 'вред-марихуаны', ext: 'png', w: 1167, h: 648,
  alt: {
    ru: 'Вред марихуаны: риски для здоровья и психики',
    uk: 'Шкода марихуани: ризики для здоровʼя та психіки',
    en: 'Harms of marijuana: risks for health and mental health',
    es: 'Daños de la marihuana: riesgos para la salud y la mente',
    he: 'נזקי מריחואנה: סיכונים לבריאות ולנפש',
  },
};
const harmAlt: PageImage = {
  file: 'вред-от-марихуаны', ext: 'png', w: 1167, h: 576,
  alt: {
    ru: 'Вред от марихуаны: нежелательные эффекты и передозировка',
    uk: 'Шкода від марихуани: небажані ефекти та передозування',
    en: 'Harm from marijuana: unwanted effects and overdose',
    es: 'Daño de la marihuana: efectos no deseados y sobredosis',
    he: 'נזקי מריחואנה: תופעות לא רצויות ומנת יתר',
  },
};
const harmPortrait: PageImage = {
  file: 'vred_marihyani', ext: 'png', w: 377, h: 507,
  alt: {
    ru: 'Вред марихуаны: кому каннабис противопоказан',
    uk: 'Шкода марихуани: кому канабіс протипоказаний',
    en: 'Harms of marijuana: who should avoid cannabis',
    es: 'Daños de la marihuana: quién debe evitar el cannabis',
    he: 'נזקי מריחואנה: למי כדאי להימנע מקנאביס',
  },
};
const hempBenefits: PageImage = {
  file: 'польза-конопли-в-хозяйстве', ext: 'png', w: 436, h: 530,
  alt: {
    ru: 'Польза конопли в хозяйстве: волокно, масло и семена',
    uk: 'Користь конопель у господарстві: волокно, олія та насіння',
    en: 'Uses of hemp in the household: fibre, oil and seeds',
    es: 'Usos del cáñamo en el hogar: fibra, aceite y semillas',
    he: 'שימושי ההמפ במשק הבית: סיבים, שמן וזרעים',
  },
};
const lawPlant: PageImage = {
  file: 'zakon-o-virashivanii-marihyani', ext: 'png', w: 595, h: 303,
  alt: {
    ru: 'Закон о выращивании марихуаны: что разрешено',
    uk: 'Закон про вирощування марихуани: що дозволено',
    en: 'Cannabis cultivation law: what is permitted',
    es: 'Ley de cultivo de cannabis: qué está permitido',
    he: 'חוק גידול הקנאביס: מה מותר',
  },
};
const lawPlantAlt: PageImage = {
  file: 'virashivanie_marihyani_zakon', ext: 'png', w: 600, h: 401,
  alt: {
    ru: 'Выращивание марихуаны и закон: ограничения и ответственность',
    uk: 'Вирощування марихуани та закон: обмеження і відповідальність',
    en: 'Growing marijuana and the law: limits and liability',
    es: 'Cultivar marihuana y la ley: límites y responsabilidad',
    he: 'גידול מריחואנה והחוק: מגבלות ואחריות',
  },
};
const makeHash: PageImage = {
  file: 'kak-delayt-gashish', ext: 'jpg', w: 1176, h: 736,
  alt: {
    ru: 'Как делают гашиш: методы получения смолы каннабиса',
    uk: 'Як роблять гашиш: методи отримання смоли канабісу',
    en: 'How hashish is made: methods of obtaining cannabis resin',
    es: 'Cómo se hace el hachís: métodos para obtener resina',
    he: 'איך מכינים חשיש: שיטות לקבלת שרף קנאביס',
  },
};
const hashTypes: PageImage = {
  file: 'vidi-gasisha', ext: 'jpg', w: 1167, h: 564,
  alt: {
    ru: 'Виды гашиша: традиционные и современные формы концентратов',
    uk: 'Види гашишу: традиційні та сучасні форми концентратів',
    en: 'Types of hashish: traditional and modern concentrate forms',
    es: 'Tipos de hachís: formas tradicionales y modernas',
    he: 'סוגי חשיש: צורות מסורתיות ומודרניות של תרכיזים',
  },
};
const sativaIndica: PageImage = {
  file: 'сатива-индика', ext: 'jpg', w: 800, h: 500,
  alt: {
    ru: 'Сатива и индика: два типа растения каннабиса',
    uk: 'Сатива та індику: два типи рослини канабісу',
    en: 'Sativa and indica: the two cannabis plant types',
    es: 'Sativa e índica: los dos tipos de planta de cannabis',
    he: 'סאטיבה ואינדיקה: שני סוגי צמח הקנאביס',
  },
};

/** Language-neutral slug -> image. Pages without an entry render without a figure. */
export const pageImages: Record<string, PageImage> = {
  about: research,
  medical: research,
  'medical/pain': research,
  cannabinoids: trichomes,
  'cannabinoids/thc': trichomes,
  'cannabinoids/thc-vs-cbd': trichomesWide,
  terpenes: trichomes,
  'substances/hashish': hash,
  growing: flower,
  'growing/lifecycle': flower,
  'growing/seeds-and-germination': flower,
  'growing/outdoor': flower,
  'growing/indoor-equipment': indoor,
  'growing/hydroponics': indoor,
  'growing/training-and-pruning': flower,
  'growing/light-cycles-and-photoperiod': indoor,
  'growing/humidity-temperature-and-vpd': indoor,
  'growing/water-quality': flower,
  'growing/organic-and-living-soil': flower,
  'medical/drug-interactions': research,
  'medical/mental-health': research,
  'cannabinoids/endocannabinoid-system': trichomesWide,
  'cannabinoids/thca-and-decarboxylation': trichomes,
  'medical/approved-medicines': research,
  'medical/cannabis-use-disorder': research,
  'medical/pregnancy-and-adolescence': research,
  'terpenes/humulene': trichomes,
  'cannabinoids/cbd': trichomesWide,
  'cannabinoids/cbn': trichomes,
  'cannabinoids/cbg': trichomes,
  'terpenes/limonene': trichomes,
  'terpenes/myrcene': trichomes,
  'terpenes/pinene': trichomes,
  'terpenes/caryophyllene': trichomes,
  'terpenes/linalool': trichomes,
  'growing/harvest-and-curing': flower,
  'medical/health-effects': research,
  strains: flower,
  'strains/autoflowering-and-feminized': flower,
  'growing/grow-tents': indoor,
  'growing/lighting-and-ballasts': indoor,
  'growing/ventilation-and-filtration': indoor,
  'growing/nutrients-and-ph': flower,
  'growing/substrates': flower,
  'growing/irrigation-systems': indoor,
  'growing/pest-and-disease-management': flower,
  'growing/propagation-and-cloning': flower,
  consumption: smoking,
  'consumption/dosing-and-safety': influence,
  'consumption/driving-and-impairment': harmAlt,
  'consumption/edibles-and-delayed-effects': smokingAlt,
  faq: plantGeneral,
  law: lawPlant,
  'law/ukraine': lawPlantAlt,
  legal: hempBenefits,
  sources: allAbout,
  'tools/potency-calculator': trichomesWide,
  substances: influenceWide,
  'substances/synthetic-cannabinoids': harm,
  tools: hempAll,
};
