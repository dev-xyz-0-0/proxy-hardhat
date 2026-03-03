 # Hardhat Upgradeable Proxy Demo (Transparent + UUPS)

Minimal working example of **OpenZeppelin upgradeable proxies (v5)** using:

* Hardhat v2
* ethers v6
* @openzeppelin/hardhat-upgrades

Includes:

* Transparent Proxy
* UUPS Proxy
* Deployment scripts
* Upgrade scripts
* Full test suite

---

# 📦 Tech Stack

* Solidity `0.8.24`
* Hardhat `2.22.x`
* ethers `6.x`
* OpenZeppelin Contracts `5.x`
* OpenZeppelin Upgrades Plugin `2.x`

---

# 📁 Project Structure

```
contracts/
  Box.sol
  BoxV2.sol
  UUPSBox.sol
  UUPSBoxV2.sol

scripts/
  deploy-transparent.js
  upgrade-transparent.js
  deploy-uups.js
  upgrade-uups.js

test/
  deploy-transparent.test.js
  deploy-uups.test.js
  proxy.test.js
  upgrade-transparent.test.js
  upgrade-uups.test.js

hardhat.config.js
```

---

# 🚀 Installation

```bash
yarn install
```

If setting up from scratch:

```bash
yarn add -D hardhat@2.22.3 \
  @nomicfoundation/hardhat-ethers@3.0.6 \
  @nomicfoundation/hardhat-chai-matchers \
  @openzeppelin/hardhat-upgrades@2.3.0 \
  chai mocha

yarn add ethers@6
yarn add @openzeppelin/contracts@5 \
         @openzeppelin/contracts-upgradeable@5
```

---

# 🛠 Compile

```bash
yarn hardhat compile
```

---

# 🧪 Run Tests

```bash
yarn hardhat test
```

Expected output:

```
6 passing
```

Tests verify:

* Proxy deployment
* Initialization
* State preservation after upgrade
* Transparent and UUPS upgrade behavior

---

# 🔁 Deployment (Local Network)

## 1️⃣ Start local node

```bash
yarn hardhat node
```

---

## 2️⃣ Deploy Transparent Proxy

```bash
yarn hardhat run scripts/deploy-transparent.js --network localhost
```

Output:

```
Transparent proxy: 0x...
Value: 42
```

---

## 3️⃣ Upgrade Transparent Proxy

```bash
PROXY=0xProxyAddress \
yarn hardhat run scripts/upgrade-transparent.js --network localhost
```

---

## 4️⃣ Deploy UUPS Proxy

```bash
yarn hardhat run scripts/deploy-uups.js --network localhost
```

---

## 5️⃣ Upgrade UUPS Proxy

```bash
PROXY=0xProxyAddress \
yarn hardhat run scripts/upgrade-uups.js --network localhost
```

---

# 🔍 Checking Implementation Address

You can inspect the implementation behind a proxy:

```js
const impl = await upgrades.erc1967.getImplementationAddress(proxyAddress);
console.log("Implementation:", impl);
```

Works for both Transparent and UUPS.

---

# 🔎 Transparent vs UUPS

| Feature                | Transparent | UUPS                  |
| ---------------------- | ----------- | --------------------- |
| Upgrade logic lives in | Proxy       | Implementation        |
| Uses ProxyAdmin        | Yes         | No                    |
| Deployment cost        | Higher      | Lower                 |
| Upgrade auth           | ProxyAdmin  | `_authorizeUpgrade()` |
| Recommended by OZ      | Yes         | Yes (leaner)          |

---

# ⚠️ Proxy Admin Warning

When mixing proxy types you may see:

```
Warning: A proxy admin was previously deployed on this network
```

This is normal:

* Transparent proxies deploy a `ProxyAdmin`
* UUPS does not use it
* The warning is informational

Safe to ignore.

---

# 🧠 What This Project Demonstrates

* Proper initializer usage (no constructors)
* Storage preservation across upgrades
* OZ v5 UUPS behavior (no `__UUPSUpgradeable_init()` required)
* Hardhat + ethers v6 compatibility setup
* Clean test architecture

---

# 📚 References

* OpenZeppelin Proxy Docs
  [https://docs.openzeppelin.com/contracts/5.x/api/proxy](https://docs.openzeppelin.com/contracts/5.x/api/proxy)

* OpenZeppelin Upgrades Plugin
  [https://docs.openzeppelin.com/upgrades-plugins](https://docs.openzeppelin.com/upgrades-plugins)

* ERC1967 Storage Slots
  [https://eips.ethereum.org/EIPS/eip-1967](https://eips.ethereum.org/EIPS/eip-1967)

---

# 🔐 Production Notes

Before upgrading in production:

* Verify storage layout compatibility
* Test upgrade on forked network
* Use multisig or timelock for upgrades
* Verify implementation on Etherscan
* Monitor upgrade events

---

# ✅ Status

* Transparent proxy working
* UUPS proxy working
* All tests passing
* Upgrade scripts functional

---
 