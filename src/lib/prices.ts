import yahooFinance from 'yahoo-finance2';
import { AssetType } from '@prisma/client';

export interface AssetMetadata {
  sector?: string;
  industry?: string;
  region?: string;
}

export interface ExchangeRates {
  usdMep: number;
  usdCcl: number;
  usdBlue: number;
  usdOfficial: number;
}

// Disable Yahoo Finance validation to avoid some errors


/**
 * Fetch Crypto Price from CoinGecko
 */
export async function getCryptoPrice(ticker: string): Promise<number | null> {
  try {
    // Map common tickers to CoinGecko IDs if necessary, or assume ticker is ID
    // ideally we use a mapping service, but for now let's try to use ticker directly or lowercase
    const id = ticker.toLowerCase();
    const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd`);
    const data = await response.json();
    return data[id]?.usd || null;
  } catch (error) {
    console.error(`Error fetching crypto price for ${ticker}:`, error);
    return null;
  }
}

/**
 * Fetch Stock/CEDEAR Price from Yahoo Finance
 */
export async function getStockPrice(ticker: string): Promise<number | null> {
  try {
    const quote = await yahooFinance.quote(ticker) as unknown as Record<string, number>;
    return quote.regularMarketPrice || null;
  } catch (error) {
    console.error(`Error fetching stock price for ${ticker}:`, error);
    return null;
  }
}

/**
 * Fetch Asset Metadata (Sector, Industry, Region)
 */
export async function fetchAssetMetadata(ticker: string, type: AssetType): Promise<AssetMetadata> {
  if (type === 'CRYPTO') {
    return { sector: 'Technology', industry: 'Cryptocurrency', region: 'Global' };
  }

  try {
    let searchTicker = ticker;
    // Handle CEDEARs: Strip .BA and fetch underlying
    if (type === 'CEDEAR' && ticker.endsWith('.BA')) {
      searchTicker = ticker.replace('.BA', '');
    }

    const summary = await yahooFinance.quoteSummary(searchTicker, { modules: ['assetProfile'] }) as unknown as { assetProfile: any };
    const profile = summary.assetProfile;

    return {
      sector: profile?.sector || 'Unknown',
      industry: profile?.industry || 'Unknown',
      region: profile?.country || 'Unknown', // Using country as region proxy
    };
  } catch (error) {
    console.error(`Error fetching metadata for ${ticker}:`, error);
    return {};
  }
}

/**
 * Fetch Exchange Rates (Dolar MEP/CCL)
 */
export async function getExchangeRates(): Promise<ExchangeRates> {
  try {
    const response = await fetch('https://dolarapi.com/v1/dolares');
    const data = await response.json();

    const findRate = (name: string) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const rate = data.find((d: any) => d.casa === name);
      return rate ? (rate.compra + rate.venta) / 2 : 0; // Avg
    };

    return {
      usdMep: findRate('bolsa'),
      usdCcl: findRate('contadoconliqui'),
      usdBlue: findRate('blue'),
      usdOfficial: findRate('oficial'),
    };
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    return { usdMep: 0, usdCcl: 0, usdBlue: 0, usdOfficial: 0 };
  }
}

/**
 * Unified Price Fetcher
 */
export async function getAssetPrice(ticker: string, type: AssetType): Promise<number | null> {
  if (type === 'CRYPTO') return getCryptoPrice(ticker);
  return getStockPrice(ticker);
}
