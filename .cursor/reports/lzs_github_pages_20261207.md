# GitHub i Pages w zestawie LZS

W folderze `LZS/` nie było wymogu repozytorium ani podglądu dla klientów: README mówiło tylko o „nowym repo”, a `rules/shared.mdc` znało wyłącznie wrzut `dist/` na FTP. Dopisano to w `LZS/INSTRUKCJA.md` (punkt 3), `LZS/README.md`, `LZS/rules/shared.mdc` (Publikacja i Git) oraz w zdaniu o `BASE_URL` w `LZS/rules/frontend.mdc`.

Nowy projekt ma publiczne repozytorium `dev-lzs.pl` na koncie Midnajt i GitHub Pages pod `https://midnajt.github.io/dev-lzs.pl/`. Workflow jak w Programie KLUB (`.github/workflows/deploy-pages.yml`): Node 22, `npm ci`, `npm run build` z `VITE_BASE=/dev-lzs.pl/` i `VITE_SITE_URL=https://midnajt.github.io/dev-lzs.pl`, puste `dist/.nojekyll`, źródło Pages to GitHub Actions. Podgląd odświeża się po wejściu zmian na `main` i służy do pokazywania strony klientom. FTP (`public_html`) zostaje produkcją i tylko po zgodzie. Ścieżki z `public/` idą przez `publicUrl` i `%BASE_URL%`, bo Pages serwuje stronę z podkatalogu o nazwie repozytorium.

Repozytorium nie było zakładane i na FTP nic nie poszło. To tylko dokumenty zestawu, który wkrótce pójdzie do osobnego projektu.
