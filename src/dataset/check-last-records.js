const fs = require("fs");

const records = JSON.parse(
  fs.readFileSync("encrypted-records.json")
);

console.log("Total:", records.length);

console.log("\nLast 5:");
console.log(records.slice(-5));