// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Initializable} from "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import {OwnableUpgradeable} from "@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol";
import {UUPSUpgradeable} from "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";

contract UUPSBox is Initializable, OwnableUpgradeable, UUPSUpgradeable {
    uint256 private _value;

    function initialize(uint256 initialValue) public initializer {
        __Ownable_init(msg.sender);
        _value = initialValue;
    }

    function store(uint256 newValue) external onlyOwner {
        _value = newValue;
    }

    function retrieve() external view returns (uint256) {
        return _value;
    }

    function _authorizeUpgrade(address newImplementation)
        internal
        override
        onlyOwner
    {}
}