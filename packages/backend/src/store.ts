import "dotenv/config";

type SwapRec = { 
    id: string; 
    wallet?: string; 
    tokenIn: string; 
    tokenOut: string; 
    amountIn: string; 
    minOut: string; 
    txHash?: string; 
    status:"built"|"submitted"|"confirmed"|"failed"; 
    createdAt: number;
};
const swaps = new Map<string, SwapRec>();
export function saveSwap(rec:SwapRec) { 
    swaps.set(rec.id, rec); 
}

export function updateSwap(id: string, patch: Partial<SwapRec>) {
    const prev = swaps.get(id);
    if(!prev) return;
    swaps.set(id, {...prev, ...patch});
}

export function getSwap(id: string) { 
    return swaps.get(id);
}


