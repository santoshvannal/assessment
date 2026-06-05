require("dotenv").config();
const axios = require("axios");
const fs = require("fs");

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.API_KEY}`,
  },
});

async function fetchRange(start, end) {
  const res = await api.get(
    `/api/v1/dataset?batch=true&range=${start}-${end}`
  );

  return res.data.data;
}

(async () => {
  const ranges = [
    [0, 99],
    [100, 199],
    [200, 299],
    [300, 399],
    [400, 499],
    [500, 599],
  ];

  let all = [];

  for (const [start, end] of ranges) {
    try {
      const records = await fetchRange(start, end);

      console.log(
        `Fetched ${start}-${end}:`,
        records.length
      );

      all.push(...records);
    } catch (err) {
      console.log(
        `Range ${start}-${end}:`,
        err.response?.data
      );
    }
  }

  fs.writeFileSync(
    "encrypted-records.json",
    JSON.stringify(all, null, 2)
  );

  console.log("TOTAL:", all.length);
})();