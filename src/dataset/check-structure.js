const fs = require("fs");

const records = JSON.parse(
  fs.readFileSync("encrypted-records.json", "utf8")
);

console.log("Total:", records.length);
console.log("Type:", typeof records[0]);
console.log("First Record:");
console.log(records[0]);

console.log("\nSecond Record:");
console.log(records[1]);