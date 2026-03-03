const { expect } = require("chai");
const { ethers, upgrades } = require("hardhat");

describe("UUPS Proxy Upgrade", function () {
  it("deploys and upgrades correctly", async function () {
    const [owner] = await ethers.getSigners();

    // 1️⃣ Deploy UUPS V1 proxy
    const UUPSBox = await ethers.getContractFactory("UUPSBox");

    const proxy = await upgrades.deployProxy(UUPSBox, [7], {
      kind: "uups",
    });

    await proxy.waitForDeployment();
    const proxyAddress = await proxy.getAddress();

    expect(await proxy.retrieve()).to.equal(7n);

    // 2️⃣ Modify state
    await proxy.store(99);
    expect(await proxy.retrieve()).to.equal(99n);

    // 3️⃣ Upgrade to V2
    const UUPSBoxV2 = await ethers.getContractFactory("UUPSBoxV2");

    const upgraded = await upgrades.upgradeProxy(
      proxyAddress,
      UUPSBoxV2,
      { kind: "uups" }
    );

    // 4️⃣ Verify upgrade worked
    expect(await upgraded.retrieve()).to.equal(99n);
    expect(await upgraded.version()).to.equal("uups-v2");
  });
});