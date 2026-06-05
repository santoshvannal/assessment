const fs = require("fs");
const crypto = require("crypto");

const records = JSON.parse(
  fs.readFileSync("encrypted-records.json")
);

const payload = JSON.stringify(records);

const hash = crypto
  .createHash("sha256")
  .update(payload)
  .digest("hex");

console.log(hash);