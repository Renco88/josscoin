const sha256 = require('crypto-js/sha256');


class Block {
    constructor(timestamp, data, previousHash = "") {
        this.timestamp = timestamp;
        this.data = data;
        this.previousHash = previousHash;
        this.hash = this.calculateHash();
    };
    calculateHash() {
        return sha256(
            this.timestamp + JSON.stringify(this.data) + this.previousHash
        ).toString();
    };
};
class Blockchain {
    constructor() {
        this.chain = [this.generateGenesisBlock()];
    }

    generateGenesisBlock() {
        return new Block("01/01/2020", "GENESIS", "00000");
    }

    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    addBlock(newBlock) {
        newBlock.previousHash = this.getLatestBlock().hash;
        newBlock.hash = newBlock.calculateHash();
        this.chain.push(newBlock);
    }

}

const josseCoin = new Blockchain();
const block = new Block("01/01/2020", { amount: 5 },);

josseCoin.addBlock(block);
console.log(josseCoin);








