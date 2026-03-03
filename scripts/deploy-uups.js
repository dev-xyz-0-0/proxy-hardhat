const { ethers, upgrades } = require("hardhat");

async function main() {
  const UUPSBox = await ethers.getContractFactory("UUPSBox");

  const proxy = await upgrades.deployProxy(UUPSBox, [7], {
    kind: "uups",
  });

  await proxy.waitForDeployment();

  const proxyAddress = await proxy.getAddress();

  console.log("UUPS proxy:", proxyAddress);
  console.log("Value:", (await proxy.retrieve()).toString());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});