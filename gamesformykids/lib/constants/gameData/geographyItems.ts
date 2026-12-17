import type { BaseGameItem } from '@/lib/types/core/base';
import { itemByName } from '@/lib/constants/core';
import { FLAGS_ITEMS } from '@/lib/constants/gameData/flags';

// The three geography modes (retired as duplicates of the flags / capitals / continents games)
// share one country list. Each card is keyed by the country's iso2 code, which is also the
// flag-image id; the country name and flag come from the flags deck.

type Place = Pick<BaseGameItem, 'hebrew' | 'hebrewNikud' | 'english'>;

/**
 * A flags-deck country as a geography card. `overrides` keeps what this game has always shown
 * or spoken differently: the English "UK" / "USA", and its own pointing of India, Turkey and Sweden.
 */
const flagCard = (iso: string, flagName: string, overrides: Partial<BaseGameItem> = {}): BaseGameItem => {
  const { name: _name, color: _color, ...country } = itemByName(FLAGS_ITEMS, flagName);
  return { name: iso, ...country, ...overrides, id: iso };
};

const ASIA: Place = { hebrew: 'אסיה', hebrewNikud: 'אַסְיָה', english: 'Asia' };
const EUROPE: Place = { hebrew: 'אירופה', hebrewNikud: 'אֵירוֹפָּה', english: 'Europe' };
const AMERICAS: Place = { hebrew: 'אמריקה', hebrewNikud: 'אָמֶרִיקָה', english: 'Americas' };
const AFRICA: Place = { hebrew: 'אפריקה', hebrewNikud: 'אַפְרִיקָה', english: 'Africa' };
const OCEANIA: Place = { hebrew: 'אוקיאניה', hebrewNikud: 'אוֹקְיָאנְיָה', english: 'Oceania' };

