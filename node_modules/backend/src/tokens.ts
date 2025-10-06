import "dotenv/config";
import addresses from "../../shared/addresses.json" ;
const NET = "sepolia" as const;

export function getTokens() {
    const { TokenA, TokenB, chainId } = (addresses as any)[NET];
    return [
        { address: TokenA, symbol:"TKNA", decimals:18, chainId },
        { address: TokenB, symbol:"TKNB", decimals:18, chainId }
    ]
}