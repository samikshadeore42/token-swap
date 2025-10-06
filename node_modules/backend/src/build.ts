import "dotenv/config";
import { Interface } from "ethers";
import addresses from "../../shared/addresses.json";

const NET = "sepolia" as const;
const { Swapper } = (addresses as any)[NET];

// Inline ABI - no external file needed
const swapperAbi = [
  "function swapExactTokensForTokens(address tokenIn, address tokenOut, uint256 amountIn, uint256 amountOutMin, uint256 deadline)"
];

const iface = new Interface(swapperAbi);

export function buildSwap({ tokenIn, tokenOut, amountIn, minOut, deadline }: {
  tokenIn: string; tokenOut: string; amountIn: string; minOut: string; deadline: number;
}) {
  const data = iface.encodeFunctionData("swapExactTokensForTokens", [tokenIn, tokenOut, amountIn, minOut, deadline]);
  return { to: Swapper, data, value: "0" };
}
