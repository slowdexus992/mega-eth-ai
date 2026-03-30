import fs from 'fs';
import solc from 'solc';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const contractPath = path.resolve(__dirname, '../src/contracts/GLM5_Ternary.sol');
const source = fs.readFileSync(contractPath, 'utf8');

const input = {
  language: 'Solidity',
  sources: {
    'GLM5_Ternary.sol': {
      content: source,
    },
  },
  settings: {
    outputSelection: {
      '*': {
        '*': ['abi', 'evm.bytecode.object'],
      },
    },
  },
};

const output = JSON.parse(solc.compile(JSON.stringify(input)));

if (output.errors) {
  output.errors.forEach((err) => {
    console.error(err.formattedMessage);
  });
}

const contract = output.contracts['GLM5_Ternary.sol']['GLM5_Ternary_EVM'];

const compiledData = {
  abi: contract.abi,
  bytecode: contract.evm.bytecode.object,
};

const outputPath = path.resolve(__dirname, '../src/contracts/compiled.json');
fs.writeFileSync(outputPath, JSON.stringify(compiledData, null, 2));

console.log('Contract compiled successfully to src/contracts/compiled.json');
