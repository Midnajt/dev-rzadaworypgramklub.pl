# Operator mega-menu po prawej, bez LZS przy dostępności

## Zakres

- W mega-menu link `.mega-panel__operator` ma `justify-content: flex-end`, więc zdanie i okrągły znak LZS siedzą przy prawej krawędzi panelu (nadal na pełnej szerokości z linią u góry).
- Z paska dostępności zszedł link `.a11y-toolbar__lzs`; Facebook wraca 60 px nad przyciskiem, a belka na `top: 200px` jak przed trójką ikon.
- Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5173/`: otwarte mega-menu Aktualności — operator wyrównany do prawej wewnątrz paddingu panelu. Po prawej krawędzi tylko Facebook (ok. 140 px) i przycisk dostępności (200 px), bez znaku LZS między nimi.

Ostatnie zadania:
Linijka „Operatorem programu jest” w mega-menu jest wyrównana do prawej krawędzi panelu. Okrągły LZS zszedł z paska przy dostępności; Facebook i przycisk wróciły na wyższe pozycje. Na FTP nic nie poszło.