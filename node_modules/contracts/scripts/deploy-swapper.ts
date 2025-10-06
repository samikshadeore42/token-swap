import { JsonRpcProvider , Wallet} from "ethers";
import SwapperArtifact from "../artifacts/contracts/Swapper.sol/Swapper.json" assert { type: "json"};

async function main() {
    const url = process.env.SEPOLIA_RPC_URL!;
    const pk = process.env.SEPOLIA_PRIVATE_KEY!;
    const router = process.env.SEPOLIA_ROUTER_ADDRESS!;
    const provider = new JsonRpcProvider(url);
    const signer = new Wallet (pk, provider);

    console.log("Deployer: ", await signer.getAddress());

    const { abi, bytecode } = SwapperArtifact as any;
    const { ContractFactory, parseUnits } = await import("ethers");
    const factory = new ContractFactory(abi, bytecode, signer);
    const swapper = await factory.deploy(router);
    await swapper.waitForDeployment();
    console.log("Swapper:", await swapper.getAddress());
}

main().catch((e)=>{ console.error(e); process.exit(1); });