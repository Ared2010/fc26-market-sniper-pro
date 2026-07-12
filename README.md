# FC 26 Market Sniper Pro

Applicazione web professionale per il trading delle carte di **EA Sports FC 26 Ultimate Team**: monitoraggio del mercato, individuazione di opportunità di acquisto e calcolo automatico del profitto.

> ⚠️ **Nessun dato di mercato è simulato o inventato.** L'app è pronta per essere collegata a una sorgente dati reale tramite il layer `MarketProvider`. Finché non viene configurato un provider reale, l'applicazione mostra esplicitamente lo stato "sorgente dati non collegata" invece di numeri fittizi.

## Stack tecnologico

Next.js (App Router) · React · TypeScript · Tailwind CSS · Prisma ORM · PostgreSQL · React Query · Zustand · Recharts · NextAuth · Zod · Axios

## Architettura

```
app/            Rotte (App Router): pagine + API REST
components/     Componenti UI riutilizzabili (ui, cards, charts, filters, layout, skeletons)
features/       Moduli funzionali indipendenti (market-provider, price-analyzer)
hooks/          Hook React Query per ogni dominio
lib/            prisma client, auth, repositories, controllers, validators, api helpers
providers/      Provider globali React (Query, Auth)
services/       Client Axios verso le API REST interne
store/          Stato globale Zustand (filtri, sniper, UI)
types/          Tipi di dominio condivisi
utils/          Formatter, helper, mapping segnali
prisma/         Schema del database
```

Ogni funzionalità (ricerca, sniper, watchlist, calcolatore, statistiche) è organizzata come modulo indipendente lungo tutti i layer (controller → service → repository).

## Il layer MarketProvider

Il cuore dell'architettura è l'interfaccia `MarketProvider` (`features/market-provider/types.ts`):

```ts
interface MarketProvider {
  searchPlayers(filters, page?, pageSize?): Promise<PaginatedResult<PlayerCard>>;
  getPlayerPrice(playerId): Promise<PlayerPriceSnapshot | null>;
  getPlayerHistory(playerId, range): Promise<PlayerPriceHistory>;
  getLatestDeals(filters?, limit?): Promise<MarketDeal[]>;
  getWatchlistUpdates(playerIds): Promise<WatchlistUpdate[]>;
}
```

**Tutto il resto dell'app dipende solo da questa interfaccia**, mai da un'implementazione concreta. Questo permette di collegare in futuro:

- l'API ufficiale EA (se e quando disponibile);
- un provider di dati autorizzato;
- un backend personale sviluppato dall'utente;
- qualsiasi altra sorgente dati.

### Come collegare una sorgente dati reale

1. Implementa una nuova classe in `features/market-provider/providers/` che rispetti l'interfaccia `MarketProvider` (puoi partire da `rest-api.provider.ts` come riferimento se la tua sorgente è un'API REST).
2. Registra la nuova implementazione in `features/market-provider/registry.ts`.
3. Imposta `MARKET_PROVIDER=<nome-provider>` nel file `.env` (oltre alle eventuali variabili di base URL/API key).
4. Non è necessaria **nessuna** modifica a servizi, controller, hook o componenti: consumano tutti `getMarketProvider()`.

Finché `MARKET_PROVIDER=none` (default), l'app usa `NotConfiguredMarketProvider`, che solleva un errore controllato invece di restituire dati falsi: la UI lo intercetta e mostra uno stato vuoto esplicito.

## Il modulo PriceAnalyzer

La logica di analisi prezzi è isolata in `features/price-analyzer/priceAnalyzer.ts` e non dipende dal MarketProvider. Calcola:

- tassa EA (5%)
- profitto netto
- ROI %
- margine %
- segnale: 🟢 Compra subito · 🟡 Attendi · 🔴 Non conveniente

## Setup

```bash
# 1. Installa le dipendenze
npm install

# 2. Configura le variabili d'ambiente
cp .env.example .env
# Modifica DATABASE_URL, NEXTAUTH_SECRET e (quando disponibile) MARKET_PROVIDER

# 3. Genera il client Prisma e applica lo schema al database PostgreSQL
npx prisma generate
npx prisma migrate dev --name init

# 4. Avvia l'app in sviluppo
npm run dev
```

L'app sarà disponibile su `http://localhost:3000`.

## Database

Tabelle definite in `prisma/schema.prisma`:

`User`, `Account`, `Session` (NextAuth) · `Player` · `PlayerPrice` · `PriceHistory` · `Watchlist` · `MarketScan` · `Notification` · `Statistic`

## API REST

Endpoint principali (tutti sotto `/api`):

| Metodo | Endpoint | Descrizione |
|---|---|---|
| GET | `/api/players/search` | Ricerca giocatori con filtri |
| GET | `/api/players/[id]/price` | Prezzo corrente di una carta |
| GET | `/api/players/[id]/history?range=24h\|7d\|30d` | Storico prezzi |
| GET | `/api/sniper` | Occasioni ordinate per profitto |
| GET/POST/PATCH | `/api/watchlist` | Gestione watchlist |
| DELETE | `/api/watchlist/[id]` | Rimozione da watchlist |
| GET | `/api/stats/today` | Statistiche giornaliere |
| POST | `/api/calculator` | Calcolo profitto/ROI |
| * | `/api/auth/[...nextauth]` | Autenticazione NextAuth |

Ogni endpoint segue il pattern **controller → service → repository/provider**, con validazione Zod degli input.

## Pubblicare su GitHub e deploy su Vercel

Il repository Git è già inizializzato con un commit iniziale (`git log` mostra "Initial commit"). Ti servono solo questi passaggi:

### 1. Crea il repository su GitHub
Vai su https://github.com/new, dai un nome (es. `fc26-market-sniper-pro`), lascialo **vuoto** (senza README/licenza), e crealo.

### 2. Collega e pubblica il codice
Dalla cartella del progetto:

```bash
git remote add origin https://github.com/<tuo-utente>/<nome-repo>.git
git push -u origin main
```

### 3. Importa il progetto su Vercel
1. Vai su https://vercel.com/new e importa il repository appena creato.
2. Vercel rileva automaticamente Next.js (grazie a `vercel.json`).
3. In **Project Settings → Environment Variables**, aggiungi le variabili elencate in `.env.production.example`:
   - `DATABASE_URL` (il tuo PostgreSQL, es. Vercel Postgres, Neon, Supabase)
   - `NEXTAUTH_URL` (l'URL assegnato da Vercel al progetto)
   - `NEXTAUTH_SECRET` (genera con `openssl rand -base64 32`)
   - `MARKET_PROVIDER` (lascia `none` finché non hai una sorgente dati reale)
4. Premi **Deploy**.

### 4. Dopo il primo deploy
Esegui le migrazioni Prisma sul database di produzione (una tantum, da locale puntando a `DATABASE_URL` di produzione):

```bash
npx prisma migrate deploy
```

Da questo momento ogni `git push` su `main` farà un nuovo deploy automatico su Vercel.

## Note importanti

- Nessun dato è inventato o simulato in nessun punto dell'applicazione.
- Ogni punto che richiede dati di mercato passa esclusivamente dal `MarketProvider`.
- L'app è pronta per la produzione dal punto di vista architetturale; per andare live serve solo collegare un provider dati reale e un database PostgreSQL.
