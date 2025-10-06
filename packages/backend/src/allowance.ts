import "dotenv/config";
import { JsonRpcProvider, Contract } from "ethers";

const NET = "sepolia" as const;
const provider = new JsonRpcProvider(process.env.SEPOLIA_RPC_URL!);

// Minimal ERC-20 ABI for allowance; extend as needed
const erc20Abi = [
  "function allowance(address owner, address spender) view returns (uint256)"
];

export async function getAllowance(owner: string, token: string, spender: string) {
  const tokenContract = new Contract(token, erc20Abi, provider);
  const allowance = await tokenContract.allowance(owner, spender);
  return allowance.toString();
}
