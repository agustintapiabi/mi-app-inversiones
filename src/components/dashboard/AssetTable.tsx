"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Asset {
    id: string;
    ticker: string;
    quantity: number;
    currentPrice: number;
    totalValue: number;
    pnl: number;
    pnlPercentage: number;
}

interface AssetTableProps {
    assets: Asset[];
    currency: string;
}

export function AssetTable({ assets, currency }: AssetTableProps) {
    return (
        <Card className="col-span-full">
            <CardHeader>
                <CardTitle>Holdings</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative w-full overflow-auto">
                    <table className="w-full caption-bottom text-sm">
                        <thead className="[&_tr]:border-b">
                            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Symbol</th>
                                <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Qty</th>
                                <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Price</th>
                                <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Value</th>
                                <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">P&L</th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {assets.map((asset) => (
                                <tr key={asset.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <td className="p-4 align-middle font-medium">{asset.ticker}</td>
                                    <td className="p-4 align-middle text-right">{asset.quantity}</td>
                                    <td className="p-4 align-middle text-right">
                                        {currency === 'USD' ? '$' : 'ARS$'}
                                        {asset.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </td>
                                    <td className="p-4 align-middle text-right">
                                        {currency === 'USD' ? '$' : 'ARS$'}
                                        {asset.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </td>
                                    <td className={`p-4 align-middle text-right ${asset.pnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                        {asset.pnlPercentage > 0 ? '+' : ''}{asset.pnlPercentage.toFixed(2)}%
                                        <br />
                                        <span className="text-xs opacity-70">
                                            {asset.pnl > 0 ? '+' : ''}{Math.round(asset.pnl)}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
}
