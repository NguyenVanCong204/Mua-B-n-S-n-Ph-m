const productModel = require("../models/productModel");
const path = require("path");
const multer = require("multer");
const productValidation = require("../validation/productValidation");
const productValidationUpdate = require("../validation/productValidationUpdate");
const fs = require("fs");

const allowedMimeTypes = ["image/jpeg", "image/png", "image/gif"];
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads/member/category");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)
    );
  },
});
const fileFilter = (req, file, cb) => {
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "File không hợp lệ. Chỉ chấp nhận hình ảnh JPEG, PNG, GIF , ..."
      ),
      false
    );
  }
};
const upload = multer({
  storage,
  fileFilter,
}).array("image", 3);
const createProduct = async (req, res) => {
  const data = req.body;
  const files = req.files;
  data.image = files ? files.map((f) => f.path) : [];
  const err = productValidation(data, files);
  if (Object.keys(err).length > 0) {
    return res.status(400).json({ errors: err });
  }
  data.id_category = parseInt(data.id_category);
  data.id_brand = parseInt(data.id_brand);
  data.id_user = parseInt(data.id_user);
  data.price = parseInt(data.price);
  if (data.status) {
    data.status = parseInt(data.status);
  }
  if (data.sale) {
    data.sale = parseInt(data.sale);
  }

  data.image = JSON.stringify(data.image);
  const product = await productModel.createProduct(data);
  return res.json(product);
};
const getAllProduct = async (req, res) => {
  const id = parseInt(req.params.id);
  const product = await productModel.getAllProduct(id);
  return res.json(product);
};
const getFirstProduct = async (req, res) => {
  const id = parseInt(req.params.id);
  const product = await productModel.getFirtProduct(id);
  return res.json(product);
};
const deleteProduct = async (req, res) => {
  const id = parseInt(req.params.id);
  const product = await productModel.deleteProduct(id);
  return res.json(product);
};
const getAvatar = async (req, res) => {
  const id = parseInt(req.params.id);
  const product = await productModel.getAvatar(id);
  return res.json(product);
};
const updateProduct = async (req, res) => {
  const id = parseInt(req.params.id);
  const avatarproduct = await productModel.getAvatar(id);
  const avatarold = JSON.parse(avatarproduct.image);
  const data = req.body;
  const files = req.files ? req.files : [];
  const err = productValidationUpdate.producValidationUpdate(data, files);
  if (Object.keys(err).length > 0) {
    return res.status(400).json({ errors: err });
  } else {
    data.id_category = parseInt(data.id_category);
    data.id_brand = parseInt(data.id_brand);
    data.price = parseInt(data.price);
    data.status = parseInt(data.status);
    data.sale = parseInt(data.sale);
    if (files && files.length > 0) {
      if (data.imageDelete) {
        const avatarnew1 = avatarold.filter(
          (f) => !data.imageDelete.includes(f)
        );
        const avatarnew2 = files ? files.map((f) => f.path) : [];
        const avatarnew = [...avatarnew1, ...avatarnew2];
        const err = productValidationUpdate.checkFile(avatarnew);
        if (Object.keys(err).length > 0) {
          return res.status(400).json({ errors: err });
        }
        data.image = JSON.stringify(avatarnew);
        const { imageDelete, ...productnew } = data;
        await productModel.updateProduct(id, productnew);
        return res.json({ message: "Update product thành công khi gửi files" });
      } else {
        const avatarnew1 = files ? files.map((f) => f.path) : [];
        const avatarnew = [...avatarnew1, ...avatarold];
        const err = productValidationUpdate.checkFile(avatarnew);
        if (Object.keys(err).length > 0) {
          return res.status(400).json({ errors: err });
        }
        data.image = JSON.stringify(avatarnew);
        await productModel.updateProduct(id, data);
        return res.json({ message: "Update product thành công khi gửi files" });
      }
    } else {
      if (data.imageDelete) {
        const avatarnew = avatarold.filter(
          (f) => !data.imageDelete.includes(f)
        );
        const err = productValidationUpdate.checkFile(avatarnew);
        if (Object.keys(err).length > 0) {
          return res.status(400).json({ errors: err });
        }
        data.image = JSON.stringify(avatarnew);
        const { imageDelete, ...productnew } = data;
        await productModel.updateProduct(id, productnew);
        return res.json({ message: "Update product thành công" });
      } else {
        const { imageDelete, ...productnew } = data;
        await productModel.updateProduct(id, productnew);
        return res.json({ message: "Update product thành công" });
      }
    }
  }
};
const getProductBy6 = async (req, res) => {
  const product = await productModel.getProductBy6();
  return res.json(product);
};
const getProductCart = async (req, res) => {
  const data = req.body || {};
  const ids = Object.keys(data).map(Number);
  const product = await productModel.getProductCart(ids);
  const result = product.map((p) => ({ ...p, qty: data[p.id] || 0 }));
  return res.json(result);
};
const SearchProduct = async (req, res) => {
  try {
    const name = req.query.name || "";
    const product = await productModel.SearchProduct(name);
    return res.status(200).json(product);
  } catch (error) {
    console.error("SearchProduct error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
module.exports = {
  createProduct,
  upload,
  getAllProduct,
  getFirstProduct,
  deleteProduct,
  updateProduct,
  getAvatar,
  getProductBy6,
  getProductCart,
  SearchProduct,
};
