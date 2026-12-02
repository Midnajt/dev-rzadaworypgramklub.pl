# Stopka: kontakt pod znakami na telefonie

## Zakres

- Poniżej 761 px `.site-footer__bar` ma `display: contents`, więc menu, znaki i kontakt są osobnymi pozycjami kolumny.
- Kolejność to menu, rząd znaków, kontakt. Na szerszym oknie menu i kontakt zostają w jednym rzędzie, znaki pod nimi.
- Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5174/`, okno 390 px: dół znaków jest na 5890 px, góra kontaktu na 5922 px (odstęp 32 px), prawa krawędź kontaktu pokrywa się z kontenerem (370 px), bez poziomego scrolla. Przy 880 px menu i kontakt mają ten sam `top` (5497 px), menu jest przy lewej krawędzi, kontakt przy prawej, a znaki zaczynają się pod tym rzędem.
