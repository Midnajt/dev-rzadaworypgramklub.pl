# Menu mobilne: pasek schodzi, operator pod logowaniem

## Zakres

- Przy otwartej szufladzie (`#root:has(.nav.is-open)`) ikona Facebooka i slajd paska dostępności (przycisk oraz ewentualnie otwarty panel) dostają `visibility: hidden` i `pointer-events: none`.
- Na pierwszym ekranie szuflady, pod „Zaloguj się”, jest link „Operatorem programu jest” z okrągłym logo LZS (`mnav__operator`), ten sam adres i etykieta co w mega-menu. W dziale (Start, Aktualności, FAQ) tej linijki nie ma, bo nie ma tam przycisku logowania.
- Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5174/`, okno 485×844: zamknięte menu zostawia Facebooka na top 140 i przycisk na top 200 (oba left 433, 52×52, widoczne). Po otwarciu oba mają `visibility: hidden`, przycisk „Zaloguj się” siedzi na top 288 (445×49), a linijka operatora 22 px pod nim (top 359, logo 44 px, `https://lzs.pl/`). Wejście w Start zdejmuje linijkę, „Wróć” ją przywraca. Na FTP nic nie poszło.

Ostatnie zadania:
Przy otwartej szufladzie mobilnej znikają ikona Facebooka i przycisk dostępności, a pod „Zaloguj się” jest „Operatorem programu jest” z logo LZS. Wejście w dział menu zdejmuje tę linijkę, powrót ją przywraca. Na FTP nic nie poszło.
