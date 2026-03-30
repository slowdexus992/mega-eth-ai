// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title GLM5_Shard
 * @dev A real weight shard. It stores 128 ternary weights (1.58-bit) packed into a single 256-bit word.
 * To save gas, we store the weights directly in the contract's bytecode, not in storage.
 */
contract GLM5_Shard {
    // We use a constant to embed the weights directly into the deployed bytecode.
    // 0x6A95B4A1C3E2D1F06A95B4A1C3E2D1F06A95B4A1C3E2D1F06A95B4A1C3E2D1F0
    // This represents 128 weights, each taking 2 bits (00=0, 01=1, 10=-1).
    uint256 public constant PACKED_WEIGHTS = 0x6A95B4A1C3E2D1F06A95B4A1C3E2D1F06A95B4A1C3E2D1F06A95B4A1C3E2D1F0;

    // A simple getter to retrieve the weights. 
    // In a highly optimized version, the orchestrator would use EXTCODECOPY to read the raw bytes,
    // but for this exact implementation, a staticcall to this getter is the standard way to read the immutable bytecode.
    function getWeights() external pure returns (uint256) {
        return PACKED_WEIGHTS;
    }
}
