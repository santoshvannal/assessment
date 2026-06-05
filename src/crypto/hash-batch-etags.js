// src/hash-batch-etags.js

const crypto = require("crypto");

const etags = [
  "9330ef98e25578c6acf1c89d942766d06c2a8b15383cc0582a882f066eb49439",
  "487e5c50ca4e5f4400e00a7feda7e6e57948d50bd9f910307fadb0a1fe2b2188",
  "b65771261f4ab0fd9e74ff271a9a3f2ad9c8ed63810f64be6bc3ec15e01e2f16",
  "ac778db58bf736b923697a7cacf8f11c808fdb7fc0f57fe53ac3df1b21c9eed8",
  "617404dfdf6b75adec580feb95f7722f63d75703a4a9e268baf3229cbeabf18c",
  "c5f412aae9d20d565ef25b8bcb721a382cc3bfa9d47a5f632550490856f89ac5"
];

console.log(
  crypto
    .createHash("sha256")
    .update(JSON.stringify(etags))
    .digest("hex")
);