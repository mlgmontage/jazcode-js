const express = require("express");
const app = express();

app.get("/get", (req, res) => {
  res.json({
    name: "this is get response",
  });
});

app.listen(3000, () => {
  console.log("This server listenning port 3000");
});
