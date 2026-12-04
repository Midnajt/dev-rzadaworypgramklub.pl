# Grafiki rzadowyprogramklub.pl

Czytaj ten plik przed dodaniem zdjęcia.

- Oryginały importowane przez Vite: `client/assets/` → eksport w `client/src/config/assets.ts` (import `?url`, zdjęcia treści opcjonalnie `?as=picture` przez vite-imagetools).
- Pliki ze stałym publicznym URL-em (favicon, `og-image.jpg`, pliki weryfikacyjne Google): `client/public/` — Vite kopiuje je 1:1 do `dist/`.
- `og:image` w `client/index.html` wskazuje na `/assets/images/og-image.jpg` (1200×630, JPG poniżej 300 KB, żeby WhatsApp pokazywał podgląd). Po publikacji nie zmieniaj tego URL-a.

| Plik | Użycie |
| --- | --- |
| `public/favicon.ico` | Favicon 48×48 z `custom-assets/logo-lzs-min.png` (dawniej `logo-min.png`) |
| `public/assets/images/favicon-32.png` | Favicon 32×32 z `custom-assets/logo-lzs-min.png` |
| `public/assets/images/icon-192.png` | Ikona 192×192 (Android) z `custom-assets/logo-lzs-min.png` |
| `public/assets/images/apple-touch-icon.png` | Ikona iOS 180×180: logo 152 px na białym tle |
| `public/assets/images/og-image.jpg` | Podgląd linku (Messenger, WhatsApp, Facebook): `custom-assets/murawa-1.jpg` (dawniej `example1.jpg`) przycięte do 1200×630, `-q:v 4` (około 100 KB) |
| `logo-min.png` | Okrągły znak LZS (`assets.logo`), zmniejszony do 192×192. Źródło `custom-assets/logo-lzs-min.png`. Favicony biorą ten sam plik. W stopce stoi przy zdaniu „Operatorem programu jest” i prowadzi na `site.lzs`. W nagłówku jest `program-logo.png` |
| `program-logo.png` | Znak „Witaj w Klubie” (`assets.programLogo`), kopia `custom-assets/rzadowy-program-klub-logo.png` (490×433, RGBA). W nagłówku (wysokość 3,25 rem) i w stopce |
| `msit-logo.png` | Logotyp MSiT (`assets.msitLogo`), źródło `https://www.gov.pl/img/units/msit/05_znak_uproszczony_kolor_biale_tlo.png` (1136×432, RGBA). Link w stopce do `site.msit` |
| `addpattern-logo.png` | Logo AddPattern w stopce (`assets.addPatternLogo`). Źródło `custom-assets/logo-addpattern.png` (dawniej `logo_icon.png`, paleta pal8), zmniejszone do 96×96 z `-vf "format=rgba,scale=96:96" -pix_fmt rgba`, bo bez tego ffmpeg gubi przezroczystość |
| `public/assets/video/hero.mp4` | Film w tle hero. Źródło `custom-assets/pixa_movie.mp4` (4K, 59 s, 395 MB) → 1920 px, 25 fps, H.264, CRF 32, bez audio, potem przycięte do pierwszej połowy (`-t 29.72`). Wynik: 29,7 s, około 3,4 MB. Komenda przycięcia z gotowego `hero.mp4`: `ffmpeg -y -i hero.mp4 -t 29.72 -an -c:v libx264 -preset slow -crf 32 -pix_fmt yuv420p -movflags +faststart hero.mp4` |
| `public/assets/images/hero-poster.jpg` | Obraz zastępczy filmu. Źródło `custom-assets/murawa-1.jpg`, 1920 px, `-q:v 5` (około 200 KB) |
| `banners/*.jpg` | Pas zdjęcia pod nagłówkiem na podstronach (nie na stronie głównej). Źródła z `custom-assets/`, dłuższy bok do 1600 px, `-q:v 4`. Wyjątek: `faq.jpg` ma szerokość 3200 px i `-q:v 2`, bo źródło `taekwondo-1` (2048 px) było miękkie na pełnej szerokości. Przypisanie: `basics` → `pilka-nozna-1`, `regulamin` → `murawa-1`, `do-pobrania` → `gimnastyka-1`, `kontakt` → `zeglarstwo-2`, `faq` → `pilka-nozna-8`, `aktualnosci` → `pilka-nozna-7`, `wyniki-naboru` → `pilka-nozna-6`, `rekord-wnioskow` → `pilka-nozna-2`, `informacja-operatora` → `narty-1`, `komunikat-lzs` → `taekwondo-2`, `start-naboru` → `bmx-1`, `nabor-2026` → `gokart-1`, `nie-znaleziono` → `pilka-nozna-12` |
| `gallery/*.jpg` | Tła kart w sekcji „W jaki sposób kluby wykorzystują nasze środki” oraz zdjęcia czterech kroków w przykładowej sekcji na stronie głównej (piłka nożna, koszykówka, boks, żeglarstwo). Źródła z `custom-assets/`, dłuższy bok do 1200 px, `-q:v 4`. Komenda: `ffmpeg -y -i źródło -vf "scale=1200:1200:force_original_aspect_ratio=decrease" -q:v 4 -update 1 cel.jpg`. Przypisanie: `pilka-nozna` ← `pilka-nozna-1.jpg`, `koszykowka` ← `koszykowka-3.jpg`, `tenis` ← `tenis-1.jpg`, `akrobatyka` ← `gimnastyka-1.jpeg`, `boks` ← `boks-1.jpeg`, `taekwondo` ← `taekwondo-2.jpg`, `zeglarstwo` ← `zeglarstwo-1.jpg`, `narciarstwo` ← `narty-1.jpeg`, `bmx` ← `bmx-2.jpg`, `futsal` ← `futsal-1.jpg` |
| `custom-assets/galeria/` | Oryginały kadrów (nazwy `01.jpg` … `32.*`). Na `#/galeria` idą kopie JPEG max. 1600 px z `client/public/content/gallery/` (`1.jpg` … + `gallery.json`). Baner podstrony nadal z bundla: `12.jpg` (`assets.banners.gallery`) |
| `public/content/` | Treść na FTP: galeria (`gallery/`) i aktualności (`news/` + JSON). Strona wczytuje to w runtime. Instrukcja: `client/public/README.md` → `dist/README.md` |
