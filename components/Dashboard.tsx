import type React from "react"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Coffee, Users, DollarSign, RotateCcw, Plus, X, UserPlus, Trash2, History, TrendingUp, Filter } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { IPurchase } from "@/models/PurchaseModel"
import { createPurchase } from "@/lib/action"

// Mock data
const initialMockFriends = [
    { id: "1", name: "You", email: "you@example.com", status: "active" },
    { id: "2", name: "Sarah", email: "sarah@example.com", status: "active" },
    { id: "3", name: "Mike", email: "mike@example.com", status: "active" },
    { id: "4", name: "Emma", email: "emma@example.com", status: "pending" },
    { id: "5", name: "Alex", email: "alex@example.com", status: "active" },
]

function PurchaseForm({
    onClose,
    onSubmit,
    friends,
}: { onClose: () => void; onSubmit: (purchase: any) => void; friends: any[] }) {
    const [coffee, setCoffee] = useState("")
    const [shop, setShop] = useState("")
    const [cost, setCost] = useState("")
    const [paidBy, setPaidBy] = useState("")
    const { toast } = useToast()

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!coffee || !shop || !cost || !paidBy) {
            toast({
                title: "Missing Information",
                description: "Please fill in all fields.",
                variant: "destructive",
            })
            return
        }

        const purchase = {
            id: Date.now().toString(),
            coffee,
            shop,
            cost: Number.parseFloat(cost),
            paidBy,
            date: new Date().toISOString().split("T")[0],
        }

        onSubmit(purchase)
        toast({
            title: "Purchase Added!",
            description: `${coffee} from ${shop} has been recorded.`,
        })
        onClose()
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="coffee" className="text-amber-800">
                    Coffee Type
                </Label>
                <Input
                    id="coffee"
                    type="text"
                    value={coffee}
                    onChange={(e) => setCoffee(e.target.value)}
                    placeholder="e.g., Latte, Cappuccino, Americano"
                    className="border-amber-200 focus:border-amber-500"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="shop" className="text-amber-800">
                    Coffee Shop
                </Label>
                <Input
                    id="shop"
                    type="text"
                    value={shop}
                    onChange={(e) => setShop(e.target.value)}
                    placeholder="e.g., Starbucks, Local Cafe"
                    className="border-amber-200 focus:border-amber-500"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="cost" className="text-amber-800">
                    Cost ($)
                </Label>
                <Input
                    id="cost"
                    type="number"
                    step="0.01"
                    value={cost}
                    onChange={(e) => setCost(e.target.value)}
                    placeholder="0.00"
                    className="border-amber-200 focus:border-amber-500"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="paidBy" className="text-amber-800">
                    Who Paid?
                </Label>
                <Select value={paidBy} onValueChange={setPaidBy}>
                    <SelectTrigger className="border-amber-200 focus:border-amber-500">
                        <SelectValue placeholder="Select who paid" />
                    </SelectTrigger>
                    <SelectContent>
                        {friends
                            .filter((friend) => friend.status === "active")
                            .map((friend) => (
                                <SelectItem key={friend.id} value={friend.name}>
                                    {friend.name}
                                </SelectItem>
                            ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1 bg-amber-700 hover:bg-amber-800 text-white">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Purchase
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                    className="border-amber-700 text-amber-700 hover:bg-amber-100 bg-transparent"
                >
                    <X className="mr-2 h-4 w-4" />
                    Cancel
                </Button>
            </div>
        </form>
    )
}

function FriendManagement({
    friends,
    onAddFriend,
    onRemoveFriend,
    onClose,
}: {
    friends: any[]
    onAddFriend: (email: string) => void
    onRemoveFriend: (friendId: string) => void
    onClose: () => void
}) {
    const [inviteEmail, setInviteEmail] = useState("")
    const { toast } = useToast()

    const handleInvite = (e: React.FormEvent) => {
        e.preventDefault()
        if (!inviteEmail) {
            toast({
                title: "Missing Email",
                description: "Please enter an email address.",
                variant: "destructive",
            })
            return
        }

        // Check if friend already exists
        if (friends.some((friend) => friend.email.toLowerCase() === inviteEmail.toLowerCase())) {
            toast({
                title: "Already Added",
                description: "This person is already in your coffee group.",
                variant: "destructive",
            })
            return
        }

        onAddFriend(inviteEmail)
        setInviteEmail("")
        toast({
            title: "Invitation Sent!",
            description: `Invited ${inviteEmail} to join your coffee group.`,
        })
    }

    const handleRemove = (friendId: string, friendName: string) => {
        if (friendName === "You") {
            toast({
                title: "Cannot Remove",
                description: "You cannot remove yourself from the group.",
                variant: "destructive",
            })
            return
        }

        onRemoveFriend(friendId)
        toast({
            title: "Friend Removed",
            description: `${friendName} has been removed from your coffee group.`,
        })
    }

    return (
        <div className="space-y-6">
            {/* Invite Section */}
            <div>
                <h3 className="text-lg font-semibold text-amber-900 mb-3">Invite Friends</h3>
                <form onSubmit={handleInvite} className="flex gap-2">
                    <Input
                        type="email"
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                        placeholder="friend@example.com"
                        className="flex-1 border-amber-200 focus:border-amber-500"
                    />
                    <Button type="submit" className="bg-amber-700 hover:bg-amber-800 text-white">
                        <UserPlus className="mr-2 h-4 w-4" />
                        Invite
                    </Button>
                </form>
            </div>

            {/* Friends List */}
            <div>
                <h3 className="text-lg font-semibold text-amber-900 mb-3">Coffee Group Members</h3>
                <div className="space-y-2">
                    {friends.map((friend) => (
                        <div key={friend.id} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center">
                                    <span className="text-amber-800 font-semibold text-sm">{friend.name.charAt(0).toUpperCase()}</span>
                                </div>
                                <div>
                                    <p className="font-medium text-amber-900">{friend.name}</p>
                                    <p className="text-sm text-amber-700">{friend.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Badge
                                    variant={friend.status === "active" ? "default" : "secondary"}
                                    className={
                                        friend.status === "active" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                                    }
                                >
                                    {friend.status}
                                </Badge>
                                {friend.name !== "You" && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleRemove(friend.id, friend.name)}
                                        className="border-red-200 text-red-600 hover:bg-red-50"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex justify-end">
                <Button
                    variant="outline"
                    onClick={onClose}
                    className="border-amber-700 text-amber-700 hover:bg-amber-100 bg-transparent"
                >
                    Done
                </Button>
            </div>
        </div>
    )
}

function PurchaseHistoryDashboard({ purchases, friends }: { purchases: any[]; friends: any[] }) {
    const [filterPerson, setFilterPerson] = useState("all")
    const [filterDateRange, setFilterDateRange] = useState("all")
    const [sortBy, setSortBy] = useState("date-desc")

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
                                            <SelectItem key={friend.id} value={friend.name}>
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
                                    key={purchase.id}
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



export default function Dashboard() {
    const { user, logout } = useAuth()
    const [purchases, setPurchases] = useState<IPurchase[]>([])
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [friends, setFriends] = useState(initialMockFriends)
    const [isFriendsDialogOpen, setIsFriendsDialogOpen] = useState(false)
    const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("/api/purchase");
                if (!response.ok) {
                    console.error(`HTTP error! status: ${response.status}`);
                }
                const data: IPurchase[] = await response.json();
                setPurchases(data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);
    const handleAddPurchase = (purchase: any) => {
        createPurchase(purchase)
        setPurchases((prev) => [purchase, ...(prev ?? [])]);
    }

    const handleAddFriend = (email: string) => {
        const newFriend = {
            id: Date.now().toString(),
            name: email.split("@")[0],
            email: email,
            status: "pending",
        }
        setFriends((prev) => [...prev, newFriend])
    }

    const handleRemoveFriend = (friendId: string) => {
        setFriends((prev) => prev.filter((friend) => friend.id !== friendId))
    }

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
                        <span className="text-amber-800">Welcome, {user?.name}!</span>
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
                            <PurchaseForm onClose={() => setIsDialogOpen(false)} onSubmit={handleAddPurchase} friends={friends} />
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
                                friends={friends}
                                onAddFriend={handleAddFriend}
                                onRemoveFriend={handleRemoveFriend}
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
                            <PurchaseHistoryDashboard purchases={purchases} friends={friends} />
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
                                {purchases.slice(0, 3).map((purchase) => (
                                    <div key={purchase.id} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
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
