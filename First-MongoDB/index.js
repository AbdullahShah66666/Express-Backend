const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

mongoose
  .connect("mongodb://127.0.0.1:27017/testDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("Mongo Error", err));

const User = mongoose.model("User", {
  name: String,
  email: String,
});

app.post("/user", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json({ success: true, user });
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

//wrong : User.replaceOne({ name: "Abdullah" }, { name: "Abdullah Replaced" });

// User.insertOne({
//   name: "Abdullah after failed replace test",
//   email: "123@gmail.com",
//   hobby: "sports",
// })
//   .then((result) => {
//     console.log("Inserted one user: ", result);
//   })
//   .catch((err) => {
//     console.log("Error inserting data: ", err);
//   });

// app.delete("/users", async (req, res) => {

// });

// User.deleteOne({ name: "Abdullah 2" })
//   .then((result) => {
//     console.log("Deleted one user: ", result);
//   })
//   .catch((err) => {
//     console.error("Error deleting user:", err);
//   });

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
