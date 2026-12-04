# Galeria: numeracja plików 01–32

32 zdjęcia w `custom-assets/galeria/` mają nazwy `01.jpg` … `32.*` (zerówka, rozszerzenie jak wcześniej). Kolejność na `#/galeria` = numer w nazwie, nie sort alfabetyczny po dyscyplinie.

Opisy dostępności (`alt`) są w `client/src/content/gallery-alt.ts` (klucz `01`, `02`, …). Przy zamianie kolejności wystarczy przemianować pliki; przy wymianie kadru zaktualizuj też wpis w `gallery-alt.ts`.

Baner galerii w `assets.ts` wskazuje `12.jpg` (ten sam kadr co dawniej `koszykowka-3.jpg`). Na FTP nic nie poszło.