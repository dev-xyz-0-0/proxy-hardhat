const { expect } = require("chai");
const { ethers, upgrades } = require("hardhat");

describe("Transparent Proxy Upgrade", function () {
  it("deploys and upgrades correctly", async function () {
    const [owner] = await ethers.getSigners();

    // 1️⃣ Deploy V1 proxy
    const Box = await ethers.getContractFactory("Box");
    const proxy = await upgrades.deployProxy(Box, [42], {
      kind: "transparent",
    });

    await proxy.waitForDeployment();
    const proxyAddress = await proxy.getAddress();

    expect(await proxy.retrieve()).to.equal(42n);

    // 2️⃣ Change state
    await proxy.store(100);
    expect(await proxy.retrieve()).to.equal(100n);

    // 3️⃣ Upgrade to V2
    const BoxV2 = await ethers.getContractFactory("BoxV2");
    const upgraded = await upgrades.upgradeProxy(proxyAddress, BoxV2, {
      kind: "transparent",
    });

    // 4️⃣ Verify state is preserved
    expect(await upgraded.retrieve()).to.equal(100n);
    expect(await upgraded.version()).to.equal("v2");
  });
});