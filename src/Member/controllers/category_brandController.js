const category_brandModel = require("../models/category_brandModel");

const getCategory = async (req, res) => {
  const category = await category_brandModel.getCategory();
  return res.json(category);
};
const getBrand = async (req, res) => {
  const brand = await category_brandModel.getBrand();
  return res.json(brand);
};

module.exports = {
  getCategory,
  getBrand,
};
