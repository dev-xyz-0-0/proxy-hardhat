const { ethers, upgrades } = require("hardhat");

async function main() {
  const Box = await ethers.getContractFactory("Box");

  const proxy = await upgrades.deployProxy(Box, [42], {
    kind: "transparent",
  });

  await proxy.waitForDeployment();

  const proxyAddress = await proxy.getAddress();

  console.log("Transparent proxy:", proxyAddress);
  console.log("Value:", (await proxy.retrieve()).toString());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});