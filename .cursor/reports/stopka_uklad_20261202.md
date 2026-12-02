# Stopka: logotypy pod menu, kontakt na szerokość

## Zakres

- W `.site-footer__inner` kontakt jest pierwszym rzędem na całą szerokość kontenera: infolinia po lewej, e-mail na środku, ikona Facebooka po prawej.
- Pod tym rzędem stoi wyśrodkowana kolumna `.site-footer__identity`: nawigacja, a pod nią znak programu, logotyp MSiT i linijka „Operatorem programu jest”.
- Ikona Facebooka w stopce ma `padding-right: 3.25rem`, żeby nie wchodzić pod pływający przycisk przy prawej krawędzi. Poniżej 761 px kontakt, menu i logotypy schodzą w kolumnę wyrównaną do lewej, a ten padding schodzi.
- Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5173/`, okno 1112 px: kontakt i kontener mają po 1024 px, logotypy zaczynają się pod nawigacją (środek kolumny), a ikona Facebooka w stopce kończy się 36 px przed pływającą. Klik „Kontakt” otwiera `#/kontakt`. Przy 390 px kontakt ma 350 px jak kontener, menu jest pod nim, płytki logotypów stoją obok siebie, a operator schodzi pod nie; poziomego scrolla nie ma.

Ostatnie zadania:
Kontakt w stopce jest rzędem na całą szerokość kontenera, a logotypy programu, MSiT i linijka operatora stoją pod wyśrodkowaną nawigacją. Przy 1112 px kontakt ma 1024 px, Facebook w stopce jest 36 px od pływającej ikony, a przy 390 px całość schodzi w kolumnę bez poziomego scrolla. Na FTP nic nie poszło.
