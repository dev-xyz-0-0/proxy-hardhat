// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {UUPSBox} from "./UUPSBox.sol";

contract UUPSBoxV2 is UUPSBox {
    function version() external pure returns (string memory) {
        return "uups-v2";
    }
}