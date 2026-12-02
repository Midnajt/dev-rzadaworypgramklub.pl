# Stopka: logotypy w rzędzie, menu i kontakt po prawej

## Zakres

- `.site-footer__logos` jest na całą szerokość kontenera, a znak programu, logotyp MSiT i linijka operatora stoją obok siebie. Gdy się nie mieszczą, schodzą do następnego wiersza.
- Menu (`.site-footer__identity`) jest dosunięte do prawej krawędzi kontenera. Kontakt ma infolinię, e-mail i Facebooka jedno pod drugim i stoi w tym samym wierszu, tuż na lewo od menu.
- Poniżej 1224 px rząd menu ma `padding-right: 3.25rem`, żeby tekst nie wchodził pod pływający przycisk. Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5173/`, okno 1440 px: logotypy i kontener mają po 1120 px, prawa krawędź menu pokrywa się z kontenerem (1273 px), kontakt jest w jednym rzędzie z menu. Klik „Kontakt” otwiera `#/kontakt`. Przy 390 px dwie płytki zostają obok siebie, operator schodzi niżej, infolinia jest 20 px od pływającego Facebooka, bez poziomego scrolla.

Ostatnie zadania:
Logotypy w stopce zajmują całą szerokość kontenera i stoją obok siebie, a menu jest dosunięte do prawej krawędzi. Kontakt ma infolinię, e-mail i Facebooka jedno pod drugim, w tym samym wierszu co menu. Na FTP nic nie poszło.
