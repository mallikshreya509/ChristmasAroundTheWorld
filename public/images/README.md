# Custom Christmas Photos

Drop your favorite photos into this folder (`public/images/`) and reference them in `src/data/countries.json` using `/images/<filename>`.

Example folder layout:
- `public/images/germany-hero.jpg` -> `"url": "/images/germany-hero.jpg"`
- `public/images/germany-stollen.jpg` -> `"image": "/images/germany-stollen.jpg"`
- `public/images/japan-illuminations.jpg` -> `"url": "/images/japan-illuminations.jpg"`
- `public/images/india-christmas.jpg` -> `"url": "/images/india-christmas.jpg"`

Vite serves everything inside `public/` directly from `/`, so local photos load instantly with zero broken external links!

## Storybook photos and captions
The site loads resized copies from `public/images/web/` (`name.webp` and `name-sm.webp`).
To add a photo, put both sizes there (about 1400px and 560px wide) and add a caption for it in `src/data/story.ts`.
Food photos are listed in `FOOD_PHOTOS` in `src/components/CountryPanel.tsx`.
