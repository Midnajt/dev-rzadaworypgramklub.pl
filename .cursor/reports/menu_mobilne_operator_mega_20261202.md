# Szuflada: operator jak w mega-menu

## Zakres

- Pod „Zaloguj się” zostaje link „Operatorem programu jest” z logo LZS, w tym samym układzie co `.mega-panel__operator`: kreska u góry, treść dosunięta do prawej, krój 0,85 rem, logo 2,25 rem.
- Szerokość rzędu jest taka sama jak przycisku (`calc(100% - 2.5rem)`).
- Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5174/`, okno 524 px: przycisk ma top 288, szerokość 484 i wysokość 49. Linijka ma tę samą lewą i prawą krawędź, wysokość 51, `justify-content: flex-end`, a logo kończy się na prawej krawędzi przycisku (36 px). Na FTP nic nie poszło.

Ostatnie zadania:
Linijka operatora w szufladzie jest dosunięta do prawej, z kreską nad tekstem, tak jak w mega-menu. Przy 524 px ma 484×51 px i logo 36 px. Na FTP nic nie poszło.
