export type Celebration3DType =
  | 'tree'
  | 'lantern'
  | 'star'
  | 'bell'
  | 'snowflake'
  | 'sun'
  | 'gift'
  | 'candle'
  | 'aurora';

export type TraditionIconType =
  | 'sparkles'
  | 'tree'
  | 'candle'
  | 'music'
  | 'gift'
  | 'star'
  | 'compass'
  | 'book'
  | 'lantern'
  | 'bell';

export interface TraditionItem {
  icon: TraditionIconType;
  title: string;
  description: string;
}

export interface FestiveFoodItem {
  name: string;
  description: string;
  context: string;
  image: string;
}

export interface CountryTradition {
  id: string;
  countryCode: string;
  countryName: string;
  flag: string;
  region: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  greeting: {
    local: string;
    pronunciation?: string;
    english: string;
  };
  introduction: string;
  heroImage: {
    url: string;
    alt: string;
    location: string;
    edition: string;
  };
  traditions: [TraditionItem, TraditionItem, TraditionItem];
  festiveFoods: FestiveFoodItem[];
  culturalFact: string;
  celebration3D: Celebration3DType;
  dateNote?: string;
}
