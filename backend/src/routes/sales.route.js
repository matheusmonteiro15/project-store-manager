const route = require('express').Router();
const { salesController } = require('../controllers');
const ensureValidSale = require('../middlewares/ensureValidSale');

route.get('/', salesController.findAll);

route.get('/:id', salesController.findById);

route.post('/', ensureValidSale, salesController.postSales);

route.delete('/:id', salesController.excludeSales);

module.exports = route;