require("dotenv").config();
const axios = require("axios");

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.API_KEY}`,
  },
});

async function test(method, path) {
  try {
    const res = await api({
      method,
      url: path,
    });

    console.log("\n================");
    console.log(method, path);
    console.log("================");
    console.log("STATUS:", res.status);

    if (typeof res.data === "string") {
      console.log(res.data.substring(0, 1000));
    } else {
      console.log(JSON.stringify(res.data, null, 2).substring(0, 1000));
    }
  } catch (e) {
    console.log("\n================");
    console.log(method, path);
    console.log("================");
    console.log("STATUS:", e.response?.status);
    console.log(e.response?.data);
  }
}

(async () => {
  await test("OPTIONS", "/api/v1/dataset/jumbo");
  await test("GET", "/api/v1/challenges/algorithm/queries");
  await test("GET", "/api/v1/challenges/ui/dataset");
})();