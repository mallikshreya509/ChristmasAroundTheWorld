import { useState } from 'react';
import { CountryTradition } from '../types/christmas';
import { PHOTOS, photoUrl } from '../data/story';
import { Flag } from './Flag';

export function Stamp({
  country,
  visited,
  onClick,
  onPreview,
}: {
  country: CountryTradition;
  visited: boolean;
  onClick: () => void;
  onPreview?: () => void;
}) {
  return (
    <button onClick={onClick} onPointerEnter={onPreview} onFocus={onPreview} className="stamp">
      <span className="stamp-paper">
        <img src={photoUrl(PHOTOS[country.id][0].id, true)} alt="" loading="lazy" />
        <span className="stamp-name">
          <Flag country={country} className="w-5" />
          {country.countryName}
        </span>
      </span>
      {visited && <span className="postmark">visited</span>}
    </button>
  );
}

/** A big postcard that previews whichever stamp you point at, beside the stamp album. */
export function StampAlbum({
  countries,
  visited,
  onSelect,
}: {
  countries: CountryTradition[];
  visited: Set<string>;
  onSelect: (c: CountryTradition) => void;
}) {
  const [preview, setPreview] = useState(countries[0]);
  const photo = PHOTOS[preview.id][0];
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="postcard hidden lg:sticky lg:top-24 lg:block">
        <img key={photo.id} src={photoUrl(photo.id)} alt={photo.alt} />
        <div className="p-5">
          <p className="font-hand text-3xl text-[var(--red)]">{preview.greeting.local}</p>
          <p className="mt-2 text-[15px] leading-relaxed">{preview.introduction}</p>
          <button onClick={() => onSelect(preview)} className="btn btn-red mt-4">
            Visit {preview.countryName}
          </button>
        </div>
      </div>
      <div className="stamp-album">
        {countries.map((c) => (
          <Stamp
            key={c.id}
            country={c}
            visited={visited.has(c.id)}
            onPreview={() => setPreview(c)}
            onClick={() => onSelect(c)}
          />
        ))}
      </div>
    </div>
  );
}
