// app.js
const express = require("express");
const app = express();
const port = 4000;
const userRouter = express.Router();
const adminRouter = express.Router();

userRouter.use((req, res, next) => {
  console.log("Middleware Called");
  next();
});
userRouter.get("/", (req, res) => {
  setTimeout(() => {
    res.send("I am called after Middleware");
  }, 2000);
});

userRouter.param("userId", (req, res, next, userId) => {
  console.log(`Middleware Called for User ID: ${userId}`);
  next();
});
userRouter.get("/:userId", (req, res) => {
  const { userId } = req.params;
  res.send(`user id is ${userId}`);
});

userRouter.param("section", (req, res, next, section) => {
  console.log(`Middleware called for Section: ${section}`);
  next();
});
userRouter.get("/:userId/:section", (req, res) => {
  const { userId, section } = req.params;
  res.send(`section ${section} of userId ${userId} is being displayed`);
});

/* 
  shorter syntax:
  adminRouter.use((req, res, next) => {
  console.log("Yo! man this is /admin Middleware");
  next();
}); */
adminRouter.use("/", (req, res, next) => {
  console.log("Yo! man this is /admin Middleware");
  next();
});
adminRouter.get("/", (req, res) => {
  res.send("Hey Admin, SUP?");
});

//.param for subRoutes
adminRouter.param("adminId", (req, res, next, adminId) => {
  console.log(`Middleware for the /adminId : ${adminId} is rockin' baby!!!`);
  next();
});
adminRouter.get("/:adminId", (req, res) => {
  const { adminId } = req.params;
  res.send(`Hey Admin : ${adminId}, SUP?`);
});

app.use((req, res, next) => {
  console.log("MIDDLEWARE FOR THE ROOT APP");
  next();
});
app.use("/user", userRouter);
app.use("/admin", adminRouter);

app.get("/", (req, res) => {
  res.send("Hello, Express!");
});

/* app.get("/user", (req, res) => {
  res.send("Hello, User!");
});
 */
app.listen(port, (err) => {
  if (err) console.log(err);
  console.log(`App listening at http://localhost:${port}`);
});
