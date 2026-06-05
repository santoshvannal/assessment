require("dotenv").config();
const axios = require("axios");

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.API_KEY}`,
  },
});

async function test(path) {
  try {
    const res = await api.get(path);

    console.log("\n====================");
    console.log(path);
    console.log("====================");
    console.log("STATUS:", res.status);
    console.log(res.data);
  } catch (err) {
    console.log("\n====================");
    console.log(path);
    console.log("====================");
    console.log("STATUS:", err.response?.status);
    console.log(err.response?.data);
  }
}

(async () => {
  await test("/api/v1/challenges/design");
  await test("/api/v1/challenges/ui");
  await test("/api/v1/challenges/algorithm");
})();