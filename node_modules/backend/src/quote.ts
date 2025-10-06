import "dotenv/config";
import { JsonRpcProvider, Contract } from "ethers";
import addresses from "../../shared/addresses.json";

const NET = "sepolia" as const;
const { Router, WETH } = (addresses as any)[NET]; 

const routerAbi = [
  "function getAmountsOut(uint amountIn, address[] calldata path) external view returns (uint[] memory amounts)"
];
const provider = new JsonRpcProvider(process.env.SEPOLIA_RPC_URL!);

async function tryPath(router: Contract, amountInWei: string, path: string[]) {
  try {
    const amounts: bigint[] = await router.getAmountsOut(amountInWei, path);
    return amounts[amounts.length - 1];
  } catch {
    return null;
  }
}

export async function getQuote(tokenIn: string, tokenOut: string, amountInWei: string, slippageBps: number) {
  const router = new Contract(Router, routerAbi, provider);
  let best = await tryPath(router, amountInWei, [tokenIn, tokenOut]);
  if (!best && WETH && WETH !== "0x0000000000000000000000000000000000000000") {
    best = await tryPath(router, amountInWei, [tokenIn, WETH, tokenOut]);
  }
  if (!best) {
    throw new Error("No route found or insufficient liquidity on Sepolia");
  }
  const expectedOut = best;
  const minOut = (expectedOut * BigInt(10_000 - slippageBps)) / BigInt(10_000);
  return { expectedOut: expectedOut.toString(), minOut: minOut.toString() };
}
