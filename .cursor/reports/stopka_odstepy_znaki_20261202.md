# Stopka: większe odstępy między znakami

## Zakres

- W `.site-footer__logos` odstęp między znakiem programu, logotypem MSiT i linijką „Operatorem programu jest” to `var(--space-lg)` (32 px). Wcześniej było `0.5rem` (8 px), a linijka operatora miała jeszcze `margin-top: 0.15rem`.
- Na wąskim widoku ten sam odstęp jest między płytkami w rzędzie i nad linijką operatora.
- Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5174/`: przy oknie 862 px odstęp pod znakiem programu i pod MSiT ma po 32 px. Przy 390 px płytki stoją obok siebie z 32 px przerwy (lewa kończy się na 140 px, prawa zaczyna na 172 px), a linijka operatora jest 32 px niżej i mieści się w 350 px. Poziomego scrolla nie ma.

Ostatnie zadania:
Odstęp między znakiem programu, logotypem MSiT i linijką „Operatorem programu jest” w stopce urósł z 8 px do 32 px. Sprawdzone na localhost:5174 przy 862 px i przy 390 px. Na FTP nic nie poszło.
