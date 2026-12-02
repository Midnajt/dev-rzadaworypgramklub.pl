# Duży znak programu bez paska podglądu

## Zakres

- Klient wybrał wariant Duży. Pasek „Podgląd rozmiaru logo w nagłówku” (Mały / Średni / Duży) zszedł ze strony.
- W `:root` zostało `--nav-logo-h: 5.25rem` i `--header-h: 6.25rem`. `--chrome-h` jest równe `--header-h`, bez `--logo-preview-bar-h`.
- Usunięte: `NavLogoSizePreview.tsx`, `lib/nav-logo-size.ts`, `lib/logo-preview-bar-height.ts` oraz klucze `nav.logoSize*` w `pl.json`. Nagłówek wrócił do `position: fixed`. Klucz `localStorage` `rpk-nav-logo-size` nie jest już czytany.
- Na FTP nic nie wysłano.

## Sprawdzenie

`npx tsc -b` kończy się kodem 0. Na `http://localhost:5174/`: paska nie ma, belka ma 100 px, znak w nagłówku 84×95 px. Mega-menu Start otwiera się pod belką (panel od 112 px). `#/regulamin/naglowek`: `h1` ma top 100 px, równo z dołem belki. Przy 390 px hamburger (left 332) nie nachodzi na znak (right 115), a szuflada zaczyna się na 100 px.

Ostatnie zadania:
Pasek podglądu rozmiaru logo został usunięty, a znak programu zostaje na stałe w wariancie Duży (5,25 rem w belce 6,25 rem). Przełącznik i zapis w localStorage nie biorą już udziału w renderze. Na FTP nic nie poszło.
