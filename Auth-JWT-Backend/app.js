//node -e "console.log(require('crypto').randomBytes(32).toString('hex'))" to generate a random JWT Secret Key
require("dotenv").config();

const cookieParser = require("cookie-parser");
const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const User = require("./models/user");
const app = express();
const PORT = process.env.PORT || 3001;

mongoose
  .connect("mongodb://localhost:27017/JWT-Auth")
  .then(() => {
    console.log("Successfully connected...");
  })
  .catch((err) => {
    console.error("Error connecting to DB: ", err.message);
  });

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("This is / route babyyyyy!!!");
});

app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);
  // console.log("hashedPassword: ", hashedPassword);

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.json({ error: "User already exists" });
  }

  const newUser = new User({
    name,
    email,
    password: hashedPassword,
  });
  await newUser.save();
  // const docs = await User.find({ name: "aabi" });
  // console.log(docs.map((doc) => doc.email));
  console.log(name, email, password);
  res.json({ message: "User registered successfully" });
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const userExists = await User.findOne({ email });
  if (!userExists) {
    return res.json({ error: "User does not exists!" });
  }

  const FoundUserFP = await User.findOne({ email }, "password");
  // console.log("FoundUserFP Password:", FoundUserFP.password);

  const passwordCorrect = await bcrypt.compare(password, FoundUserFP.password);
  // console.log(passwordCorrect);

  if (!passwordCorrect) {
    return res.json({ error: "Invalid password" });
  }

  const FoundUserFID = await User.findOne({ email }, "_id");
  userId = FoundUserFID._id.toString();

  // console.log("FoundUserFID UserID:", FoundUserFID._id.toString());
  // console.log(email);

  const token = jwt.sign({ userId, email }, process.env.JWT_SECRET,
     {
    expiresIn: "10m",
  });

  // res.json({ message: "User logged in successfully!" });

  res.cookie(
    "token",
    token
    //   {
    //   httpOnly: true,
    //   secure: false, // set to true in production (HTTPS)
    //   sameSite: "Lax",
    //   maxAge: 24 * 60 * 60 * 1000, // 1 day
    // }
  );
  res.json({ token });
});

app.get("/protectedRoute", (req, res) => {
  // const token = req.header("Authorization").replace("Bearer", "");

  // console.log(decodedData);
  // console.log(process.env.JWT_SECRET);
  const token = req.cookies.token;
  const decodedData = jwt.verify(token, process.env.JWT_SECRET);

  // console.log(token);
  // console.log(decodedData);

  res.json({ data: decodedData });
  // res.json(req.cookies.token);
  // res.json("wewew");
});

app.listen(PORT, () => {
  console.log(`App listening at ${PORT}`);
  //  console.log(Math.floor(Date.now() / 1000 + 60 * 60));
  console.log(process.env.JWT_SECRET);
});

//app.get("/", (req, res) => {
//   // res.cookie("name", "aabiiii");
//   let token = jwt.sign(
//     {
//       exp: Math.floor(Date.now() / 1000) + 60 * 60,
//       data: { username: "aabi", email: "123@example.com" },
//     },
//     "secret-key"
//   );
//   // console.log(token);
//   // res.cookie("token", token);
//   // res.send("Heeyyy!");

//   // bcrypt.genSalt(10, (err, salt) => {
//   //   bcrypt.hash("myPlaintextPassword", salt, (err, hash) => {
//   //     console.log("hash: ", hash);
//   //     console.log("salt: ", salt);
//   //   });
//   //   bcrypt.compare(
//   //     "myPlaintextPassword",
//   //     "$2b$10$IhcEDRMq3RdAjy.zYxuHnOx7BY/9ziGliRxvDs4szEc7Qd7PSihh6",
//   //     function (err, result) {
//   //       console.log(result);
//   //     }
//   //   );
//   // });
// });

// app.get("/read", (req, res) => {
//   //  console.log(req.cookies);
//   console.log(req.cookies.token);

//   jwt.verify(req.cookies.token, "secret-key", (err, decoded) => {
//     //    console.log("Error : ", err);
//     res.send(`Decoded Data ${decoded}`);
//     console.log(decoded);
//   });

//   // let data = jwt.verify(req.cookies.token, "secret-key");
//   // console.log(data);
//   //  res.send("Heeyyy! this is read");
// });
