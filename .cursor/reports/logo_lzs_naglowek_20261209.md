# Większe logo programu i znak LZS w nagłówku

## Zakres

- Klientka nadal uważała znak „Witaj w Klubie” za mały (95×84 px w belce 100 px). `--nav-logo-h` to teraz `clamp(7.5rem, 10vw, 9rem)`, a `--header-h` to ten rozmiar plus 1 rem. Przy oknie około 772 px znak ma 136×120 px i belkę 136 px; przy 1280 px ma 145×128 px i belkę 144 px; poniżej 420 px schodzi do 6 rem (109×96 px), żeby zmieścił się obok hamburgera.
- Obok znaku programu, w `.logo-lockup`, jest okrągłe logo LZS (`assets.logo`, link na lzs.pl). Wysokość to 0,78 wysokości znaku programu (94 px przy 772 px, 100 px przy 1280 px). Domyślnie jest włączone.
- Nad ikoną Facebooka jest granatowy przycisk 52 px z ikoną `FiCode` (`</>`) z react-icons, z czerwoną kreską jak przycisk dostępności. Klik rozwija pasek „Logo LZS” z „Włącz” i „Wyłącz”. Wybór „Wyłącz” zapisuje się w `localStorage` jako `header-lzs-logo` = `0`; „Włącz” usuwa klucz. Escape i klik poza paskiem zamykają menu. Przy otwartej szufladzie mobilnej przycisk znika razem z Facebookiem i paskiem dostępności.
- Facebook i przycisk dostępności zjechały pod nowy przycisk i pod wyższą belkę (`--edge-offset` 12 px, odstęp 8 px). Stopka zostaje przy 4,75 rem. Na FTP nic nie wysłano.

## Sprawdzenie

`npx tsc -b` kończy się kodem 0. Na `http://localhost:5173/`: przy 772 px znak 136×120 px, LZS 94 px, odstęp do menu 20 px, bez poziomego scrolla. „Wyłącz” zdejmuje LZS, „Włącz” go przywraca, Escape i klik w treść zamykają pasek. Przy 1280 px menu jest na środku (przesunięcie 0), panel Start zaczyna się 12 px pod belką 136 px. `#/regulamin/naglowek`: h1 ma top 140 px przy dole belki 136 px. Przy 390 px hamburger (left 332) nie nachodzi na znaki (LZS kończy się na 216 px), a otwarta szuflada chowa przycisk `</>`, Facebooka i panel dostępności.
