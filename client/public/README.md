# Jak zarządzać treścią strony (galeria i aktualności)

Ten plik jest dla osoby, która wgrywa pliki na serwer (FTP) i nie programuje na co dzień. **Nie trzeba** instalować programów, Node.js ani otwierać panelu CRM. Wystarczy program FTP (np. FileZilla) i zwykły edytor tekstu (Notatnik, Notepad++, VS Code).

Strona czyta treść z folderu **`content/`**. Po pierwszym wrzuceniu całej strony dalsze zmiany galerii i aktualności robi się **tylko w tym folderze**.

Nie ruszaj plików `index.html`, folderu `assets/` ani `.htaccess` w głównym katalogu — to jest sama strona. FAQ, regulamin i kontakt nie są tu edytowane.

---

## Gdzie co leży

```
content/
  gallery/
    gallery.json    ← lista zdjęć (kolejność na stronie)
    1.jpg
    2.jpg
    …
  news/
    news.json       ← pełne artykuły (od 2025, zwykle 2026)
    archive.json    ← same tytuły archiwum (rok 2025)
    2026-04-29.jpg  ← zdjęcie nad artykułem (opcjonalne)
```

JSON to zwykły plik tekstowy. Przed zapisaniem sprawdź przecinki: po każdym wpisie w nawiasie `[ ]` jest przecinek, **poza ostatnim**.

Jeśli po zmianie strona się „sypie”, wróć do kopii zapasowej pliku JSON (zrób ją **zawsze** przed edycją).

---

## Galeria (`#/galeria`)

Kolejność zdjęć = kolejność obiektów w `content/gallery/gallery.json`, nie numer w nazwie pliku. Numer (`1.jpg`, `2.jpg`, `33.jpg`) jest tylko po to, żeby pliki były czytelne na FTP.

### Dodać zdjęcie

1. Wgraj plik do `content/gallery/`. Nazwa: kolejny numer i rozszerzenie `.jpg`, `.jpeg` lub `.png`. Przykład: jest `32.jpg`, więc nowy plik to `33.jpg`.
2. Otwórz `gallery.json`.
3. Skopiuj ostatni wpis i dopisz nowy **przed** zamykającym `]`. Pamiętaj o przecinku po poprzednim wpisie:

```json
    {
      "file": "32.jpg",
      "alt": "Żeglarstwo"
    },
    {
      "file": "33.jpg",
      "alt": "Koszykówka"
    }
```

4. `file` musi być dokładnie taką samą nazwą jak plik na FTP (wielkość liter ma znaczenie).
5. `alt` to krótki opis po polsku (do czytników ekranu), np. dyscyplina.
6. Wgraj oba: zdjęcie i `gallery.json`.
7. Wyczyść ciasteczka i pamięć podręczną (patrz na dole) i odśwież stronę.

Szerokość zdjęcia: najlepiej do **1600 pikseli**. Większe też zadziała, ale strona będzie wolniejsza.

### Usunąć zdjęcie

1. Skasuj plik z `content/gallery/` (np. `15.jpg`).
2. W `gallery.json` usuń cały obiekt z tym `file` (od `{` do `}`), razem z przecinkiem, żeby JSON został poprawny.
3. Nie musisz przerabiać numerów pozostałych plików.

### Zamienić kolejność

Przesuń bloki `{ "file": … }` w `gallery.json`. Samych plików nie trzeba przemianowywać.

---

## Aktualności (`#/aktualnosci`)

Są dwa pliki:

- **`news.json`** — pełny artykuł (data, tytuł, tekst, opcjonalnie zdjęcie i PDF). Adres: `/#/aktualnosci/ten-slug`.
- **`archive.json`** — tylko data i tytuł (rok 2025). Te pozycje **nie** otwierają się jako artykuł.

Strona pokazuje wyłącznie wpisy z datą **od 1 stycznia 2025**. Starszych nie dodawaj. Lista i menu biorą cztery najnowsze według daty, więc nowy wpis nie musi stać na górze pliku.

### Dodać pełny artykuł

1. Zrób kopię zapasową `content/news/news.json`.
2. Skopiuj jeden istniejący obiekt z tablicy `"posts"` (od `{` do `}`).
3. Zmień pola:

