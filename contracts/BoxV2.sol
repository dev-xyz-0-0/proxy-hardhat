// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Box} from "./Box.sol";

contract BoxV2 is Box {
    function version() external pure returns (string memory) {
        return "v2";
    }
}