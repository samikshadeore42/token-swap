# Token Swap - InterIIT Prepathon (Backend Track)

## Problem Statement
Build a Token Swap Platform on Ethereum with Cross-Chain Capability.

## Features
- Single-chain swaps via DEX (Uniswap V3) on Ethereum.
- Transaction tracking/history with timestamps and addresses.
- Gas-aware design; optional permit-based approvals.
- Optional cross-chain swaps (LayerZero/CCIP/Axelar) for extra points.
- Minimal demo UI.
  
## Architecture
- **Contracts**: Smart contracts for token swaps and cross-chain integration
- **Backend**: REST API with transaction management and indexing  
- **UI**: Minimal demo interface
  
## Project Structure
token-swap/
├── packages/
│ ├── contracts/ # Smart contracts (Hardhat 3),deployments
│ ├── backend/ # REST API service, workers,DB
│ └── ui/ # Demo frontend
├── scripts/ # Deploy and utility scripts
└── docs/ # Documentation, Architecture and guides

## Getting Started
- Prerequisites: Node 18+ (preferably 22+), npm, Git.
- Clone and install:
  - `git clone <repo>`
  - `cd token-swap-platform`
  - `npm install`  (installs workspace deps if any)
- Contracts setup:
  - `cd packages/contracts`
  - `npm install`
  - Create `.env`:
    ```
    SEPOLIA_RPC_URL="https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY"
    SEPOLIA_PRIVATE_KEY="0xyour_private_key"
    ETHERSCAN_API_KEY="your_etherscan_key"
    ```
  - Compile: `npx hardhat compile`
  - Test: `npx hardhat test`
  - Deploy: `npx hardhat run scripts/deploy.ts --network sepolia`

## Configuration
- Hardhat 3 with ESM configuration.
- Ignition + Ethers for deployments and tests.
- Compiler: Solidity 0.8.24 with optimizer enabled.

## Environment Variables
- Required:
  - `SEPOLIA_RPC_URL`
  - `SEPOLIA_PRIVATE_KEY`
  - `ETHERSCAN_API_KEY`
- Optional (bonus cross-chain):
  - `POLYGON_AMOY_RPC_URL`
  - `POLYGON_AMOY_PRIVATE_KEY`
  - `POLYGONSCAN_API_KEY`

## Development Workflow
- **Contracts**
  - Edit Solidity in `packages/contracts/contracts`.
  - Run tests: `npx hardhat test`.
  - Update deploy scripts; export `addresses.json` for backend/UI.

- **Backend**
  - Implement endpoints `/tokens`, `/quote`, `/swap/build`, `/swap/submit`, `/swap/:id`, `/address/:addr/swaps`.
  - Persist swaps, txs, events; add receipt/event worker.

- **UI**
  - Minimal UI to select tokens, amount, slippage, quote, initiate swap and show history.

## Testing
- Unit: slippage/deadline, event emission, happy/revert paths.
- Integration: testnet/fork with Uniswap router.
- Coverage: optional (not mandatory for PS, deferred with Hardhat 3).

## Security and Gas Notes
- Token and router allowlist enforced.
- Slippage and deadlines checked.
- Reentrancy guard and CEI pattern.
- Permit support to avoid redundant approvals.

## Cross-Chain (Optional Bonus)
- Select one: CCIP / LayerZero / Axelar.
- Source sends message + params; destination executes swap.
- Backend tracks `messageId` for status.

## Submission Checklist
- Code: contracts, backend, UI.
- Docs: features, architecture, deployment, testing.
- Deploy scripts and addresses.
- Demo video link included.

---

