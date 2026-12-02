# Stopka: menu z lewej, kontakt z prawej

## Zakres

- W `.site-footer__bar` nawigacja (`.site-footer__identity`) stoi przy lewej krawędzi kontenera, a kontakt przy prawej (`justify-content: space-between`).
- Linki menu są wyrównane do lewej, infolinia, e-mail i ikona Facebooka do prawej.
- Zszedł `padding-right: 3.25rem` poniżej 1224 px, więc prawa krawędź kontaktu pokrywa się z kontenerem. Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5174/`, okno 880 px: lewa krawędź menu i kontenera mają ten sam `left` (49 px), prawa krawędź kontaktu i kontenera ten sam `right` (817 px). Przy 1280 px oba bloki są w jednym rzędzie (menu `left` 73, kontakt `right` 1193, szerokość kontenera 1120). Przy 390 px menu zostaje z lewej, kontakt schodzi niżej i jest dosunięty do prawej (`right` 370), `scrollWidth` równa się szerokości okna.
