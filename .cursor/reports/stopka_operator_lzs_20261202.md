# Stopka: operatorem programu jest LZS

## Zakres

- W `.site-footer__logos`, pod znakiem programu i logotypem MSiT, jest link „Operatorem programu jest” z okrągłym znakiem LZS (`assets.logo`, `client/assets/logo-min.png`, 192×192).
- Link idzie na `site.lzs` (`https://lzs.pl/`) i otwiera się w nowej karcie. Widoczny tekst jest w `footer.operator`, etykieta czytnika w `footer.lzsLabel`.
- Znak ma 3,25 rem (52 px), `border-radius: 50%` i białą obwódkę 2 px. Znaki programu i MSiT zostają.
- Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5174/`: przy oknie 1112 px wiersz ma left 37, width 246 i height 52, a koło LZS 52×52 siedzi w jednej linii z tekstem. Przy 390 px ten sam wiersz jest pod płytkami (kontener 350×135), bez poziomego scrolla. Czytnik dostaje „Operatorem programu jest Krajowe Zrzeszenie LZS — lzs.pl (otwiera się w nowej karcie)”.

Ostatnie zadania:
Pod znakami programu i MSiT w stopce jest zdanie „Operatorem programu jest” w jednym rzędzie z okrągłym logo LZS (52 px), a link prowadzi na lzs.pl. Sprawdzone na localhost:5174: przy 1112 px wiersz ma 246×52 px, przy 390 px zostaje pod płytkami i mieści się w 350 px. Na FTP nic nie poszło.
