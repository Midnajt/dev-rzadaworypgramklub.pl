# Logo 85% i bez archiwum — 18.12.2026

Z panelu przycisku `</>` zszedł rząd „Rozmiar”. Znak programu i okrągłe logo LZS w nagłówku biorą `--nav-logo-scale: 0.85`, więc belka maleje razem z nimi. Zapis `header-logo-scale` w localStorage nic już nie zmienia. Stopka zostaje przy 4,75 rem (3,25 rem poniżej 761 px).

Z `#/aktualnosci` zeszła sekcja tytułów z 2025, razem z plikiem `content/news/archive.json`, pozycją „Archiwum” w mega-menu i w szufladzie oraz kotwicą w `parseHash`. Zostaje sześć artykułów 2026. Adres `#/aktualnosci/archiwum` otwiera 404. Lead mówi o komunikatach edycji 2026. Instrukcja w `client/public/README.md` nie opisuje już `archive.json`.

Sprawdzone na `http://127.0.0.1:5173/`. Przy 1280 px znak programu ma 123×109 px, belka 125 px, LZS 85×85 px, stopka 76 px; panel ma tylko „Logo LZS”, „Włącz” i „Wyłącz”; mega-menu ma „Wszystkie wpisy” i cztery tytuły; lista ma sześć kart, bez nagłówka „Archiwum”; artykuł wyników się otwiera; stary adres archiwum to „Nie znaleziono strony”. Przy 390 px znak ma 92×82 px, belka 98 px, LZS kończy się 15 px przed hamburgerem, stopka ma 52 px, szuflada nie ma „Archiwum”, szerokość strony równa się oknu. Na FTP nic nie poszło.
