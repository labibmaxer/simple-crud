const express = require("express");
const app = express();
const port = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("crud server is serving");
});

app.listen(port, () => {
  console.log(`crud server is running on port ${port}`);
});