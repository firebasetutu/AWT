const fs = require('fs')
const data = fs.readFileSync("a.txt","utf-8");
console.log("Before Read File Stmt\n");
console.log("Data\n",data);
console.log("After Read File Stmt\n");