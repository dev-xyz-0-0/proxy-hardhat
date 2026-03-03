const { ethers, upgrades } = require("hardhat");

async function main() {
  const proxyAddress = process.env.PROXY;

  if (!proxyAddress) {
    throw new Error("Set PROXY=<proxyAddress>");
  }

  console.log("Upgrading UUPS proxy:", proxyAddress);

  const UUPSBoxV2 = await ethers.getContractFactory("UUPSBoxV2");

  const upgraded = await upgrades.upgradeProxy(
    proxyAddress,
    UUPSBoxV2,
    { kind: "uups" }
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