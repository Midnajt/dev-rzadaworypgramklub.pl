# Folder `content` na FTP (galeria i aktualności)

Galeria i aktualności nie siedzą już w bundlu JS. Po `npm run build` w `dist/content/` są JSON-y i zdjęcia; strona wczytuje je przy starcie (`cache: "no-store"`). Po pierwszym wrzuceniu `dist/` na FTP kolejne treści dodaje się w `public_html/content/` bez Node i bez CRM.

Układ: `content/gallery/` (`1.jpg`…`32.jpg` + `gallery.json`), `content/news/` (`news.json`, `archive.json`, banery `{data}.jpg`). Instrukcja dla informatyka: `dist/README.md` (źródło `client/public/README.md`). Banery FAQ/regulaminu, karuzela na głównej i logotypy zostają w bundlu.

Sprawdzone na `http://localhost:5173/`: 32 zdjęcia z `/content/gallery/`, lightbox, 6 kart + archiwum 2025, artykuł z banerem `/content/news/2026-04-29.jpg`, mega-menu z czterema najnowszymi, 390 px bez poziomego scrolla; dopisanie `33.jpg` i testowego wpisu widać po przeładowaniu, uszkodzony `gallery.json` nie wywala FAQ. Na FTP nic nie poszło.
