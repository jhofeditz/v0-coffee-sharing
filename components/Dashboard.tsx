import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Coffee, Users, DollarSign, RotateCcw, History } from "lucide-react"
import PurchaseForm from "@/components/PurchaseForm"
import FriendManagement from "@/components/FriendManagement"
import PurchaseHistoryDashboard from "@/components/PurchaseHistoryDashboard"
import { useFriendsQuery } from "@/hooks/useFriendsQuery"
import { usePurchasesQuery } from "@/hooks/usePurchasesQuery"

export default function Dashboard({ user, logout }: { user: string, logout: () => void }) {
    const { data: friends } = useFriendsQuery()
    const { data: purchases } = usePurchasesQuery()
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [isFriendsDialogOpen, setIsFriendsDialogOpen] = useState(false)
    const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false)

    // Calculate stats from actual data
    const activeFriends = friends.filter((friend) => friend.status === "active")
    const totalSpent = purchases.reduce((sum, purchase) => sum + purchase.cost, 0)
    const totalPurchases = purchases.length

    // Turn rotation logic
    const calculateTurnRotation = () => {
        if (activeFriends.length === 0) return { nextPerson: "No friends", paymentStats: [] }

        const paymentStats = activeFriends.map((friend) => {
            const friendPurchases = purchases.filter((p) => p.paidBy === friend.name)
            const totalPaid = friendPurchases.reduce((sum, p) => sum + p.cost, 0)
            const purchaseCount = friendPurchases.length
            const lastPurchaseDate =
                friendPurchases && friendPurchases.length > 0 ? Math.max(...friendPurchases.map((p) => new Date(p.date).getTime())) : 0

            return {
                name: friend.name,
                totalPaid,
                purchaseCount,
                lastPurchaseDate,
                averagePerPurchase: purchaseCount > 0 ? totalPaid / purchaseCount : 0,
            }
        })

        const sortedByTurn = [...paymentStats].sort((a, b) => {
            if (a.purchaseCount !== b.purchaseCount) {
                return a.purchaseCount - b.purchaseCount
            }
            if (Math.abs(a.totalPaid - b.totalPaid) > 0.01) {
                return a.totalPaid - b.totalPaid
            }
            return a.lastPurchaseDate - b.lastPurchaseDate
        })

        return {
            nextPerson: sortedByTurn[0]?.name || "No one",
            paymentStats: paymentStats.sort((a, b) => b.totalPaid - a.totalPaid),
        }
    }

    const { nextPerson, paymentStats } = calculateTurnRotation()
    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
            {/* Header */}
            <header className="container mx-auto px-4 py-6">
                <nav className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Coffee className="h-8 w-8 text-amber-700" />
                        <span className="text-xl font-bold text-amber-900">Coffee Tracker</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-amber-800">Welcome, {user}!</span>
                        <Button
                            variant="outline"
                            onClick={logout}
                            className="border-amber-700 text-amber-700 hover:bg-amber-100 bg-transparent"
                        >
                            Sign Out
                        </Button>
                    </div>
                </nav>
            </header>

            {/* Main Dashboard */}
            <div className="container mx-auto px-4 py-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card
                        className="bg-white/70 backdrop-blur-sm border-amber-200 cursor-pointer hover:shadow-lg transition-shadow"
                        onClick={() => setIsFriendsDialogOpen(true)}
                    >
                        <CardContent className="p-6 text-center">
                            <Users className="h-12 w-12 text-amber-700 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-amber-900 mb-2">Friends</h3>
                            <p className="text-2xl font-bold text-amber-700">{activeFriends.length}</p>
                            <p className="text-xs text-amber-600 mt-1">Click to manage</p>
                        </CardContent>
                    </Card>

                    <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                        <CardContent className="p-6 text-center">
                            <Coffee className="h-12 w-12 text-amber-700 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-amber-900 mb-2">Total Purchases</h3>
                            <p className="text-2xl font-bold text-amber-700">{totalPurchases}</p>
                        </CardContent>
                    </Card>

                    <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                        <CardContent className="p-6 text-center">
                            <DollarSign className="h-12 w-12 text-amber-700 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-amber-900 mb-2">Total Spent</h3>
                            <p className="text-2xl font-bold text-amber-700">${totalSpent.toFixed(2)}</p>
                        </CardContent>
                    </Card>

                    <Card className="bg-white/70 backdrop-blur-sm border-amber-200 relative group">
                        <CardContent className="p-6 text-center">
                            <RotateCcw className="h-12 w-12 text-amber-700 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-amber-900 mb-2">Next Turn</h3>
                            <p className="text-lg font-semibold text-amber-700">{nextPerson}</p>
                            {paymentStats.length > 0 && (
                                <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-sm border border-amber-200 rounded-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity z-10 mt-2">
                                    <h4 className="text-sm font-semibold text-amber-900 mb-2">Payment Summary</h4>
                                    <div className="space-y-1 text-xs">
                                        {paymentStats.map((stat) => (
                                            <div key={stat.name} className="flex justify-between text-amber-700">
                                                <span>{stat.name}:</span>
                                                <span>
                                                    ${stat.totalPaid.toFixed(2)} ({stat.purchaseCount}x)
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Payment fairness indicator */}
                {paymentStats.length > 1 && (
                    <Card className="bg-white/70 backdrop-blur-sm border-amber-200 mb-8">
                        <CardContent className="p-6">
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {paymentStats.map((stat) => {
                                    const averageSpent = totalSpent / activeFriends.length
                                    const difference = stat.totalPaid - averageSpent
                                    const isOwed = difference < -1
                                    const isOwing = difference > 1

                                    return (
                                        <div key={stat.name} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center">
                                                    <span className="text-amber-800 font-semibold text-sm">
                                                        {stat.name.charAt(0).toUpperCase()}
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="font-medium text-amber-900">{stat.name}</p>
                                                    <p className="text-sm text-amber-700">{stat.purchaseCount} purchases</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-amber-900">${stat.totalPaid.toFixed(2)}</p>
                                                {isOwed && <p className="text-xs text-red-600">Owes ${Math.abs(difference).toFixed(2)}</p>}
                                                {isOwing && <p className="text-xs text-green-600">Overpaid ${difference.toFixed(2)}</p>}
                                                {!isOwed && !isOwing && <p className="text-xs text-amber-600">Even</p>}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Action buttons section */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-amber-700 hover:bg-amber-800 text-white">
                                <Coffee className="mr-2 h-5 w-5" />
                                Add Purchase
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-white/95 backdrop-blur-sm border-amber-200">
                            <DialogHeader>
                                <DialogTitle className="text-amber-900 flex items-center gap-2">
                                    <Coffee className="h-5 w-5" />
                                    Add Coffee Purchase
                                </DialogTitle>
                            </DialogHeader>
                            <PurchaseForm onClose={() => setIsDialogOpen(false)} />
                        </DialogContent>
                    </Dialog>

                    <Dialog open={isFriendsDialogOpen} onOpenChange={setIsFriendsDialogOpen}>
                        <DialogTrigger asChild>
                            <Button variant="outline" className="border-amber-700 text-amber-700 hover:bg-amber-100 bg-transparent">
                                <Users className="mr-2 h-5 w-5" />
                                Manage Friends
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-white/95 backdrop-blur-sm border-amber-200 max-w-2xl">
                            <DialogHeader>
                                <DialogTitle className="text-amber-900 flex items-center gap-2">
                                    <Users className="h-5 w-5" />
                                    Manage Coffee Group
                                </DialogTitle>
                            </DialogHeader>
                            <FriendManagement
                                user={user}
                                onClose={() => setIsFriendsDialogOpen(false)}
                            />
                        </DialogContent>
                    </Dialog>

                    <Dialog open={isHistoryDialogOpen} onOpenChange={setIsHistoryDialogOpen}>
                        <DialogTrigger asChild>
                            <Button variant="outline" className="border-amber-700 text-amber-700 hover:bg-amber-100 bg-transparent">
                                <History className="mr-2 h-5 w-5" />
                                View History
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-white/95 backdrop-blur-sm border-amber-200 max-w-6xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle className="text-amber-900 flex items-center gap-2">
                                    <History className="h-5 w-5" />
                                    Purchase History & Analytics
                                </DialogTitle>
                            </DialogHeader>
                            <PurchaseHistoryDashboard />
                        </DialogContent>
                    </Dialog>
                </div>

                {/* Recent purchases section */}
                {purchases.length > 0 && (
                    <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <CardTitle className="text-amber-900">Recent Purchases</CardTitle>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setIsHistoryDialogOpen(true)}
                                    className="text-amber-700 hover:text-amber-600"
                                >
                                    View All <History className="ml-1 h-4 w-4" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {purchases.map((purchase) => (
                                    <div key={purchase._id} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <Coffee className="h-5 w-5 text-amber-700" />
                                            <div>
                                                <p className="font-medium text-amber-900">{purchase.coffee}</p>
                                                <p className="text-sm text-amber-700">
                                                    {purchase.shop} • {new Date(purchase.date).toDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-amber-900">${purchase.cost.toFixed(2)}</p>
                                            <p className="text-sm text-amber-700">Paid by {purchase.paidBy}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    )
}
