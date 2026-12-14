# Logo LZS po prawej i tytuł na filmie

Okrągłe logo LZS (`logo-lockup__lzs` w `Navbar.tsx`) stoi w `.header-end`, zaraz za linkiem „Zaloguj się”. Znak programu zostaje po lewej. Włącznik w panelu </> nadal chowa i pokazuje to samo logo.

Na telefonie (poniżej 761 px) napis „Zaloguj się” jest w szufladzie, więc okrągły znak zostaje w belce po lewej od hamburgera. Przy 390 px program ma 109×96 px, LZS 75×75 px (left 245), hamburger left 332, bez poziomego scrolla.

Nagłówek na filmie (`hero.title` w `pl.json`) to „Program KLUB”. Słowo „Rządowy” zeszło tylko z tego `h1`; tytuły kart przeglądarki bez zmian. Przy oknie 1229 px napis ma jedną linię (wysokość 88 px, left 95), a logo LZS ma left 1071 przy „Zaloguj się” kończącym się na 1059. Po przewinięciu belka jest biała, układ ten sam.

Na FTP nic nie poszło i nie było commita.
