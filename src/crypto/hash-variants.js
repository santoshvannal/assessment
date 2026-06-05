const fs = require("fs");
const crypto = require("crypto");

const records = JSON.parse(
  fs.readFileSync("encrypted-records.json", "utf8")
);

function sha256(value) {
  return crypto
    .createHash("sha256")
    .update(value)
    .digest("hex");
}

console.log(
  "JSON.stringify(records):",
  sha256(JSON.stringify(records))
);

console.log(
  "Joined no separator:",
  sha256(records.join(""))
);

console.log(
  "Joined newline:",
  sha256(records.join("\n"))
);

console.log(
  "Joined comma:",
  sha256(records.join(","))
);