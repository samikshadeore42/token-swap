// packages/backend/src/config/contracts.ts
import addresses from "@project/shared/addresses.json";
import SwapperArtifact from "@project/shared/abis/Swapper.json" assert { type: "json" };

export const chain = "sepolia";
export const { Router, Swapper, TokenA, TokenB, chainId } = addresses[chain as keyof typeof addresses];
export const SwapperAbi = (SwapperArtifact as any).abi;
