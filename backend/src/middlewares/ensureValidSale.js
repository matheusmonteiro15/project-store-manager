const ensureMandatoryFields = require('../utils/ensureMandatoryFields');

const ensureValidSale = (req, res, next) => {
  const { body } = req;
  const productEnforcedFields = ['productId', 'quantity'];

  for (let i = 0; i < body.length; i += 1) {
    const product = body[i];
    const error = ensureMandatoryFields(product, productEnforcedFields);
    if (error) return res.status(400).json({ message: error });
  }

  return next();
};

module.exports = ensureValidSale;