
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/run", (req, res) => {
  const { code } = req.body;

  try {
    let output = "";
    const log = console.log;
    console.log = (...args) => { output += args.join(" ") + "\n"; };

    eval(code);

    console.log = log;
    res.json({ output });
  } catch (err) {
    res.json({ output: err.toString() });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
