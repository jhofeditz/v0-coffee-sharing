import type React from "react"
import { useActionState, useEffect, useState } from "react"
import { useQueryClient } from '@tanstack/react-query'
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { UserPlus, Trash2 } from "lucide-react"
import { createFriend, removeFriend } from "@/lib/action"
import { useFriendsQuery } from "@/hooks/useFriendsQuery"

export default function FriendManagement({ user, onClose }: { user: string, onClose: () => void }) {
    const [createState, createAction, pending] = useActionState(createFriend, { successMsg: '', errorMsg: '' })
    const [friendFormStatus, setFriendFormStatus] = useState({ successMsg: '', errorMsg: '' })
    const queryClient = useQueryClient()
    const { data: friends } = useFriendsQuery()

    // reload friends if successful
    useEffect(() => {
        queryClient.invalidateQueries({ queryKey: ['friends'] })
    }, [createState.successMsg])

    const handleRemove = async (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        // @ts-ignore
        const result = await removeFriend(e?.target?.value);
        setFriendFormStatus(result)
        queryClient.invalidateQueries({ queryKey: ['friends'] });
    }


    return (
        <div className="space-y-6">
            {/* Invite Section */}
            <div>
                <h3 className="text-lg font-semibold text-amber-900 mb-3">Invite Friends</h3>
                <form action={createAction} className="flex gap-2">
                    <Input
                        name="email"
                        type="email"
                        placeholder="friend@example.com"
                        className="flex-1 border-amber-200 focus:border-amber-500"
                    />
                    <Button type="submit" className="bg-amber-700 hover:bg-amber-800 text-white">
                        <UserPlus className="mr-2 h-4 w-4" />
                        Invite
                    </Button>
                </form>
            </div>
            {!pending && createState.successMsg && <p className="text-green-600">{createState.successMsg}</p>}
            {!pending && createState.errorMsg && <p className="text-red-600">{createState.errorMsg}</p>}
            {friendFormStatus.successMsg && <p className="text-green-600">{friendFormStatus.successMsg}</p>}
            {friendFormStatus.errorMsg && <p className="text-red-600">{friendFormStatus.errorMsg}</p>}
            {/* Friends List */}
            <div>
                <h3 className="text-lg font-semibold text-amber-900 mb-3">Coffee Group Members</h3>
                <div className="space-y-2">
                    {friends && friends.map((friend) => (
                        <div key={friend._id} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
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
                                {friend.email !== user && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        value={friend.email}
                                        onClick={(e) => handleRemove(e)}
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