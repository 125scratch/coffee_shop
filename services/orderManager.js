// orderManager.js

const { Product, Order } = require('../models/Order');

const getOrders = () => {
  // Create some mock products
  const espresso = new Product('Espresso', 3.50);
  const latte = new Product('Caffe Latte', 4.75);

  // Generate fake orders
  return [
    new Order(new Date().toISOString(), espresso, 'small', 2),
    new Order(new Date().toISOString(), latte, 'large', 1),
    new Order(new Date().toISOString(), latte, 'medium', 3)
  ];
};

// Export the function
module.exports = { getOrders };