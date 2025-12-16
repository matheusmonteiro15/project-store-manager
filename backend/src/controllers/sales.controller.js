const { salesService } = require('../services');
const translateStatusToHTTPCode = require('../utils/translateStatusToHTTPCode');

const findAll = async (req, res) => {
  const { status, data } = await salesService.findAll();

  return res.status(translateStatusToHTTPCode(status)).json(data);
};

const findById = async (req, res) => {
  const { id } = req.params;
  const { status, data } = await salesService.findById(id);

  return res.status(translateStatusToHTTPCode(status)).json(data);
};

const postSales = async (req, res) => {
  const { body } = req;
  const { status, data } = await salesService.postSales(body);

  return res.status(translateStatusToHTTPCode(status)).json(data);
};

const excludeSales = async (req, res) => {
  const { id } = req.params;
  const { status, data } = await salesService.excludeSales(id);

  if (data) {
    return res.status(translateStatusToHTTPCode(status)).json(data);
  }
  return res.status(translateStatusToHTTPCode(status)).end();
};

module.exports = {
  findAll,
  findById,
  postSales,
  excludeSales,
};