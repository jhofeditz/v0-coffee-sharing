import type React from "react"
import { useActionState, useEffect } from "react"
import { useQueryClient } from '@tanstack/react-query'
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, X } from "lucide-react"
import { createPurchase } from "@/lib/action"
import { useFriendsQuery } from "@/hooks/useFriendsQuery"

export default function PurchaseForm({ onClose }: { onClose: () => void }) {
    const [state, formAction, pending] = useActionState(createPurchase, { successMsg: '', errorMsg: '' })
    const queryClient = useQueryClient()
    const { data: friends } = useFriendsQuery()

    // reload friends if successful
    useEffect(() => {
        queryClient.invalidateQueries({ queryKey: ['purchase'] })
    }, [state.successMsg])

    // close the form if successful
    useEffect(() => {
        if (state.successMsg) {
            onClose()
        }
    }, [state, onClose])

    return (
        <form action={formAction} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="coffee" className="text-amber-800">
                    Coffee Type
                </Label>
                <Input
                    name="coffee"
                    type="text"
                    placeholder="e.g., Latte, Cappuccino, Americano"
                    className="border-amber-200 focus:border-amber-500"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="shop" className="text-amber-800">
                    Coffee Shop
                </Label>
                <Input
                    name="shop"
                    type="text"
                    placeholder="e.g., Starbucks, Local Cafe"
                    className="border-amber-200 focus:border-amber-500"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="cost" className="text-amber-800">
                    Cost ($)
                </Label>
                <Input
                    name="cost"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    className="border-amber-200 focus:border-amber-500"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="paidBy" className="text-amber-800">
                    Who Paid?
                </Label>
                <Select name="paidBy" required>
                    <SelectTrigger className="border-amber-200 focus:border-amber-500">
                        <SelectValue placeholder="Select who paid" />
                    </SelectTrigger>
                    <SelectContent>
                        {friends
                            .filter((friend) => friend.status === "active")
                            .map((friend) => (
                                <SelectItem key={friend._id} value={friend.name}>
                                    {friend.name}
                                </SelectItem>
                            ))}
                    </SelectContent>
                </Select>
            </div>
            {state.errorMsg && <p className="error">{state.errorMsg}</p>}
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
