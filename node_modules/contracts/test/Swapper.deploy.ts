import {expect} from "chai";
import {ignition} from "hardhat";
import SwapperModule from "../ignition/modules/SwapperModule.ts";

describe("Swapper", function() {
    it("deploys with a router address", async function() {
        const result=await ignition.deploy(SwapperModule, {
            parameters: { SwapperModule: { router: "0x0000000000000000000000000000000000000001" } }
        });
        expect(await result.swapper.router()).to.equal("0x0000000000000000000000000000000000000001");
    });
});