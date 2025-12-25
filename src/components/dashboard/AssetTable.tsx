"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Placeholder data
const assets = [
    { symbol: "AAPL", amount: 10, price: 150.00, value: 1500.00, change: "+2.5%" },
    { symbol: "BTC", amount: 0.5, price: 45000.00, value: 22500.00, change: "-1.2%" },
];

export function AssetTable() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Your Assets</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative w-full overflow-auto">
                    <table className="w-full caption-bottom text-sm">
                        <thead className="[&_tr]:border-b">
                            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Symbol</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Amount</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Price</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Value</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Change</th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {assets.map((asset) => (
                                <tr key={asset.symbol} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <td className="p-4 align-middle font-medium">{asset.symbol}</td>
                                    <td className="p-4 align-middle">{asset.amount}</td>
                                    <td className="p-4 align-middle">${asset.price.toLocaleString()}</td>
                                    <td className="p-4 align-middle">${asset.value.toLocaleString()}</td>
                                    <td className={`p-4 align-middle ${asset.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                                        {asset.change}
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
