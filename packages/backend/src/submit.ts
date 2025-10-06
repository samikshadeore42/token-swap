import "dotenv/config";

import { JsonRpcProvider, Wallet } from "ethers";

const provider = new JsonRpcProvider(process.env.SEPOLIA_RPC_URL!);
const signer = new Wallet(process.env.SEPOLIA_PRIVATE_KEY!, provider);

export async function submitTx({ to, data, value = "0"}: { to:string; data: string; value?: string;}) {
    const tx=await signer.sendTransaction({ to, data, value });
    return { hash: tx.hash};
}