import { JsonRpcProvider, Wallet, parseUnits } from "ethers";

async function main() {
  const url = process.env.SEPOLIA_RPC_URL!;
  const pk = process.env.SEPOLIA_PRIVATE_KEY!;
  const provider = new JsonRpcProvider(url);
  const signer = new Wallet(pk, provider);
  console.log("Deployer:", await signer.getAddress());

  const TokenA = await (await (await import("../artifacts/contracts/tokenA.sol/TokenA.json")).default);
  const TokenB = await (await (await import("../artifacts/contracts/tokenB.sol/TokenB.json")).default);

  const factoryA = new (await import("ethers")).ContractFactory(TokenA.abi, TokenA.bytecode, signer);
  const factoryB = new (await import("ethers")).ContractFactory(TokenB.abi, TokenB.bytecode, signer);

  const tokenA = await factoryA.deploy(parseUnits("1000000", 18));
  const tokenB = await factoryB.deploy(parseUnits("1000000", 18));

  await tokenA.waitForDeployment();
  await tokenB.waitForDeployment();

  console.log("MyTokenA:", await tokenA.getAddress());
  console.log("MyTokenB:", await tokenB.getAddress());
}
main().catch((e) => { console.error(e); process.exit(1); });
