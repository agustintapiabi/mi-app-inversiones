import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getPortfolio } from "@/services/portfolio";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { AllocationChart } from "@/components/dashboard/AllocationChart";
import { RegionChart } from "@/components/dashboard/RegionChart";
import { HistoryChart } from "@/components/dashboard/HistoryChart";
import { AssetTable } from "@/components/dashboard/AssetTable";
import { CurrencyToggle } from "@/components/dashboard/CurrencyToggle";
import { AddAssetForm } from "@/components/dashboard/AddAssetForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { LogOut } from "lucide-react";

export default async function DashboardPage(props: { searchParams?: Promise<{ currency?: string }> }) {
    const searchParams = await props.searchParams;
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/api/auth/signin");
    }

    const currency = (searchParams?.currency === 'ARS' ? 'ARS' : 'USD');
    // @ts-ignore
    const portfolio = await getPortfolio(session.user.id, currency);

    // Ideally pass history data too. For now we use DateRangePicker to fetch (client) or mock
    // To keep it simple, we pass an empty history array or mock data to HistoryChart
    // Real implementation would fetch based on params.
    const historyData = [
        // Mock history
        { date: '2025-01-01', value: 10000 },
        { date: '2025-01-02', value: 10200 },
        { date: '2025-01-03', value: 10100 },
        { date: '2025-01-04', value: 10500 },
    ]; // In a real app, call usage of getPortfolioHistory

    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <div className="flex items-center space-x-2">
                    <CurrencyToggle />
                    <AddAssetForm />
                    <Link href="/api/auth/signout">
                        <Button variant="ghost" size="icon">
                            <LogOut className="h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </div>

            {portfolio.assets.length === 0 ? (
                <EmptyState />
            ) : (
                <>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Net Worth</CardTitle>
                                <span className="text-2xl font-bold text-muted-foreground">$</span>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {currency === 'USD' ? '$' : 'ARS$'}
                                    {portfolio.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total P&L</CardTitle>
                                <div className={portfolio.totalPnl >= 0 ? "text-green-600" : "text-red-600"}>
                                    {portfolio.totalPnl >= 0 ? "+" : ""}
                                    {((portfolio.totalPnl / (portfolio.totalValue - portfolio.totalPnl)) * 100 || 0).toFixed(2)}%
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className={`text-2xl font-bold ${portfolio.totalPnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    {portfolio.totalPnl >= 0 ? "+" : ""}
                                    {currency === 'USD' ? '$' : 'ARS$'}
                                    {portfolio.totalPnl.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                </div>
                            </CardContent>
                        </Card>
                        {/* Placeholders for other metrics */}
                        <Card>
                            <CardHeader><CardTitle className="text-sm font-medium">Assets</CardTitle></CardHeader>
                            <CardContent><div className="text-2xl font-bold">{portfolio.assets.length}</div></CardContent>
                        </Card>
                        <Card>
                            <CardHeader><CardTitle className="text-sm font-medium">Best Performer</CardTitle></CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{[...portfolio.assets].sort((a, b) => b.pnlPercentage - a.pnlPercentage)[0]?.ticker || '-'}</div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                        <div className="col-span-4">
                            <HistoryChart data={historyData} />
                        </div>
                        <div className="col-span-3">
                            <AllocationChart assets={portfolio.assets} groupBy="sector" />
                        </div>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        <RegionChart assets={portfolio.assets} />
                        {/* Maybe an Industry chart here too? */}
                    </div>

                    <AssetTable assets={portfolio.assets} currency={currency} />
                </>
            )}
        </div>
    );
}
