const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const countryController = require("../controllers/countryController");
const blogController = require("../controllers/blogController");

router.post("/user/create", userController.upload, userController.createUser);
router.post("/user/login", userController.checkLoginUser);
router.get("/getuser/:id", userController.getUser);
router.put(
  "/user/update/:id",
  userController.upload,
  userController.updateUser
);

router.get("/country/getall", countryController.getCountry);
router.post("/country/create", countryController.createCountry);
router.post("/country/delete/:id", countryController.deleteCountry);
router.put("/country/update/:id", countryController.updateCountry);

router.post("/blog/create", blogController.upload, blogController.createBlog);
router.get("/blog/getall", blogController.getBlog);
router.get("/blog/getblog/:id", blogController.getBlogbyId);
router.put(
  "/blog/update/:id",
  blogController.upload,
  blogController.updateBlog
);
router.post("/blog/delete/:id", blogController.deleteBlog);

module.exports = router;
