// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract GLM5_Shard_1 {
    // Packed weights from HuggingFace
    uint256 public constant PACKED_WEIGHTS = 0x000820426402400629120400014062a01844a010a829601101821211808022a0;

    function getWeights() external pure returns (uint256) {
        return PACKED_WEIGHTS;
    }
}
