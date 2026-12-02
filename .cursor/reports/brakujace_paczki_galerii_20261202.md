# Brakujące paczki galerii

## Zakres

- W `package.json` i `package-lock.json` były `react-photo-album@3.6.2` i `yet-another-react-lightbox@3.33.1`, ale katalogów nie było w `node_modules`.
- Stąd odznaka błędów przy `client/src/components/pages/GalleryPage.tsx` i czerwone kropki w drzewie: TypeScript nie rozwiązywał importów albumu, lightboxa i ich arkuszy CSS oraz typu `Photo` w `client/src/content/gallery.ts`.
- `npm install` dodał te dwie paczki. `package.json` i lockfile bez zmian. Kodu źródłowego nie ruszano. Na FTP nic nie wysłano.

## Sprawdzenie

`npx tsc -b --pretty false` kończy się kodem 0. `npm run dev` (Vite 8.3.8) jest gotowy na `http://localhost:5173/`. Widok `#/galeria` ma nagłówek „Galeria” i 32 zdjęcia; pierwsze kadry ładują się z `@imagetools` przy szerokości 1600 px, reszta czeka na `loading="lazy"`.

Ostatnie zadania:
Czerwone podkreślenia znikają po `npm install`, bo brakowało tylko dwóch paczek galerii w `node_modules`. Typy i serwer deweloperski przechodzą bez poprawki w `GalleryPage.tsx`. Na FTP nic nie poszło.
