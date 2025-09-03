const express = require("express");
const app = express();
app.use(express.json());

let users = [
  { id: 1, name: "Syam" },
  { id: 2, name: "Dharani" }
];

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {
  const newUser = { id: users.length + 1, ...req.body };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.listen(4000, () => console.log("User Service running on port 4000"));
