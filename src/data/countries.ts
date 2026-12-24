import rawCountries from './countries.json';
import { CountryTradition } from '../types/christmas';

export const COUNTRIES: CountryTradition[] = rawCountries as CountryTradition[];

export const FEATURED_COUNTRY_IDS = [
  'germany',
  'japan',
  'india',
  'mexico',
  'finland',
  'iceland',
];
