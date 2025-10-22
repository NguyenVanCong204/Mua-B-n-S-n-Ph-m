const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { requireAuth, authorize } = require("../../middlewares/authMiddleware");
const commentController = require("../controllers/commentController");
const category_brandController = require("../controllers/category_brandController");
const productController = require("../controllers/productController");
const historyController = require("../controllers/historyController");

router.post("/user/create", userController.upload, userController.createUser);
router.post("/user/login", userController.loginUser);
router.post("/user/token", userController.handleRefreshToken);
router.put(
  "/user/update/:id",
  requireAuth,
  userController.upload,
  userController.updateUser
);

router.post(
  "/user/comment",
  requireAuth,
  authorize(0),
  commentController.createComment
);
router.get("/user/getcomment/:id", commentController.getAllComment);

router.get("/user/category", category_brandController.getCategory);
router.get("/user/brand", category_brandController.getBrand);

router.post(
  "/user/product/add",
  requireAuth,
  productController.upload,
  productController.createProduct
);
router.get(
  "/user/product/list/:id",
  requireAuth,
  productController.getAllProduct
);
router.get("/user/product/getproduct/:id", productController.getFirstProduct);
router.get("/user/product/getavatar/:id", productController.getAvatar);
router.put(
  "/user/product/update/:id",
  requireAuth,
  productController.upload,
  productController.updateProduct
);
router.delete(
  "/user/product/delete/:id",
  requireAuth,
  productController.deleteProduct
);
router.get("/user/product/getnewproduct", productController.getProductBy6);
router.post("/user/product/getproductcart", productController.getProductCart);
router.get("/user/product/search", productController.SearchProduct);

router.post(
  "/user/product/order",
  requireAuth,
  historyController.CreateHistory
);

module.exports = router;
