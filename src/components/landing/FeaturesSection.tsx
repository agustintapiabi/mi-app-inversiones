import { BarChart2, Globe, Shield, Wallet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
    {
        title: "Real-time Analytics",
        description: "Track your portfolio performance with live market data updates.",
        icon: BarChart2,
    },
    {
        title: "Multi-Currency",
        description: "Seamlessly handle assets in USD, ARS, EUR, and more.",
        icon: Globe,
    },
    {
        title: "Bank-Grade Security",
        description: "Your financial data is encrypted and protected.",
        icon: Shield,
    },
    {
        title: "Asset Management",
        description: "Easily organize stocks, crypto, and cash positions.",
        icon: Wallet,
    },
];

export function FeaturesSection() {
    return (
        <section id="features" className="py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900/50">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                            Powerful Features
                        </h2>
                        <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                            Everything you need to manage your investments in one place.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => (
                        <Card key={feature.title} className="bg-background">
                            <CardHeader>
                                <feature.icon className="h-10 w-10 text-primary mb-2" />
                                <CardTitle>{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {feature.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
