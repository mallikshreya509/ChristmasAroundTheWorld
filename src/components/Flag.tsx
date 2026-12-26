/** SVG flags, so they also show on Windows (which has no flag emoji). */
import au from 'flag-icons/flags/4x3/au.svg';
import br from 'flag-icons/flags/4x3/br.svg';
import de from 'flag-icons/flags/4x3/de.svg';
import et from 'flag-icons/flags/4x3/et.svg';
import fi from 'flag-icons/flags/4x3/fi.svg';
import gb from 'flag-icons/flags/4x3/gb.svg';
import inFlag from 'flag-icons/flags/4x3/in.svg';
import is from 'flag-icons/flags/4x3/is.svg';
import it from 'flag-icons/flags/4x3/it.svg';
import jp from 'flag-icons/flags/4x3/jp.svg';
import mx from 'flag-icons/flags/4x3/mx.svg';
import ph from 'flag-icons/flags/4x3/ph.svg';
import se from 'flag-icons/flags/4x3/se.svg';
import us from 'flag-icons/flags/4x3/us.svg';
import { CountryTradition } from '../types/christmas';

const FLAGS: Record<string, string> = {
  AU: au, BR: br, DE: de, ET: et, FI: fi, GB: gb, IN: inFlag,
  IS: is, IT: it, JP: jp, MX: mx, PH: ph, SE: se, US: us,
};

export const flagSrc = (country: CountryTradition): string | undefined =>
  FLAGS[country.countryCode];

export function Flag({ country, className = '' }: { country: CountryTradition; className?: string }) {
  const src = FLAGS[country.countryCode];
  if (!src) return <span className={className}>{country.flag}</span>;
  return (
    <img
      src={src}
      alt={`Flag of ${country.countryName}`}
      className={`inline-block aspect-[4/3] rounded-[3px] shadow-md ring-1 ring-white/25 ${className || 'w-7'}`}
    />
  );
}
