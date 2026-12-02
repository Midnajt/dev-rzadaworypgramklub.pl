# Facebook zostaje przy prawej krawędzi

## Zakres

- Otwarty panel dostępności przestawia ikonę Facebooka na `right: 0`, więc jej prawa krawędź zostaje przy prawej krawędzi okna. Przesunięcie trwa tyle samo co zjazd panelu (`0.45s`), więc ikona nie odjeżdża w lewo.
- Znak LZS i przycisk dostępności dalej jadą w lewo razem z panelem.
- Przy `prefers-reduced-motion` ikona przeskakuje od razu, bez animacji `right`.
- Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5174/`, okno 1112 px: przed otwarciem i po nim Facebook ma left 1045, right 1097 i top 140. Panel kończy się na right 1097, a LZS i przycisk schodzą na left 765. Przy 390 px otwarty Facebook ma right 390.

Ostatnie zadania:
Po otwarciu panelu dostępności ikona Facebooka zostaje przy prawej krawędzi ekranu. Znak LZS i przycisk zjeżdżają w lewo razem z panelem. Na FTP nic nie poszło.
