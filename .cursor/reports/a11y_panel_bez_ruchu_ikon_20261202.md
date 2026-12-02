# Panel dostępności: przycisk jedzie z menu, Facebook stoi

## Zakres

- Z całego `nav.a11y-toolbar` zszedł `transform`; belka to przezroczysty kotwicznik bez rozmiaru.
- Facebook zostaje `position: fixed` przy `right: 0` i nie jedzie z panelem (rodzic nie ma `transform`).
- Przycisk i panel są w `.a11y-toolbar__slide`. Zamknięty slajd ma `translateX(100%)`, otwarty `translateX(0)` (0,45 s). Przycisk wisi na lewej krawędzi slajdu (`position: absolute; right: 100%`), więc sunie razem z menu i po otwarciu zostaje przy jego lewej krawędzi.
- Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5173/`, okno 1112 px: zamknięty przycisk i Facebook mają left 1045, panel zaczyna się na 1097 (poza ekranem). Po otwarciu Facebook zostaje na 1045, przycisk schodzi na left 765, a panel ma left 817 i right 1097 — przycisk dotyka lewej krawędzi panelu.

Ostatnie zadania:
Przy otwieraniu panelu dostępności przycisk sunie razem z menu (0,45 s), a Facebook zostaje przy prawej krawędzi. Zamknięty panel jest poza ekranem. Na FTP nic nie poszło.