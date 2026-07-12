import type { MarketProvider } from './types';
import { NotConfiguredMarketProvider } from './providers/not-configured.provider';
import { RestApiMarketProvider } from './providers/rest-api.provider';

/**
 * Registry/Factory dei provider dati disponibili.
 *
 * Aggiungere qui una nuova entry per collegare una nuova sorgente dati
 * (es. "ea-official", "futbin-authorized", "self-hosted-backend", ...),
 * senza mai modificare i servizi o i componenti che consumano MarketProvider.
 */
type ProviderFactory = () => MarketProvider;

const providerFactories: Record<string, ProviderFactory> = {
  none: () => new NotConfiguredMarketProvider(),

  'rest-api': () => {
    const baseURL = process.env.MARKET_PROVIDER_BASE_URL;
    const apiKey = process.env.MARKET_PROVIDER_API_KEY;

    if (!baseURL) {
      // Fallback sicuro: nessun endpoint configurato -> nessun dato inventato.
      return new NotConfiguredMarketProvider();
    }

    return new RestApiMarketProvider(baseURL, apiKey);
  },

  // Esempio di estensione futura:
  // 'ea-official': () => new EaOfficialMarketProvider(process.env.EA_API_KEY!),
  // 'self-hosted-backend': () => new SelfHostedMarketProvider(process.env.SELF_HOSTED_URL!),
};

let cachedProvider: MarketProvider | null = null;

/**
 * Restituisce l'istanza singleton del provider dati attivo, determinato
 * dalla variabile d'ambiente MARKET_PROVIDER. Questa è l'UNICA funzione
 * che il resto dell'app deve usare per ottenere dati di mercato.
 */
export function getMarketProvider(): MarketProvider {
  if (cachedProvider) return cachedProvider;

  const providerKey = process.env.MARKET_PROVIDER ?? 'none';
  const factory = providerFactories[providerKey] ?? providerFactories.none;

  cachedProvider = factory ? factory() : new NotConfiguredMarketProvider();
  return cachedProvider;
}
