const fs = require('fs');
const path = require('path');
const os = require('os');

//CREATE A TEXT FILE

fs.writeFileSync("sample.txt", "Hello from Node.js core model")


//READ A FILE

const data = fs.readFileSync("sample.txt", "utf-8");
console.log("File Content:", data);


//PATH EXAMPLE

console.log("File extension:", path.extname(__filename));


//OS EXAMPLE

console.log("CPU Count:", os.cpus().length);