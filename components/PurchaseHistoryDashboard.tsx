import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Coffee, Users, DollarSign, TrendingUp, Filter } from "lucide-react"
import { useFriendsQuery } from "@/hooks/useFriendsQuery"
import { usePurchasesQuery } from "@/hooks/usePurchasesQuery"

export default function PurchaseHistoryDashboard() {
    const [filterPerson, setFilterPerson] = useState("all")
    const [filterDateRange, setFilterDateRange] = useState("all")
    const [sortBy, setSortBy] = useState("date-desc")
    const { data: friends } = useFriendsQuery()
    const { data: purchases } = usePurchasesQuery()

    // Filter and sort purchases
    const filteredPurchases = purchases
        .filter((purchase) => {
            if (filterPerson !== "all" && purchase.paidBy !== filterPerson) return false

            if (filterDateRange !== "all") {
                const purchaseDate = new Date(purchase.date)
                const now = new Date()
                const daysAgo = {
                    "7days": 7,
                    "30days": 30,
                    "90days": 90,
                }[filterDateRange]

                if (daysAgo) {
                    const cutoffDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000)
                    if (purchaseDate < cutoffDate) return false
                }
            }

            return true
        })
        .sort((a, b) => {
            switch (sortBy) {
                case "date-desc":
                    return new Date(b.date).getTime() - new Date(a.date).getTime()
                case "date-asc":
                    return new Date(a.date).getTime() - new Date(b.date).getTime()
                case "cost-desc":
                    return b.cost - a.cost
                case "cost-asc":
                    return a.cost - b.cost
                case "coffee":
                    return a.coffee.localeCompare(b.coffee)
                case "shop":
                    return a.shop.localeCompare(b.shop)
                default:
                    return 0
            }
        })

    // Calculate analytics
    const analytics = {
        totalSpent: filteredPurchases.reduce((sum, p) => sum + p.cost, 0),
        averageCost:
            filteredPurchases.length > 0
                ? filteredPurchases.reduce((sum, p) => sum + p.cost, 0) / filteredPurchases.length
                : 0,
        mostPopularCoffee: filteredPurchases.reduce(
            (acc, p) => {
                acc[p.coffee] = (acc[p.coffee] || 0) + 1
                return acc
            },
            {} as Record<string, number>,
        ),
        mostPopularShop: filteredPurchases.reduce(
            (acc, p) => {
                acc[p.shop] = (acc[p.shop] || 0) + 1
                return acc
            },
            {} as Record<string, number>,
        ),
        spendingByPerson: filteredPurchases.reduce(
            (acc, p) => {
                acc[p.paidBy] = (acc[p.paidBy] || 0) + p.cost
                return acc
            },
            {} as Record<string, number>,
        ),
    }

    const topCoffee = Object.entries(analytics.mostPopularCoffee).sort(([, a], [, b]) => (b as number) - (a as number))[0]
    const topShop = Object.entries(analytics.mostPopularShop).sort(([, a], [, b]) => (b as number) - (a as number))[0]

    return (
        <div className="space-y-6">
            {/* Analytics Overview */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                    <CardContent className="p-4 text-center">
                        <DollarSign className="h-8 w-8 text-amber-700 mx-auto mb-2" />
                        <p className="text-lg font-bold text-amber-700">${analytics.totalSpent.toFixed(2)}</p>
                        <p className="text-sm text-amber-600">Total Filtered</p>
                    </CardContent>
                </Card>

                <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                    <CardContent className="p-4 text-center">
                        <TrendingUp className="h-8 w-8 text-amber-700 mx-auto mb-2" />
                        <p className="text-lg font-bold text-amber-700">${analytics.averageCost.toFixed(2)}</p>
                        <p className="text-sm text-amber-600">Average Cost</p>
                    </CardContent>
                </Card>

                <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                    <CardContent className="p-4 text-center">
                        <Coffee className="h-8 w-8 text-amber-700 mx-auto mb-2" />
                        <p className="text-lg font-bold text-amber-700">{topCoffee?.[0] || "N/A"}</p>
                        <p className="text-sm text-amber-600">Top Coffee ({(topCoffee?.[1] as number) || 0}x)</p>
                    </CardContent>
                </Card>

                <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                    <CardContent className="p-4 text-center">
                        <Users className="h-8 w-8 text-amber-700 mx-auto mb-2" />
                        <p className="text-lg font-bold text-amber-700">{topShop?.[0] || "N/A"}</p>
                        <p className="text-sm text-amber-600">Top Shop ({(topShop?.[1] as number) || 0}x)</p>
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                <CardHeader>
                    <CardTitle className="text-amber-900 flex items-center gap-2">
                        <Filter className="h-5 w-5" />
                        Filters & Sorting
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label className="text-amber-800">Filter by Person</Label>
                            <Select value={filterPerson} onValueChange={setFilterPerson}>
                                <SelectTrigger className="border-amber-200">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All People</SelectItem>
                                    {friends
                                        .filter((f) => f.status === "active")
                                        .map((friend) => (
                                            <SelectItem key={friend._id} value={friend.name}>
                                                {friend.name}
                                            </SelectItem>
                                        ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-amber-800">Date Range</Label>
                            <Select value={filterDateRange} onValueChange={setFilterDateRange}>
                                <SelectTrigger className="border-amber-200">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Time</SelectItem>
                                    <SelectItem value="7days">Last 7 Days</SelectItem>
                                    <SelectItem value="30days">Last 30 Days</SelectItem>
                                    <SelectItem value="90days">Last 90 Days</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-amber-800">Sort By</Label>
                            <Select value={sortBy} onValueChange={setSortBy}>
                                <SelectTrigger className="border-amber-200">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="date-desc">Date (Newest First)</SelectItem>
                                    <SelectItem value="date-asc">Date (Oldest First)</SelectItem>
                                    <SelectItem value="cost-desc">Cost (Highest First)</SelectItem>
                                    <SelectItem value="cost-asc">Cost (Lowest First)</SelectItem>
                                    <SelectItem value="coffee">Coffee Type (A-Z)</SelectItem>
                                    <SelectItem value="shop">Shop Name (A-Z)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Purchase History List */}
            <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                <CardHeader>
                    <CardTitle className="text-amber-900">
                        Purchase History ({filteredPurchases.length} {filteredPurchases.length === 1 ? "purchase" : "purchases"})
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {filteredPurchases.length === 0 ? (
                        <div className="text-center py-8 text-amber-600">
                            <Coffee className="h-12 w-12 mx-auto mb-4 opacity-50" />
                            <p>No purchases found matching your filters.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredPurchases.map((purchase) => (
                                <div
                                    key={purchase._id}
                                    className="flex items-center justify-between p-4 bg-amber-50 rounded-lg border border-amber-100"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-amber-200 rounded-full flex items-center justify-center">
                                            <Coffee className="h-5 w-5 text-amber-700" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-amber-900">{purchase.coffee}</p>
                                            <p className="text-sm text-amber-700">{purchase.shop}</p>
                                            <p className="text-xs text-amber-600">
                                                {new Date(purchase.date).toLocaleDateString("en-US", {
                                                    weekday: "short",
                                                    year: "numeric",
                                                    month: "short",
                                                    day: "numeric",
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-amber-900 text-lg">${purchase.cost.toFixed(2)}</p>
                                        <Badge variant="outline" className="border-amber-300 text-amber-700">
                                            {purchase.paidBy}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Spending Breakdown */}
            {Object.keys(analytics.spendingByPerson).length > 0 && (
                <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                    <CardHeader>
                        <CardTitle className="text-amber-900">Spending Breakdown (Filtered Period)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {Object.entries(analytics.spendingByPerson)
                                .sort(([, a], [, b]) => (b as number) - (a as number))
                                .map(([person, amount]) => {
                                    const amt = amount as number;
                                    const percentage = (amt / analytics.totalSpent) * 100;
                                    return (
                                        <div key={person} className="space-y-2">
                                            <div className="flex justify-between items-center">
                                                <span className="font-medium text-amber-900">{person}</span>
                                                <span className="text-amber-700">
                                                    ${amt.toFixed(2)} ({percentage.toFixed(1)}%)
                                                </span>
                                            </div>
                                            <div className="w-full bg-amber-100 rounded-full h-2">
                                                <div
                                                    className="bg-amber-600 h-2 rounded-full transition-all duration-300"
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
