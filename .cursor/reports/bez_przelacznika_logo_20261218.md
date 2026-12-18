# Bez przełącznika logo — 18.12.2026

Boczny przycisk `</>` i panel „Logo LZS” (Włącz / Wyłącz) zeszły ze strony. Okrągłe logo LZS zostaje na stałe w pigułce nagłówka, obok „Zaloguj się” na desktopie i przy hamburgerze na telefonie. Zapis `header-lzs-logo` w localStorage nic już nie zmienia. Pakiet `react-icons` zszedł, bo ikona `</>` była jego jedynym użyciem.

Facebook wszedł na miejsce przycisku, a przycisk dostępności jest jeden rząd niżej, z tym samym odstępem 8 px. Otwarta szuflada mobilna nadal chowa obie ikony. Panel dostępności otwiera się jak wcześniej, a Facebook zostaje przy prawej krawędzi.

Sprawdzone na `http://127.0.0.1:5173/`. Przy 1280 px nie ma przycisku ani napisu „Logo LZS”, znak LZS ma 85×85 px, Facebook top 137 i 52 px, dostępność top 197. Przy otwartym panelu Facebook zostaje na right 0, a przycisk zjeżdża w lewo. Przy 390 px LZS ma 64×64 px i kończy się 15 px przed hamburgerem, Facebook top 110, szerokość strony równa się oknu, a otwarta szuflada chowa pasek. Na FTP nic nie poszło.
