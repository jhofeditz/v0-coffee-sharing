import { IPurchase } from "@/models/PurchaseModel"
import { useQuery } from '@tanstack/react-query'

const fetchPurchases = async (): Promise<IPurchase[]> => {
    const response = await fetch("/api/purchase");
    if (!response.ok) {
        console.error(`HTTP error! status: ${response.status}`);
    }
    const data: IPurchase[] = await response.json();
    return data
}

export const usePurchasesQuery = () => useQuery({
    queryKey: ['purchase'],
    queryFn: () => fetchPurchases(),
    placeholderData: [],
    initialData: []
})
