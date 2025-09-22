const { PrismaClient } = require("../generated/client");

const pirsma = new PrismaClient();

const getCountry = async () => {
  return pirsma.country.findMany();
};
const createCountry = async (data) => {
  return pirsma.country.create({ data });
};
const updateCountry = async (id, data) => {
  return pirsma.country.update({ where: { id }, data });
};
const deleteCountry = async (id) => {
  return pirsma.country.delete({ where: { id } });
};
module.exports = {
  getCountry,
  createCountry,
  updateCountry,
  deleteCountry,
};
