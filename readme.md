# ERC1967 Proxy Hardhat Project

This project demonstrates deploying and testing an ERC1967 Transparent Proxy
using OpenZeppelin upgrades with Hardhat (CommonJS).

---

## Architecture

User → Proxy (TransparentUpgradeableProxy, ERC1967 storage)
      → Implementation (logic contract)

Proxy stores:
- implementation address (ERC1967 slot)
- admin (ProxyAdmin)

---

## Requirements

- Node.js >= 18
- Hardhat
- OpenZeppelin Contracts Upgradeable
- OpenZeppelin Hardhat Upgrades

Install dependencies:

npm install --save-dev hardhat @openzeppelin/contracts \
@openzeppelin/contracts-upgradeable \
@openzeppelin/hardhat-upgrades chai ethers

---

## Compile

npx hardhat compile

---

## Run Tests

npx hardhat test

---

## Deploy Proxy

npx hardhat run scripts/deploy-erc1967.js --network <network>

Optional environment variables:

INITIALIZER=initialize
INIT_ARGS_JSON='[42]'
PROXY_ADMIN_OWNER=0xYourMultisig

---

## Upgrade Example

To upgrade to V2:

1. Deploy new implementation
2. Run:

const upgraded = await upgrades.upgradeProxy(
  proxyAddress,
  V2Factory
);

State remains preserved because storage layout is unchanged.

---

## Storage Layout Safety

⚠️ Never:
- Change variable order
- Remove existing state variables
- Change variable types

Only:
- Append new variables at the bottom

---

## How ERC1967 Works

ERC1967 defines specific storage slots:

Implementation slot:
bytes32(uint256(keccak256("eip1967.proxy.implementation")) - 1)

Admin slot:
bytes32(uint256(keccak256("eip1967.proxy.admin")) - 1)

OpenZeppelin manages these automatically.

---

## Production Recommendations

- Transfer ProxyAdmin ownership to multisig
- Use OpenZeppelin Defender for upgrades
- Verify contracts on Etherscan
- Use storage layout checks before upgrading

---

## Project Structure

contracts/
  MyUpgradeableContract.sol
  MyUpgradeableContractV2.sol

scripts/
  deploy-erc1967.js

test/
  erc1967.test.js

---

## Summary

This project demonstrates:

- Deploying ERC1967 Transparent Proxy
- Initializing contract state
- Upgrading implementation
- Preserving storage
- Verifying implementation slot


yarn add -D hardhat@^2 \
  @nomicfoundation/hardhat-ethers \
  @openzeppelin/hardhat-upgrades \
  chai mocha


yarn add ethers@^6
yarn add @openzeppelin/contracts@^5 @openzeppelin/contracts-upgradeable@^5