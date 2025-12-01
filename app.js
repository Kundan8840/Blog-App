require("dotenv").config();
const path = require("path")// view ejs ke use hota hai (path module) 
const express=  require('express');
const userRoute = require("./routes/user");
const blogRoute = require("./routes/blog");
const mongoose = require("mongoose");
const cookiePaser = require("cookie-parser");
const Blog = require('./models/blog')
const {
  checkForAuthenticationCookie,
} = require("./middlewares/authentication");

const app = express();

const PORT = process.env.PORT || 8000;

mongoose
  //.connect("mongodb://localhost:27017/blogify") local memmory ke liye 
  .connect(process.env.MONGO_URL)
  .then((e) => console.log("MongoDB Connected"));


app.set("view engine", "ejs");// view engine ejs hai
app.set("views",path.resolve("./views"));// views path set kiye hau
// use middleware
app.use(express.urlencoded({ extended: false }));
app.use(cookiePaser());
app.use(checkForAuthenticationCookie("token"));
app.use(express.static(path.resolve("./public")));// image ke liye middleware use karna hai home pe image uploda karne ke liye hota




app.get("/", async (req, res) => {
  const allBlogs = await Blog.find({});
  res.render("home", {
    user: req.user,
    blogs: allBlogs,
  });
});

app.use("/user", userRoute);
app.use("/blog", blogRoute);

app.listen(PORT,()=>{
    console.log(`server started at PORT :${PORT}`);
})