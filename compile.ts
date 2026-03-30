import * as fs from 'fs';
import * as path from 'path';
import solc from 'solc';

const orchestratorPath = './src/contracts/GLM5_MegaOrchestrator.sol';
const shardPath = './src/contracts/GLM5_Shard.sol';

const orchestratorSource = fs.readFileSync(orchestratorPath, 'utf8');
const shardSource = fs.readFileSync(shardPath, 'utf8');

const input = {
  language: 'Solidity',
  sources: {
    'GLM5_MegaOrchestrator.sol': {
      content: orchestratorSource
    },
    'GLM5_Shard.sol': {
      content: shardSource
    }
  },
  settings: {
    outputSelection: {
      '*': {
        '*': ['abi', 'evm.bytecode.object']
      }
    }
  }
};

const output = JSON.parse(solc.compile(JSON.stringify(input)));

const orchestratorContract = output.contracts['GLM5_MegaOrchestrator.sol']['GLM5_MegaOrchestrator'];
const shardContract = output.contracts['GLM5_Shard.sol']['GLM5_Shard'];

const compiled = {
  orchestrator: {
    abi: orchestratorContract.abi,
    bytecode: '0x' + orchestratorContract.evm.bytecode.object
  },
  shard: {
    abi: shardContract.abi,
    bytecode: '0x' + shardContract.evm.bytecode.object
  }
};

fs.writeFileSync('./src/contracts/compiled.json', JSON.stringify(compiled, null, 2));
console.log('Compiled successfully!');
