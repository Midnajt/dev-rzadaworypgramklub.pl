# Pigułka „Zaloguj się” i logo LZS

Link „Zaloguj się” i okrągłe logo LZS są w jednym `div.header-pill` w `.header-end` (`Navbar.tsx`). Hamburger zostaje obok, poza pigułką.

Boki są półkolem (`border-radius: 999px`). Nad filmem tło to `rgba(255, 255, 255, 0.18)`. Na białej belce (przewinięcie, mega-menu, podstrony) to samo białe tło znika, więc pigułka dostaje `rgba(15, 35, 65, 0.06)`.

Przy oknie 1229 px pigułka ma 224×105 px (left 943): napis kończy się przed logo, logo mieści się w prawym łuku. Przy 390 px napis logowania jest w szufladzie, zostaje pigułka 81×81 wokół logo (right 320) i hamburger od left 332, bez poziomego scrolla.

Na FTP nic nie poszło i nie było commita.
