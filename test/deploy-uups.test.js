const { expect } = require("chai");
const { ethers, upgrades } = require("hardhat");

describe("UUPS Proxy Deployment", function () {
  it("deploys and initializes correctly", async function () {
    const UUPSBox = await ethers.getContractFactory("UUPSBox");

    const proxy = await upgrades.deployProxy(UUPSBox, [7], {
      kind: "uups",
    });

    await proxy.waitForDeployment();

    const proxyAddress = await proxy.getAddress();
    expect(proxyAddress).to.properAddress;

    const value = await proxy.retrieve();
    expect(value).to.equal(7n);
  });
});