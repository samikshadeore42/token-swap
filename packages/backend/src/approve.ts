import "dotenv/config";
import { Interface } from "ethers";

const NET = "sepolia" as const;
const addresses = require("../../shared/addresses.json");

const { Swapper } = (addresses as any)[NET];

// Minimal ERC-20 ABI for approve
const erc20Abi = [
  "function approve(address spender, uint256 amount) returns (bool)"
];
const erc20Iface = new Interface(erc20Abi);

// amount is a string in wei (e.g., max uint256 for infinite approval)
export function buildApprove({ token, amount }: { token: string; amount: string; }) {
  const data = erc20Iface.encodeFunctionData("approve", [Swapper, amount]);
  return { to: token, data, value: "0" };
}
