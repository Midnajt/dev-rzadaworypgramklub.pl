# Ikona Facebooka przy dostępności i w stopce

## Zakres

- Niebieski znak Facebooka (`FacebookIcon`) stoi 8 px nad przyciskiem paska dostępności: 52×52 px, ta sama lewa krawędź, po otwarciu panelu jedzie razem z przyciskiem.
- W stopce ten sam znak (40×40 px) jest pod adresem biura, wyrównany do prawej kolumny kontaktu.
- Oba linki biorą `site.facebook` (`https://www.facebook.com/rzadowyprogramklub/`), otwierają się w nowej karcie. Etykieta jest w `footer.facebookLabel`. Kolor marki: `--color-facebook` w `index.css` i `theme.ts`.
- Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5174/`: ikona przy krawędzi ma top 140 px i left 1045 px, przycisk dostępności top 200 px. Po otwarciu panelu oba mają left 765 px, panel zaczyna się na 817 px. W stopce ikona jest pod `biuro@`. Przy 390 px ikona (left 338) nie nachodzi na belkę (dół 100 px) ani na hamburger.

Ostatnie zadania:
Ikona Facebooka jest nad przyciskiem dostępności i w stopce, oba prowadzą na profil programu. Po otwarciu panelu ikona zostaje nad przyciskiem. Na FTP nic nie poszło.
