# Zestaw LZS (lzs.pl)

Gotowiec i **prompt na wieczór** do nowej strony Krajowego Zrzeszenia LZS. Nie jest częścią działającego rzadowyprogramklub.pl — nic tu nie podpina się do `client/` ani do FTP.

## Wieczorem

1. Otwórz nowe czaty / nowe repo.
2. Wklej w całości [`INSTRUKCJA.md`](INSTRUKCJA.md).
3. Dołącz ten folder `LZS/` (zasady, paleta, mapa stron, logo, opis paska).
4. Agent stawia szkieletem Vite według punktów z instrukcji. Tutaj **nie ma** `package.json`.

Opcjonalnie otwórz [`podglad-kolorow.html`](podglad-kolorow.html) w przeglądarce, żeby zobaczyć zieleń `#417212`.

## Co jest w środku

| Ścieżka | Po co |
| --- | --- |
| `INSTRUKCJA.md` | Prompt w punktach — wklej do chatu |
| `kolory.md` | Paleta zmierzona na żywej lzs.pl |
| `strony.md` | Mapa menu i bloków strony głównej |
| `podglad-kolorow.html` | Statyczne próbki hex |
| `podglad/lzs-pl-homepage.png` | Zrzut produkcji (kontekst, nie UI) |
| `rules/*.mdc` | Zasady Cursor — skopiuj do `.cursor/rules/` nowego repo |
| `pasek-dostepnosci.md` | Opis pływającego menu (dostępność + Facebook) |
| `logos/` | Znak LZS i favicony |

## Jak użyć zasad

1. Skopiuj **zawartość** `rules/` do `.cursor/rules/` nowego projektu.
2. Paleta jest w `theme.mdc` i `kolory.md` (zieleń, nie czerwień Programu KLUB).
3. Gdy agent stawia pasek dostępności, dołącz `pasek-dostepnosci.md`. Twarde reguły są w `rules/frontend.mdc`.
4. Kod źródłowy paska bierz z repo rzadowyprogramklub.pl (ścieżki w `pasek-dostepnosci.md`), podmień kolory na tokeny z `kolory.md`.

## Czego tu nie ma

- Szkieletu npm / Vite (to stawia sesja z `INSTRUKCJA.md`).
- Znaku Programu KLUB, MSiT i AddPattern.
- Treści WordPressa 1:1.
