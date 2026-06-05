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
    console.log("PATH:", path);
    console.log("====================");
    console.log("STATUS:", res.status);
    console.log("DATA:");
    console.log(res.data);

    console.log("\nHEADERS:");
    console.log(res.headers);
  } catch (err) {
    console.log("\n====================");
    console.log("PATH:", path);
    console.log("====================");

    if (err.response) {
      console.log("STATUS:", err.response.status);
      console.log("DATA:");
      console.log(err.response.data);

      console.log("\nHEADERS:");
      console.log(err.response.headers);
    } else {
      console.log(err.message);
    }
  }
}

(async () => {
  const endpoints = [
    "/api/v1/stats",
    "/api/v1/dataset?page=2",
    "/api/v1/dataset?page=20",
    "/api/v1/dataset?batch=true&range=0-99",
  ];

  for (const endpoint of endpoints) {
    await test(endpoint);
  }
})();