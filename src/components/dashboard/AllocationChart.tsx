"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMemo } from "react";

interface Asset {
    ticker: string;
    type: string;
    totalValue: number;
    sector?: string | null;
}

interface AllocationChartProps {
    assets: Asset[];
    groupBy?: "sector" | "type";
}

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#82ca9d"];

export function AllocationChart({ assets, groupBy = "type" }: AllocationChartProps) {
    const data = useMemo(() => {
        const map = new Map<string, number>();

        assets.forEach((asset) => {
            const key = (groupBy === "sector" ? asset.sector : asset.type) || "Other";
            const current = map.get(key) || 0;
            map.set(key, current + asset.totalValue);
        });

        return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
    }, [assets, groupBy]);

    return (
        <Card className="col-span-full lg:col-span-3">
            <CardHeader>
                <CardTitle>Allocation by {groupBy === "sector" ? "Sector" : "Type"}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(value: any) => `$${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
                            />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
