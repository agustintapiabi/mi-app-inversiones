import { ShieldCheck } from "lucide-react";

export function SecuritySection() {
    return (
        <section className="py-12 md:py-24 lg:py-32 border-t">
            <div className="container px-4 md:px-6">
                <div className="grid gap-10 lg:grid-cols-2 items-center">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                            Security First Approach
                        </h2>
                        <p className="text-gray-500 md:text-xl/relaxed dark:text-gray-400">
                            We prioritize your data privacy and security. Your financial information is encrypted end-to-end and we never store sensitive credentials.
                        </p>
                        <ul className="grid gap-2 py-4">
                            <li className="flex items-center gap-2">
                                <ShieldCheck className="h-5 w-5 text-green-500" />
                                <span>End-to-end encryption</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <ShieldCheck className="h-5 w-5 text-green-500" />
                                <span>No third-party data sharing</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <ShieldCheck className="h-5 w-5 text-green-500" />
                                <span>Secure NextAuth authentication</span>
                            </li>
                        </ul>
                    </div>
                    <div className="flex justify-center">
                        <div className="relative w-full max-w-[400px] aspect-square rounded-full bg-gradient-to-tr from-blue-500/20 to-purple-500/20 animate-pulse flex items-center justify-center">
                            <ShieldCheck className="w-32 h-32 text-primary" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
