# Prompt: nowa lzs.pl

Wklej ten plik do chatu razem z folderem `LZS/`. Pracuj w **nowym** repo (albo w kopii zestawu), nie w kodzie działającego rzadowyprogramklub.pl poza kopiowaniem wzorca.

Cel: odświeżyć [lzs.pl](https://lzs.pl/) do **nowoczesnego, przejrzystego, schludnego** widoku. Brand zostaje zielony (`#417212`). To nie jest klon Visual Composera i nie jest stroną Programu KLUB.

## Zrób po kolei

1. Przeczytaj cały folder `LZS/`: `rules/`, `kolory.md`, `strony.md`, `pasek-dostepnosci.md`, `logos/`, `podglad-kolorow.html`. Nie ruszaj `client/` rzadowyprogramklub.pl poza wzorcem do skopiowania.
2. Postaw SPA jak Program KLUB: Vite 8 (`root` = `client/`), React 19, TypeScript strict (`tsc -b` przed bundlem), Tailwind v4, shadcn/ui New York, i18next tylko PL, nawigacja hash + `.htaccess`, wynik w `dist/`, publikacja FTP dopiero po zgodzie. Wzór katalogów: `client/src` tamtego repo oraz raport szablonu dentalpassion. **Bez** treści Programu KLUB, bez czerwieni `#c8102e` i granatu `#0f2341`.
3. Skopiuj `LZS/rules/*.mdc` do `.cursor/rules/` nowego projektu. Uzupełnij TODO w `shared.mdc`: jednym zdaniem, czym jest lzs.pl (strona Krajowego Zrzeszenia LZS).
4. Tokeny z `kolory.md` zapisz w **dwóch** miejscach: `theme.ts` i `:root` w `index.css`. Akcent `#417212`, hover `#2e5410`, tło białe, tekst `#444444`, stopka `#000000`. Dużo powietrza, biała belka, zielone CTA — nie czarna ściana hero.
5. Nagłówek: logo z `LZS/logos/` (nie znak „Witaj w Klubie”). Menu z `strony.md` (Start, Aktualności, Komunikaty, Regulaminy, Kalendarz, Galerie, Kontakt). Stopka: czerń, infolinia 667 099 565, social z produkcji. AddPattern tylko gdy poproszę.
6. Widoki na tę sesję: **home** i **404**. Pozostałe pozycje menu: puste szkielety (tytuł + lead) według checklisty w `rules/frontend.mdc` i mapy `strony.md`. Nie zaciągaj regulaminów ani aktualności 1:1 z WordPressa.
7. Pływający Facebook + narzędzia dostępności według `pasek-dostepnosci.md` i `rules/frontend.mdc`. Przycisk dostępności i tytuł panelu: `#417212` z kreską `#2e5410`. Facebook `#1877f2`, URL z `site.facebook` (profil LZS, nie Programu KLUB).
8. `site.ts`: nazwa Krajowe Zrzeszenie LZS, URL `https://lzs.pl`, infolinia i social z `strony.md` / produkcji. Teksty UI wyłącznie w `pl.json`.
9. Nie FTP, nie Express, nie baza, nie analityka, nie formularz POST. Po skończeniu: trzy zdania pod `Ostatnie zadania:` w `shared.mdc` i raport `.cursor/reports/`.

## Sprawdź

- Paleta zgadza się z `podglad-kolorow.html` (otwórz plik lokalnie).
- Home: logo LZS, zielone przyciski, biała belka, bez karmyzy.
- `#/404` działa. Pasek a11y: Escape, localStorage, ukrycie przy otwartym menu mobilnym.
- Telefon ~390 px: bez poziomego scrolla, hamburger nie koliduje z paskiem.
