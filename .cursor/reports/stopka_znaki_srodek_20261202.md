# Stopka: kolejność znaków i środek

## Zakres

- W `.site-footer__logos` kolejność to operator LZS, logotyp MSiT, znak programu.
- Rząd ma `justify-content: center`. Na wąskim widoku, gdy dzieci się zawijają, każdy wiersz zostaje na środku.
- Na FTP nic nie wysłano.

## Sprawdzenie

Na `http://localhost:5174/`, okno 880 px: środek grupy i środek kontenera mają ten sam punkt (433 px), kolejność w DOM to operator, MSiT, znak programu. Przy 390 px operator jest na środku pierwszego wiersza (środek 195 px przy kontenerze 20–370), a MSiT i znak programu schodzą niżej z równym odstępem 34 px od krawędzi kontenera. `scrollWidth` równa się szerokości okna.
