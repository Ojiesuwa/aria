import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.json({ msg: "We aliveee" }).status(200);
});

app.listen(2145, () => {
  console.log("Runninfff");
});
