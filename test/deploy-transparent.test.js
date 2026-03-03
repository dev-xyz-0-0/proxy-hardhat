const { expect } = require("chai");
const { ethers, upgrades } = require("hardhat");

describe("Transparent Proxy Deployment", function () {
  it("deploys proxy and initializes correctly", async function () {
    const Box = await ethers.getContractFactory("Box");

    const proxy = await upgrades.deployProxy(Box, [42], {
      kind: "transparent",
    });

    await proxy.waitForDeployment();

    const proxyAddress = await proxy.getAddress();
    expect(proxyAddress).to.properAddress;

    const value = await proxy.retrieve();
    expect(value).to.equal(42n);
  });
});