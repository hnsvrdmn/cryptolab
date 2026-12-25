# CryptoLab — Cryptografie helder uitgelegd

Een responsieve, visuele leerapp (web & mobiel / PWA) die vijf bouwstenen van moderne cryptografie stap voor stap uitlegt — eerst met een eenvoudig voorbeeld en daarna met begrijpelijke cijfers.

## Modules

1. **Asymmetrische cryptografie** — Publiek hangslot & privésleutel + rekenen op de klok van 33.
2. **Symmetrische cryptografie** — Eén gedeelde sleutel + 26-letter alfabetwiel + het sleutel-deelprobleem.
3. **Hybride encryptie** — Hoe HTTPS beide methodes combineert (snelheid + veilig sleutel delen).
4. **Hashing** — Digitale vingerafdruk van vaste lengte, éénrichtingsverkeer, lawine-effect en mini-hash op de klok van 100.
5. **Digitale handtekeningen** — Bewijzen wie een bericht schreef en controleren of er niets is gewijzigd.

## Starten

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start de ontwikkelserver
- `npm run typecheck` — Controleert alle TypeScript-types (`tsc --noEmit`)
- `npm run build` — Bouwt de productie-versie in `dist/` (met per-module code-splitting)
- `npm run preview` — Bekijk de gebouwde productie-versie lokaal
