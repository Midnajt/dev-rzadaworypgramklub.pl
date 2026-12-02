# Logo MSiT w stopce i podgląd rozmiaru w nagłówku

## Zakres

- Pobrano oficjalny logotyp z `https://www.gov.pl/img/units/msit/05_znak_uproszczony_kolor_biale_tlo.png` do `client/assets/msit-logo.png` (1136×432).
- Stopka: link do `site.msit` z logotypem na białej płycie (`site-footer__msit`).
- Nad belką: pasek `NavLogoSizePreview` z przyciskami Mały (3,25 rem / belka 4,75 rem), Średni (4,25 / 5,5), Duży (5,25 / 6,25). Wybór w `localStorage` (`rpk-nav-logo-size`); `--chrome-h` uwzględnia wysokość paska.
- Na FTP nic nie wysłano.

## Sprawdzenie

`localhost:5173`: wysokości `.logo__img` 52 / 68 / 84 px; stopka MSiT → gov.pl; przy 390 px pasek zawija się, logo w stopce mieści się w kolumnie.

Ostatnie zadania:
Logotyp MSiT jest w bundlu jako `msit-logo.png` i w stopce prowadzi na portal gov.pl. Nad nagłówkiem zostaje pasek podglądu trzech rozmiarów znaku programu — po decyzji klienta można go usunąć razem z `nav-logo-size.ts`. Wybór rozmiaru zapisuje się w localStorage i podbija `--header-h` oraz `scroll-padding-top`.