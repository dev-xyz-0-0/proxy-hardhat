const { expect } = require("chai");
const { ethers, upgrades } = require("hardhat");

describe("Upgradeable proxies demo", function () {
  it("Transparent proxy: upgrades and preserves state", async function () {
    const [owner, other] = await ethers.getSigners();

    const Box = await ethers.getContractFactory("Box");
    const box = await upgrades.deployProxy(Box, [42], { kind: "transparent" });
    await box.waitForDeployment();

    expect(await box.retrieve()).to.equal(42n);

    await expect(box.connect(other).store(1)).to.be.reverted; // onlyOwner
    await box.connect(owner).store(100);
    expect(await box.retrieve()).to.equal(100n);

    const BoxV2 = await ethers.getContractFactory("BoxV2");
    const upgraded = await upgrades.upgradeProxy(await box.getAddress(), BoxV2, { kind: "transparent" });

    expect(await upgraded.retrieve()).to.equal(100n);
    expect(await upgraded.version()).to.equal("v2");
  });

  it("UUPS proxy: upgrades and preserves state", async function () {
    const [owner, other] = await ethers.getSigners();

    const UUPSBox = await ethers.getContractFactory("UUPSBox");
    const box = await upgrades.deployProxy(UUPSBox, [7], { kind: "uups" });
    await box.waitForDeployment();

    expect(await box.retrieve()).to.equal(7n);

    await expect(box.connect(other).store(1)).to.be.reverted;
    await box.connect(owner).store(9);
    expect(await box.retrieve()).to.equal(9n);

    const UUPSBoxV2 = await ethers.getContractFactory("UUPSBoxV2");
    const upgraded = await upgrades.upgradeProxy(await box.getAddress(), UUPSBoxV2, { kind: "uups" });

    expect(await upgraded.retrieve()).to.equal(9n);
    expect(await upgraded.version()).to.equal("uups-v2");
  });
});