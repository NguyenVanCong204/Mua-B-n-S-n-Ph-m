const { PrismaClient } = require("../../generated/client");

const prisma = new PrismaClient();

const createComment = async (data) => {
  return prisma.comment.create({ data });
};
const checkMemberComment = async (id_blog, id_user) => {
  const err = {};
  try {
    const check = await prisma.comment.findFirst({
      where: { AND: [{ id_blog: id_blog }, { id_user: id_user }] },
    });
    if (check) {
      err.check = "Bạn đã comment trong bài viết này";
    }
  } catch (error) {
    console.error("Lỗi khi kiểm tra email:", error.message);
    err.system = "Lỗi hệ thống khi kiểm tra email";
  }
  return err;
};
module.exports = {
  createComment,
  checkMemberComment,
};
