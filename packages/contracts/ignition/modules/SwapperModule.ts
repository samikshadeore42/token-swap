import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const SwapperModule = buildModule("SwapperModule", (m)=> {
    // Replace with the router address for your target network (e.g., Uniswap/Sushi on Sepolia if available)
    const routerAddress = m.getParameter("router","0x0000000000000000000000000000000000000000");
    const swapper = m.contract("Swapper", [routerAddress]);
    return { swapper };
});

export default SwapperModule;