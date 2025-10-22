const jwt = require("jsonwebtoken");
const commentModel = require("../models/commentModel");
const validationComment = require("../validation/commentValidation");

const createComment = async (req, res) => {
  try {
    const data = req.body;
    data.id_blog = parseInt(data.id_blog);
    data.id_user = parseInt(data.id_user);
    const err = await commentModel.checkMemberComment(
      data.id_blog,
      data.id_user
    );
    if (Object.keys(err).length > 0) {
      return res.status(400).json({ errors: err });
    }
    const errInput = validationComment(data);
    if (Object.keys(errInput).length > 0) {
      return res.status(400).json({ errors: errInput });
    }
    data.level = parseInt(data.level);
    if (data.id_comment) {
      data.id_comment = parseInt(data.id_comment);
    }
    const comment = await commentModel.createComment(data);
    return res.json(comment);
  } catch (error) {
    console.error("Lỗi khi tạo bình luận:", error);
    return res.status(500).json({ error: "Lỗi server" });
  }
};
const getAllComment = async (req, res) => {
  const id = parseInt(req.params.id);
  const comment = await commentModel.getAllCommentById(id);
  return res.json(comment);
};
module.exports = {
  createComment,
  getAllComment,
};
