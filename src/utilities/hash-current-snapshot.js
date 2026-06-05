// src/hash-current-snapshot.js

require("dotenv").config();
const axios = require("axios");
const crypto = require("crypto");

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.API_KEY}`,
  },
});

function sha256(data) {
  return crypto
    .createHash("sha256")
    .update(data)
    .digest("hex");
}

(async () => {
  const all = [];

  const ranges = [
    "0-99",
    "100-199",
    "200-299",
    "300-399",
    "400-499",
    "500-599"
  ];

  for (const r of ranges) {
    const res = await api.get(
      `/api/v1/dataset?batch=true&range=${r}`
    );

    all.push(res.data);
  }

  const hash = sha256(JSON.stringify(all));

  console.log("HASH:");
  console.log(hash);
})();