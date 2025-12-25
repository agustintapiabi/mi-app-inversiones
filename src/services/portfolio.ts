import { PrismaClient } from '@prisma/client';
import { getAssetPrice, getExchangeRates, fetchAssetMetadata } from '@/lib/prices';

const prisma = new PrismaClient(); // In a real app, use a singleton instance

// Define types locally/explicitly to avoid Prisma Client generation sync issues in IDE
export type AssetType = 'CRYPTO' | 'STOCK' | 'CEDEAR';

export interface PortfolioAsset {
    id: string;
    portfolioId: string;
    ticker: string;
    quantity: number;
    buyPrice: number;
    type: AssetType;
    sector: string | null;
    industry: string | null;
    region: string | null;
    createdAt: Date;
    updatedAt: Date;

    currentPrice: number;
    totalValue: number;
    pnl: number;
    pnlPercentage: number;
}

export interface PortfolioSummary {
    totalValue: number;
    totalPnl: number;
    assets: PortfolioAsset[];
    currency: 'USD' | 'ARS';
}

/**
 * Get User Portfolio with Live Prices and Calculations
 */
export async function getPortfolio(userId: string, currency: 'USD' | 'ARS' = 'USD'): Promise<PortfolioSummary> {
    const portfolio = await prisma.portfolio.findUnique({
        where: { userId },
        include: { assets: true },
    });

    if (!portfolio) {
        return { totalValue: 0, totalPnl: 0, assets: [], currency };
    }

    const rates = await getExchangeRates();
    // Determine exchange rate to use for conversion
    // If target is ARS, we value everything in ARS.
    //   - Crypto (USD) -> * CCL
    //   - Stock (USD) -> * CCL
    //   - CEDEAR (ARS) -> 1
    // If target is USD, we value everything in USD.
    //   - Crypto (USD) -> 1
    //   - Stock (USD) -> 1
    //   - CEDEAR (ARS) -> / CCL (approx)

    // Simplified logic: standardize everything to USD first, then convert total if needed? 
    // No, let's normalize per asset.

    const usdToArs = rates.usdCcl || 1000; // Fallback

    const enrichedAssets = await Promise.all(
        portfolio.assets.map(async (asset: any) => {
            let rawPrice = await getAssetPrice(asset.ticker, asset.type);

            if (rawPrice === null) rawPrice = 0;

            // Determine asset currency context
            // Crypto & Stock are usually USD. CEDEAR is ARS.
            let priceInTargetCurrency = 0;
            let buyPriceInTargetCurrency = 0;

            if (currency === 'USD') {
                if (asset.type === 'CEDEAR') {
                    priceInTargetCurrency = rawPrice / usdToArs;
                    buyPriceInTargetCurrency = asset.buyPrice / usdToArs; // Assuming buyPrice was stored in ARS for CEDEAR
                } else {
                    priceInTargetCurrency = rawPrice;
                    buyPriceInTargetCurrency = asset.buyPrice; // Assuming buyPrice was stored in USD
                }
            } else {
                // ARS
                if (asset.type === 'CEDEAR') {
                    priceInTargetCurrency = rawPrice;
                    buyPriceInTargetCurrency = asset.buyPrice;
                } else {
                    priceInTargetCurrency = rawPrice * usdToArs;
                    buyPriceInTargetCurrency = asset.buyPrice * usdToArs;
                }
            }

            const totalValue = asset.quantity * priceInTargetCurrency;
            const costBasis = asset.quantity * buyPriceInTargetCurrency;
            const pnl = totalValue - costBasis;
            const pnlPercentage = costBasis === 0 ? 0 : (pnl / costBasis) * 100;

            return {
                ...asset,
                // Ensure explicit type match by casting or just creating object
                // Asset from prisma has: id, portfolioId, ticker, quantity, buyPrice, type, sector, industry, region, createdAt, updatedAt
                // We need to cast 'type' to our local AssetType if necessary, but they should match string-wise.
                type: asset.type as AssetType,
                currentPrice: priceInTargetCurrency,
                totalValue,
                pnl,
                pnlPercentage,
            };
        })
    );

    const totalValue = enrichedAssets.reduce((sum, a) => sum + a.totalValue, 0);
    const totalPnl = enrichedAssets.reduce((sum, a) => sum + a.pnl, 0);

    return {
        totalValue,
        totalPnl,
        assets: enrichedAssets,
        currency,
    };
}

/**
 * Add a new asset to portfolio
 */
export async function addAsset(userId: string, data: { ticker: string; quantity: number; price: number; type: AssetType }) {
    // 1. Get or Create Portfolio
    let portfolio = await prisma.portfolio.findUnique({ where: { userId } });
    if (!portfolio) {
        portfolio = await prisma.portfolio.create({ data: { userId } });
    }

    // 2. Fetch Metadata
    const metadata = await fetchAssetMetadata(data.ticker, data.type);

    // 3. Create Asset
    return prisma.asset.create({
        data: {
            portfolioId: portfolio.id,
            ticker: data.ticker,
            quantity: data.quantity,
            buyPrice: data.price,
            type: data.type,
            sector: metadata.sector,
            industry: metadata.industry,
            region: metadata.region,
        },
    });
}
