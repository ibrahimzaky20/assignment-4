const express = require("express");
const app = express();
const port = 3000;
const fs = require("node:fs");
const path = require("node:path");
const filePath = path.resolve("users.json");

app.use(express.json());
// Read Users File Function
function readFile(filePath) {
  return new Promise((resolve, reject) => {
    try {
      const users = fs.readFileSync(filePath, { encoding: "utf-8" });
      resolve(JSON.parse(users));
    } catch (error) {
      reject(error);
    }
  });
}
// Update Users File Function (Write)
function writeFile(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data), { encoding: "utf-8" });
  } catch (error) {
    console.log(error);
  }
}

// ----------------------------------
// Get Request
// -----------------------------Question 5---------------------------------
// Get all users
app.get("/user", async (req, res, next) => {
  const users = await readFile(filePath);
  res.send(users.users);
});
// -----------------------------Question 4---------------------------------
// Get User By Name
app.get("/user/getUserByName", async (req, res, next) => {
  const { name } = req.query;
  if (!name) {
    res.status(404).send("There is no query provided");
  } else {
    const users = await readFile(filePath);
    const checkUser = users.users.find((user) => user.name == name);
    if (checkUser) {
      res.send(checkUser);
    } else {
      res.status(404).send("User name not found");
    }
  }
});
// -----------------------------Question 6---------------------------------
// Get Users By Minimum age
app.get("/user/filter", async (req, res, next) => {
  const { minAge } = req.query;
  if (!minAge) {
    res.status(404).send("There is no query provided");
  } else {
    const users = await readFile(filePath);
    const findUsers = users.users.filter((user) => user.age > minAge);
    if (findUsers.length > 0) {
      res.send(findUsers);
    } else {
      res.status(404).send("No User Found");
    }
  }
});
// -----------------------------Question 7---------------------------------
// Get User By ID
app.get("/user/:id", async (req, res, next) => {
  const { id } = req.params;
  const users = await readFile(filePath);
  const checkUser = users.users.find((user) => user.id == id);
  if (checkUser) {
    res.send(checkUser);
  } else {
    res.status(404).send("User not found.");
  }
});
// ----------------------------------
// -----------------------------Question 1---------------------------------
// Post Request
app.post("/signUp", async (req, res, next) => {
  const { email } = req.body;
  let users = await readFile(filePath);
  const checkUser = users.users.find((user) => user.email === email);
  if (checkUser) {
    res.status(404).send("User is already exist");
  } else {
    users.users.push({ id: users.users.length + 1, ...req.body });
    writeFile(filePath, users);
    res.send("User added");
  }
});
// ---------------------------------
// -----------------------------Question 2---------------------------------
// patch Request
app.patch("/update/:id", async (req, res, next) => {
  const { id } = req.params;
  const updatedData = req.body;
  let users = await readFile(filePath);
  const index = users.users.findIndex((user) => user.id == id);
  if (index < 0) {
    res.status(404).send("User Is not found");
  } else {
    users.users[index] = { ...users.users[index], ...updatedData };
    writeFile(filePath, users);
    res.send("Done Updating data");
  }
});
// ----------------------------------
// -----------------------------Question 3---------------------------------
// Delete Request
app.delete("/delete{/:id}", async (req, res, next) => {
  const id = req.params.id || req.body.id;
  let users = await readFile(filePath);
  const startLength = users.users.length;
  const updatedUsers = users.users.filter((user) => user.id != id);
  if (updatedUsers.length === startLength) {
    res.status(404).send("User is not found");
  } else {
    writeFile(filePath, { users: updatedUsers });
    res.send("User Deleted");
  }
});
app.listen(port, "127.0.0.1", () => {
  console.log(`Server is running on port ${port} 🚀🚀`);
});
