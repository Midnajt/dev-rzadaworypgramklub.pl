# Zestaw LZS (lzs.pl)

Gotowiec do nowego projektu **lzs.pl** na tym samym stacku co rzadowyprogramklub.pl. Nie jest częścią działającej strony — nic tu nie podpina się do `client/` ani do FTP.

## Co jest w środku

| Ścieżka | Po co |
| --- | --- |
| `rules/*.mdc` | Zasady Cursor (dobre praktyki). Skopiuj do `.cursor/rules/` nowego repo. |
| `pasek-dostepnosci.md` | Szczegółowy opis pływającego menu (dostępność + Facebook). Wklej do promptu, gdy będziesz ten pasek stawiać. |
| `logos/` | Znak LZS i favicony z niego. |

## Jak użyć zasad

1. Skopiuj **zawartość** `rules/` do `.cursor/rules/` nowego projektu (nie cały ten folder `LZS/`).
2. Uzupełnij TODO w `shared.mdc` (jedno zdanie: czym jest lzs.pl) i paletę w `theme.mdc`, jeśli brand się różni.
3. Gdy agent ma zbudować pasek dostępności, dołącz `pasek-dostepnosci.md` jako kontekst. Twarde reguły paska są też w `rules/frontend.mdc`.
4. Kod źródłowy paska **nie jest** w tym zestawie. Przy implementacji bierz pliki z repo rzadowyprogramklub.pl (ścieżki są w `pasek-dostepnosci.md`).

## Czego tu nie ma

- Znaku Programu KLUB, logotypu MSiT ani AddPattern.
- Kopii komponentów React / CSS.
- Dziennika sesji tamtej strony.
