import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart2, Shield, Globe } from "lucide-react";

export function HeroSection() {
    return (
        <section className="relative overflow-hidden pt-20 pb-32 md:pt-32 md:pb-48">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                            Master Your Wealth
                        </h1>
                        <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                            Real-time tracking, multicurrency support, and advanced analytics for the modern investor.
                        </p>
                    </div>
                    <div className="space-x-4">
                        <Link href="/dashboard">
                            <Button size="lg" className="h-12 px-8">
                                Get Started
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                        <Link href="#features">
                            <Button variant="outline" size="lg" className="h-12 px-8">
                                Learn More
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-black bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        </section>
    );
}
