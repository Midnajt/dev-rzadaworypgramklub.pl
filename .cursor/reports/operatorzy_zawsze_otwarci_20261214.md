# Operatorzy wojewódzcy zawsze otwarci

Lista w `ContactPanel` (`HomeSamples.tsx`) nie jest już `<details>`. Nagłówek „Operatorzy wojewódzcy” to `h3`, a 16 numerów leży od razu pod spodem w `div.home-operators`. Plus i minus zeszły ze stylu, bo listy nie da się zwinąć.

Ten sam blok jest na stronie głównej i na `#/kontakt`. Na localhost:5173 widać wszystkie województwa od Dolnośląskiego do Zachodniopomorskiego (wysokość 841 px). Przy 390 px blok ma 350 px szerokości i 869 px wysokości, bez poziomego scrolla.

Na FTP nic nie poszło i nie było commita.
