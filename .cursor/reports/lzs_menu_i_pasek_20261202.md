# Znak LZS przy dostępności, w mega-menu i bez copyrightu w stopce

## Zakres

- Między ikoną Facebooka a przyciskiem dostępności jest okrągły znak LZS (52×52 px, odstęp 8 px). Link idzie na `site.lzs` i otwiera się w nowej karcie. Belka zjechała na `top: 260px`, żeby Facebook został na 140 px, pod nagłówkiem.
- W panelach mega-menu (Start, Aktualności, FAQ) pod treścią jest linia i zdanie „Operatorem programu jest” z tym samym znakiem. Selektory `.nav__list a.mega-panel__operator` zdejmują wielkie litery i kreskę linków menu.
- Ze stopki zszedł akapit `© rok nazwa`. Zostają znaki, linijka operatora, nawigacja i kontakt.
- Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5174/`: Facebook top 140, LZS top 200, przycisk top 260, left 1045. Po otwarciu panelu trójka ma left 765, panel zaczyna się na 817. Start i FAQ mają linijkę operatora pod kreską, link `https://lzs.pl/`. Przy 390 px hamburger kończy się na 72 px, Facebook zaczyna na 140 px, bez poziomego scrolla. Copyrightu w stopce nie ma.

Ostatnie zadania:
Okrągły znak LZS stoi między Facebookiem a przyciskiem dostępności i prowadzi na lzs.pl. To samo zdanie z logo jest na dole paneli mega-menu, a copyright zszedł ze stopki. Na FTP nic nie poszło.
