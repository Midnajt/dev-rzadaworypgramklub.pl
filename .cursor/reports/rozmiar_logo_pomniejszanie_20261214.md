# Pomniejszanie znaków w nagłówku

## Zakres

- Rząd „Rozmiar” w panelu przełącznika logo ma przyciski 100%, 95%, 90% i 85%. 100% to dotychczasowy rozmiar znaku programu i okrągłego logo LZS. Kolejne mnożą `--nav-logo-h` przez 0,95, 0,9 i 0,85, więc oba znaki i belka maleją razem. Stopka zostaje bez zmian.
- Wybór nadal zapisuje się w `localStorage` jako `header-logo-scale` (`1`, `2` albo `3`). Przycisk 100% usuwa klucz. „Włącz” i „Wyłącz” przy logo LZS działają niezależnie od rozmiaru.
- Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5173/` przy oknie 1229 px: 100% daje znak 139×123 px i LZS 96×96 px (belka 139 px); 95% — 132×117 i 91×91, belka 133 px; 90% — 125×111 i 86×86, belka 127 px; 85% — 118×105 i 82×82, belka 121 px. Stopka zostaje przy 86×76 px. Przy 390 px i 85% znak ma 92×82 px, LZS 64×64 px i kończy się 16 px przed hamburgerem (left 332), przyciski mieszczą się w panelu 280 px, bez poziomego scrolla. „Wyłącz” zdejmuje LZS i zostawia znak programu w 85%. Na `#/regulamin` padding treści ma tyle samo pikseli co belka (97,6 px przy 390 px i 85%). Po teście rozmiar wrócił na 100%, a logo LZS jest włączone.
