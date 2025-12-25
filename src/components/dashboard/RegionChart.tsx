"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
    { region: "US", value: 65, color: "#8884d8" },
    { region: "Europe", value: 20, color: "#82ca9d" },
    { region: "Asia", value: 10, color: "#ffc658" },
    { region: "Emerging", value: 5, color: "#ff8042" },
];

export function RegionChart() {
    return (
        <Card className="col-span-2">
            <CardHeader>
                <CardTitle>Regional Exposure</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data} layout="vertical">
                            <XAxis type="number" hide />
                            <YAxis dataKey="region" type="category" width={80} />
                            <Tooltip
                                formatter={(value: number) => `${value}%`}
                            />
                            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
