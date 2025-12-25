"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMemo } from "react";

interface Asset {
    region?: string | null;
    totalValue: number;
}

interface RegionChartProps {
    assets: Asset[];
}

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#0088FE"];

export function RegionChart({ assets }: RegionChartProps) {
    const data = useMemo(() => {
        const total = assets.reduce((sum, a) => sum + a.totalValue, 0);
        if (total === 0) return [];

        const map = new Map<string, number>();

        assets.forEach((asset) => {
            const key = asset.region || "Global";
            const current = map.get(key) || 0;
            map.set(key, current + asset.totalValue);
        });

        return Array.from(map.entries())
            .map(([region, value]) => ({
                region,
                value: Math.round((value / total) * 100)
            }))
            .sort((a, b) => b.value - a.value);
    }, [assets]);

    return (
        <Card className="col-span-full md:col-span-1">
            <CardHeader>
                <CardTitle>Regional Exposure</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        {data.length > 0 ? (
                            <BarChart data={data} layout="vertical" margin={{ left: 10, right: 10 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="region" type="category" width={80} tick={{ fontSize: 12 }} />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    formatter={(value: any) => [`${value}%`, 'Exposure']}
                                />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        ) : (
                            <div className="flex h-full items-center justify-center text-muted-foreground">
                                No data
                            </div>
                        )}

                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
