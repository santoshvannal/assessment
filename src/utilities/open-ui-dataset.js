// src/open-ui-dataset.js

require("dotenv").config();
const axios = require("axios");

(async () => {
  const res = await axios.get(
    `${process.env.BASE_URL}/api/v1/challenges/ui/dataset`
  );

  console.log("HEADERS:");
  console.log(res.headers);
})();