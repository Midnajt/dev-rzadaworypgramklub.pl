# Rozmiar znaków w nagłówku

## Zakres

- W panelu przełącznika logo (przycisk `</>` nad ikoną Facebooka) doszedł drugi rząd „Rozmiar” z czterema przyciskami: 100%, 105%, 110% i 115%. 100% to dotychczasowy rozmiar znaku programu i okrągłego logo LZS. Kolejne mnożą `--nav-logo-h` przez 1,05, 1,1 i 1,15, więc oba znaki i belka rosną razem. Stopka zostaje przy 4,75 rem (3,25 rem poniżej 761 px).
- Wybór zapisuje się w `localStorage` jako `header-logo-scale` (`1`, `2` albo `3`). Przycisk 100% usuwa klucz. „Włącz” i „Wyłącz” przy logo LZS działają niezależnie od rozmiaru.
- Otwarty panel ma dwa rzędy po 52 px. Facebook i przycisk dostępności zjeżdżają wtedy o 52 px, z odstępem 8 px pod panelem. Na FTP nic nie wysłano.

## Sprawdzenie

`npx tsc -b` kończy się kodem 0. Na `http://localhost:5173/` przy oknie 1185 px: 100% daje znak 136×120 px i LZS 94×94 px (belka 136 px); 105% — 143×126 i 98×98; 110% — 149×132 i 103×103; 115% — 156×138 i 108×108, belka 154 px, 127 px odstępu do menu Start. Przy 390 px i 115% znak ma 125×110 px, LZS kończy się 89 px przed hamburgerem, przyciski mieszczą się w panelu 280 px, bez poziomego scrolla. „Wyłącz” zdejmuje LZS i zostawia znak programu w 115%. Po odświeżeniu 115% zostaje. Na `#/regulamin` padding treści ma tyle samo pikseli co belka. Po teście rozmiar wrócił na 100%.
