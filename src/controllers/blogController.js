const multer = require("multer");
const validationBlog = require("../../validation/blogValidation");
const path = require("path");
const blogModel = require("../models/blogModel");

const allowedMimeTypes = ["image/jpeg", "image/png", "image/gif"];
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads/blog");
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
}).single("image");
const createBlog = async (req, res) => {
  const data = req.body;
  const avatarFile = req.file;
  const err = validationBlog(data, avatarFile);
  if (Object.keys(err).length > 0) {
    return res.status(400).json({ errors: err });
  }
  data.image = avatarFile ? avatarFile.path : [];
  try {
    const blog = await blogModel.createBlog(data);
    return res.json(blog);
  } catch (error) {
    return res.status(500).json({ errors: "Lỗi server khi tạo blog." });
  }
};
const getBlog = async (req, res) => {
  const blog = await blogModel.getBlog();
  return res.json(blog);
};
const getBlogbyId = async (req, res) => {
  const id = parseInt(req.params.id);
  const blog = await blogModel.getBlogbyId(id);
  return res.json(blog);
};
const updateBlog = async (req, res) => {
  const id = parseInt(req.params.id);
  const data = req.body;
  const avatarFile = req.file;
  const err = validationBlog(data, avatarFile);
  if (Object.keys(err).length > 0) {
    return res.status(400).json({ errors: err });
  }
  data.image = avatarFile ? avatarFile.path : [];
  try {
    const blog = await blogModel.updateBlog(id, data);
    return res.json(blog);
  } catch (error) {
    return res.status(500).json({ errors: "Lỗi server khi tạo blog." });
  }
};
const deleteBlog = async (req, res) => {
  const id = parseInt(req.params.id);
  await blogModel.deleteBlog(id);
  res.json({ message: "Blog delete success" });
};
module.exports = {
  upload,
  createBlog,
  getBlog,
  getBlogbyId,
  updateBlog,
  deleteBlog,
};
