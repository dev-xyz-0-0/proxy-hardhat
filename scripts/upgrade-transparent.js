const { ethers, upgrades } = require("hardhat");

async function main() {
  const proxyAddress = process.env.PROXY;

  if (!proxyAddress) {
    throw new Error("Set PROXY=<proxyAddress>");
  }

  console.log("Upgrading Transparent proxy:", proxyAddress);

  const BoxV2 = await ethers.getContractFactory("BoxV2");

  const upgraded = await upgrades.upgradeProxy(
    proxyAddress,
    BoxV2,
    { kind: "transparent" }
  );

  await upgraded.waitForDeployment();

  console.log("Upgrade successful.");
  console.log("Proxy address:", await upgraded.getAddress());
  console.log("Implementation version:", await upgraded.version());
  console.log("Stored value:", (await upgraded.retrieve()).toString());
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});