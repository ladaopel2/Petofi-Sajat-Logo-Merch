# Frontend audit

Statikus forráskód-ellenőrzés és javítás. Node 22.16.0, npm 10.9.2, TypeScript CLI 5.8.3 elérhető. A GitHub klónozás és az npm registry elérése DNS-hibával leállt. A teljes TypeScript projektfordítás, Vite build és böngészős teszt nem igazolt.

## Kézi ellenőrzési terv

- `npm install`, `npm run build`, `npm run dev`.
- 1440, 768, 390 és 320 px: minden oldal, vízszintes túlcsordulás, billentyűzetes fókusz.
- Mind a kilenc kategória, keresés, árhatárok, rendezés, ismeretlen útvonal.
- Hat terméktípus, kötelező opciók, hibás és érvényes képfájl, készlethatár.
- Kosár, admin árváltozás, törölt termék, aktív/inaktív kupon, eltérő számlázás, jogi elfogadás.
- Sikeres és sikertelen rendelés, készletcsökkentés, törléskor visszaállítás, ismételt törlés tiltása.
- Admin CRUD, üres kategória törlése, akció, rendelési állapotok.
- Fiókűrlapok, jelszóegyezés, demó rendelési lista, kapcsolat és hírlevél.
- Jogi linkek, PDF megnyitás/letöltés, 404, képernyőolvasó és kontraszt.

A jogi dokumentumok tervezetek. Valódi hitelesítés, tartós tárolás és backend nincs.
