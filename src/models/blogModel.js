const { PrismaClient } = require("../generated/client");

const prisma = new PrismaClient();

const createBlog = async (data) => {
  return prisma.blog.create({ data });
};
const getBlog = async () => {
  return prisma.blog.findMany();
};
const getBlogbyId = async (id) => {
  return prisma.blog.findUnique({ where: { id: id } });
};
const updateBlog = async (id, data) => {
  return prisma.blog.update({ where: { id }, data });
};
const deleteBlog = async (id) => {
  return prisma.blog.delete({ where: { id } });
};
module.exports = {
  createBlog,
  getBlog,
  getBlogbyId,
  updateBlog,
  deleteBlog,
};
