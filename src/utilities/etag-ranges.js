require("dotenv").config();
const axios = require("axios");

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.API_KEY}`,
  },
});

(async () => {
  const ranges = [
    "0-99",
    "100-199",
    "200-299",
    "300-399",
    "400-499",
    "500-599",
  ];

  for (const r of ranges) {
    try {
      const res = await api.get(
        `/api/v1/dataset?batch=true&range=${r}`
      );

      console.log(`${r} => ${res.headers.etag}`);
    } catch (err) {
      console.log(`${r} => ERROR`);
      console.log(err.response?.data);
    }
  }
})();