| Pole | Co wpisać |
| --- | --- |
| `slug` | Adres w linku: małe litery angielskie, cyfry, myślniki, bez spacji i polskich znaków. Unikalny. Przykład: `wyniki-naboru-2027`. Strona: `/#/aktualnosci/wyniki-naboru-2027` |
| `date` | `RRRR-MM-DD`, np. `2026-05-12` |
| `title` | Tytuł na liście i w artykule |
| `excerpt` | Jedno zdanie na liście aktualności |
| `paragraphs` | Kolejne akapity, każdy w cudzysłowie, rozdzielone przecinkiem |
| `image` | Opcjonalnie nazwa pliku zdjęcia z `content/news/`, np. `2026-05-12.jpg` |
| `attachment` | Opcjonalnie `{ "label": "opis linku", "href": "adres" }` |

4. Jeśli ma być zdjęcie nad artykułem: wgraj JPG do `content/news/` (nazwa jak w `image`, np. `2026-05-12.jpg`). Gdy dwa wpisy mają tę samą datę, daj inną nazwę, np. `2026-05-12-b.jpg`.
5. PDF można wgrać obok, np. `content/news/lista-2026.pdf`, i w `href` wpisać `/content/news/lista-2026.pdf`. Albo zostaw pełny adres `https://…`.
6. Wgraj JSON i ewentualne pliki.
7. Wyczyść ciasteczka i pamięć podręczną, potem odśwież.

Przykład (skrócony):

```json
{
  "slug": "komunikat-operatora-2026-05",
  "date": "2026-05-12",
  "title": "Komunikat Operatora Krajowego",
  "excerpt": "Krótka informacja na listę.",
  "paragraphs": [
    "Pierwszy akapit.",
    "Drugi akapit."
  ],
  "image": "2026-05-12.jpg"
}
```

### Usunąć artykuł

1. W `news.json` usuń cały obiekt wpisu.
2. Skasuj jego zdjęcie z `content/news/`, jeśli było.

### Archiwum (tylko tytuł, bez treści)

Edytuj `content/news/archive.json`. Pola: `slug`, `date`, `title`. Ten slug **nie** otwiera artykułu — służy tylko do spisu. Usuwanie: wykreśl obiekt z tablicy `"items"`.

---

## Po każdej zmianie: ciasteczka i pamięć podręczna

Przeglądarka często trzyma starą wersję `gallery.json` / `news.json` i starych zdjęć. Samo odświeżenie F5 bywa za mało.

**Chrome / Edge (Windows):**

1. `Ctrl+Shift+Delete`
2. Zakres: **Ostatnia godzina** wystarczy (albo „Cały czas”, jeśli zmiana nadal nie wchodzi)
3. Zaznacz **Pliki cookie i inne dane witryn** oraz **Obrazy i pliki w pamięci podręcznej**
4. Usuń dane
5. Wejdź na stronę i wciśnij **Ctrl+F5** (twarde odświeżenie)

**Firefox:** `Ctrl+Shift+Delete` → Cookies i Pamięć podręczna → OK → `Ctrl+F5`.

Ciasteczka same nie trzymają galerii ani aktualności, ale przy czyszczeniu danych witryny zdejmuje się też pamięć plików. Zrób **oba** kroki (ciasteczka + cache), potem twarde odświeżenie.

---

## Pełna aktualizacja strony (gdy programista wgrywa nowy `dist/`)

`npm run build` czyści folder `dist/` i kopiuje `content/` z projektu. **Pełny wrzut całej zawartości** na FTP nadpisze `content/` na serwerze wersją z komputera programisty.

- Na co dzień: wgrywaj **tylko** nowe lub zmienione pliki w `content/`.
- Przed wrzuceniem całej strony: ściągnij z FTP aktualny folder `content/` i zachowaj go albo nie zaznaczaj `content/` przy wgrywaniu.
- Po wgraniu nowej strony sprawdź, czy w `content/` zostały Wasze nowsze wpisy i zdjęcia.

---

## Gdy coś nie działa

1. JSON: wklej treść pliku na https://jsonlint.com/ — popraw błąd (najczęściej brakujący przecinek albo cudzysłów).
2. Nazwa w JSON i nazwa pliku na FTP muszą być identyczne.
3. `slug` tylko `a-z`, `0-9` i `-`.
4. Data w formacie `2026-05-12`.
5. Wyczyść ciasteczka i cache, potem Ctrl+F5.
6. Jeśli nadal nic: przywróć kopię zapasową JSON.
