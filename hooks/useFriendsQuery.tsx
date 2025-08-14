import { IUser } from "@/models/UserModel"
import { useQuery } from '@tanstack/react-query'

const fetchFriends = async (): Promise<IUser[]> => {
    const response = await fetch("/api/user");
    if (!response.ok) {
        console.error(`HTTP error! status: ${response.status}`);
    }
    const data: IUser[] = await response.json();
    return data
}

export const useFriendsQuery = () => useQuery({
    queryKey: ['friends'],
    queryFn: () => fetchFriends(),
    placeholderData: [],
    initialData: []
})
