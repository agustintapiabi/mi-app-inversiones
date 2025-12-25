"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

export function CurrencyToggle() {
    const [currency, setCurrency] = useState<"USD" | "ARS">("USD");

    return (
        <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Currency:</span>
            <div className="flex rounded-md border bg-background">
                <Button
                    variant={currency === "USD" ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setCurrency("USD")}
                    className="h-8 rounded-r-none"
                >
                    USD
                </Button>
                <Button
                    variant={currency === "ARS" ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setCurrency("ARS")}
                    className="h-8 rounded-l-none"
                >
                    ARS
                </Button>
            </div>
        </div>
    );
}