const COUNTRIES: { flag: BaseGameItem; capital: Place; continent: Place }[] = [
  { flag: flagCard('il', 'israel'), capital: { hebrew: 'ירושלים', hebrewNikud: 'יְרוּשָׁלַיִם', english: 'Jerusalem' }, continent: ASIA },
  { flag: flagCard('fr', 'france'), capital: { hebrew: 'פריז', hebrewNikud: 'פָּרִיז', english: 'Paris' }, continent: EUROPE },
  { flag: flagCard('de', 'germany'), capital: { hebrew: 'ברלין', hebrewNikud: 'בֶּרְלִין', english: 'Berlin' }, continent: EUROPE },
  { flag: flagCard('gb', 'uk', { english: 'UK' }), capital: { hebrew: 'לונדון', hebrewNikud: 'לוֹנְדוֹן', english: 'London' }, continent: EUROPE },
  { flag: flagCard('it', 'italy'), capital: { hebrew: 'רומא', hebrewNikud: 'רוֹמָא', english: 'Rome' }, continent: EUROPE },
  { flag: flagCard('es', 'spain'), capital: { hebrew: 'מדריד', hebrewNikud: 'מַדְרִיד', english: 'Madrid' }, continent: EUROPE },
  { flag: flagCard('us', 'usa', { english: 'USA' }), capital: { hebrew: 'וושינגטון', hebrewNikud: 'ווֹשִׁינְגְטוֹן', english: 'Washington DC' }, continent: AMERICAS },
  { flag: flagCard('br', 'brazil'), capital: { hebrew: 'ברזיליה', hebrewNikud: 'בְּרָזִילְיָה', english: 'Brasilia' }, continent: AMERICAS },
  { flag: flagCard('ar', 'argentina'), capital: { hebrew: 'בואנוס איירס', hebrewNikud: 'בּוּאֵנוֹס אַיְירֶס', english: 'Buenos Aires' }, continent: AMERICAS },
  { flag: flagCard('ca', 'canada'), capital: { hebrew: 'אוטווה', hebrewNikud: 'אוֹטַווָה', english: 'Ottawa' }, continent: AMERICAS },
  { flag: flagCard('mx', 'mexico'), capital: { hebrew: 'מקסיקו סיטי', hebrewNikud: 'מֶקְסִיקוֹ סִיטִי', english: 'Mexico City' }, continent: AMERICAS },
  { flag: flagCard('cn', 'china'), capital: { hebrew: 'בייג\'ינג', hebrewNikud: 'בֵּייגִ\'ינְג', english: 'Beijing' }, continent: ASIA },
  { flag: flagCard('jp', 'japan'), capital: { hebrew: 'טוקיו', hebrewNikud: 'טוֹקְיוֹ', english: 'Tokyo' }, continent: ASIA },
  { flag: flagCard('in', 'india', { hebrewNikud: 'הוֹדוּ' }), capital: { hebrew: 'ניו דלהי', hebrewNikud: 'נְיוּ דֶּלְהִי', english: 'New Delhi' }, continent: ASIA },
  { flag: flagCard('ru', 'russia'), capital: { hebrew: 'מוסקבה', hebrewNikud: 'מוֹסְקְבָה', english: 'Moscow' }, continent: EUROPE },
  { flag: flagCard('au', 'australia'), capital: { hebrew: 'קנברה', hebrewNikud: 'קָנְבֶּרָה', english: 'Canberra' }, continent: OCEANIA },
  { flag: flagCard('eg', 'egypt'), capital: { hebrew: 'קהיר', hebrewNikud: 'קָהִיר', english: 'Cairo' }, continent: AFRICA },
  { flag: flagCard('za', 'south-africa'), capital: { hebrew: 'פרטוריה', hebrewNikud: 'פְּרֶטוֹרְיָה', english: 'Pretoria' }, continent: AFRICA },
  { flag: { name: 'ng', hebrew: 'ניגריה', hebrewNikud: 'נִיגֶרְיָה', english: 'Nigeria', emoji: '🇳🇬', id: 'ng' }, capital: { hebrew: 'אבוג\'ה', hebrewNikud: 'אָבּוּגָ\'ה', english: 'Abuja' }, continent: AFRICA },
  { flag: flagCard('tr', 'turkey', { hebrewNikud: 'טוּרְקִיָה' }), capital: { hebrew: 'אנקרה', hebrewNikud: 'אַנְקָרָה', english: 'Ankara' }, continent: ASIA },
  { flag: flagCard('gr', 'greece'), capital: { hebrew: 'אתונה', hebrewNikud: 'אָתוּנָה', english: 'Athens' }, continent: EUROPE },
  { flag: flagCard('pt', 'portugal'), capital: { hebrew: 'ליסבון', hebrewNikud: 'לִיסְבּוֹן', english: 'Lisbon' }, continent: EUROPE },
  { flag: flagCard('nl', 'netherlands'), capital: { hebrew: 'אמסטרדם', hebrewNikud: 'אַמְסְטֶרְדָּם', english: 'Amsterdam' }, continent: EUROPE },
  { flag: flagCard('se', 'sweden', { hebrewNikud: 'שְׁוֶודְיָה' }), capital: { hebrew: 'שטוקהולם', hebrewNikud: 'שְׁטוֹקְהוֹלְם', english: 'Stockholm' }, continent: EUROPE },
];

// ─── Geography: Flags mode ────────────────────────────────────────────────────
// name = iso2 (unique key), hebrew = country name (answer on card), id = iso2 (flag URL)
export const GEOGRAPHY_FLAGS_ITEMS: BaseGameItem[] = COUNTRIES.map(({ flag }) => flag);

// ─── Geography: Capitals mode ─────────────────────────────────────────────────
// hebrew = capital (answer on card), plural = country Hebrew name (for challenge question)
export const GEOGRAPHY_CAPITALS_ITEMS: BaseGameItem[] = COUNTRIES.map(({ flag, capital }) => ({
  ...flag, ...capital, plural: flag.hebrew,
}));

// ─── Geography: Continents mode ───────────────────────────────────────────────
// hebrew = continent (answer on card), color = continent (for unique-by-continent
// option generation), plural = country Hebrew name (for challenge question)
export const GEOGRAPHY_CONTINENTS_ITEMS: BaseGameItem[] = COUNTRIES.map(({ flag, continent }) => ({
  ...flag, ...continent, color: continent.hebrew, plural: flag.hebrew,
}));
