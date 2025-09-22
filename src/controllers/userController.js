const bcrypt = require("bcryptjs");
const path = require("path");
const multer = require("multer");
const validateUser = require("../../validation/userValidation");
const userModal = require("../models/userModel");
const validateUserUpdate = require("../../validation/userUpdateValidation");

const allowedMimeTypes = ["image/jpeg", "image/png", "image/gif"];
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads/user");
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
}).array("avatar", 3);
const createUser = async (req, res) => {
  const data = req.body;
  const avatarFiles = req.files;
  const err = validateUser(data, avatarFiles);
  const errEmail = await userModal.checkEmail(data.email);
  if (Object.keys(err).length > 0) {
    return res.status(400).json({ errors: err });
  }
  if (Object.keys(errEmail).length > 0) {
    return res.status(400).json({ errors: errEmail });
  }
  data.avatar = avatarFiles ? avatarFiles.map((file) => file.path) : [];
  data.avatar = JSON.stringify(data.avatar);
  data.password = await bcrypt.hash(data.password, 10);
  data.id_country = parseInt(data.id_country);
  data.level = parseInt(data.level);
  const user = await userModal.createUser(data);
  res.json(user);
};
const checkLoginUser = async (req, res) => {
  const data = req.body;
  const checklogin = await userModal.checkLoginUser(data);
  if (!checklogin) {
    res.status(400).json({ message: "email hoặc pass sai" });
  }
  res.json({
    message: "Đăng nhập thành công",
    user: checklogin,
  });
};
const getUser = async (req, res) => {
  const id = parseInt(req.params.id);
  const user = await userModal.getUser(id);
  const { level, password, ...userWithoutPassword } = user; //xóa password
  res.json(userWithoutPassword);
};
const updateUser = async (req, res) => {
  const avatarFiles = req.files;
  const id = parseInt(req.params.id);
  let { name, password, phone, avatar, address, id_country } = req.body;
  id_country = parseInt(id_country);
  password = await bcrypt.hash(password, 10);
  avatar = avatarFiles ? avatarFiles.map((file) => file.path) : [];
  avatar = JSON.stringify(avatar);
  const err = validateUserUpdate(
    { name, password, phone, avatar, address, id_country },
    avatarFiles
  );
  if (Object.keys(err).length > 0) {
    return res.status(400).json({ errors: err });
  }
  const user = await userModal.updateUser(
    { name, password, phone, avatar, address, id_country },
    id
  );
  const { level, password: _password, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
};
module.exports = {
  createUser,
  upload,
  checkLoginUser,
  getUser,
  updateUser,
};
