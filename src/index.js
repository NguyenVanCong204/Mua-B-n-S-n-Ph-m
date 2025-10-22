const express = require("express");
const cors = require("cors");
const app = express();
const port = 3001;

app.use(express.json()); //middleware (trung gian xử lý request)
app.use(cors());
app.use(express.urlencoded({ extended: true }));

app.use("/public", express.static("public"));
//Cho phép truy cập trong fodel public để hiển thị ảnh
//http://localhost:3001/public/uploads/user/avatar-1754283443994-80769345.png

app.use("/api", require("./router/api"));
app.use("/api/member", require("./Member/router/api"));

app.get("/", (req, res) => {
  res.send("Hello, Express.js!");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
