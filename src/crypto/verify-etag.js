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
  const res = await api.get(
    "/api/v1/dataset?batch=true&range=0-99"
  );

  const etag = res.headers.etag
    .replace('W/"', "")
    .replace('"', "");

  console.log("ETAG:");
  console.log(etag);

  console.log("\nHASH JSON:");
  console.log(
    sha256(JSON.stringify(res.data))
  );

  console.log("\nHASH DATA ARRAY:");
  console.log(
    sha256(JSON.stringify(res.data.data))
  );

  console.log("\nHASH JOIN:");
  console.log(
    sha256(res.data.data.join(""))
  );
})();