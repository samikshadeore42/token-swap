import "dotenv/config";
const k = (process.env.SEPOLIA_PRIVATE_KEY || "");
console.log("PK debug:", { len: k.length, starts0x: k.startsWith("0x"), last4: k.slice(-4) });

import express from "express";
import crypto from "crypto";
import { getTokens } from "./tokens";
import { getQuote } from "./quote";
import { buildSwap } from "./build";
import { buildApprove } from "./approve";
import { submitTx } from "./submit";
import { saveSwap } from "./store";
import { updateSwap } from "./store";
import { getSwap } from "./store";
import { getAllowance } from "./allowance";

const app = express();
app.use(express.json());

app.get("/health",(_, res) => res.json({ok: true}));

app.get("/tokens",(_, res)=> res.json(getTokens()));

app.get("/quote", async (req, res) => {
  try {
    const { tokenIn, tokenOut, amountIn, slippageBps } = req.query as any;

    if (!tokenIn || !tokenOut || !amountIn) {
      return res.status(400).json({ error: "tokenIn, tokenOut, amountIn are required" });
    }
    const slippage = Number(slippageBps ?? 50);
    const q = await getQuote(tokenIn, tokenOut, amountIn, slippage);
    res.json(q);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.post("/swap/build", (req,res) =>{
    const {tokenIn,tokenOut,amountIn,minOut,deadline,wallet} = req.body || {};
    if(!tokenIn || !tokenOut || !amountIn || !minOut || !deadline) {
        return res.status(400).json({error:"tokenIn, tokenOut, amountIn, minOut, deadline required"});
    }
    const payload = buildSwap({tokenIn,tokenOut,amountIn,minOut,deadline});

    const id=crypto.randomUUID();
    saveSwap({
        id,
        wallet,
        tokenIn,
        tokenOut,
        amountIn,
        minOut,
        status:"built",
        createdAt: Date.now(),
    });
    return res.json({id,tx:payload});
});

app.post("/approve/build", (req,res) =>{
  try{
    const { token,amount}= req.body;
    if(!token || !amount) return res.status(400).json({error:"token, amount required"});
    const tx=buildApprove({token,amount});
    res.json(tx);
  } catch(e:any){
    res.status(400).json({error: e.message});
  }
});

app.post("/swap/submit", async (req,res)=>{
    try {
        const { id, to, data, value } = req.body || {};
        if (!to || !data) return res.status(400).json({error:"to,data required"});

        const { hash } = await submitTx({to,data,value});
        if(id) updateSwap(id, { txHash: hash, status: "submitted" });
        res.json({ hash, id });
    } catch(e:any) {
        if(req.body?.id) updateSwap(req.body.id, { status: "failed" });
        res.status(400).json({ error: e.message });
    }
});

app.get("/swap/:id", (req,res)=>{
    const rec = getSwap(req.params.id);
    if (!rec) return res.status(404).json({error: "not found"});
    res.json(rec);
});

app.get("/allowance", async (req, res) => {
  try {
    const { owner, token, spender } = req.query as any;
    if (!owner || !token || !spender) {
      return res.status(400).json({ error: "owner, token, and spender are required" });
    }
    const allowance = await getAllowance(owner, token, spender);
    res.json({ allowance });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});
app.listen(3001, () => console.log("Backend running on http://localhost:3001"));