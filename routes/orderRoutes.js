const express = require('express');
const router = express.Router();
const { getOrders } = require('../services/orderManager');

// We use '/' here because the prefix is defined in server.js
router.get('/', (req, res) => {
  const orders = getOrders();
  res.json(orders);
});

module.exports = router;