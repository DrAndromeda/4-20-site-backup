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
};
