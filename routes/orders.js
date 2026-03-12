const express = require('express');
const router = express.Router();
// Import the Mongoose model (Note: no curly braces because of how we exported it)
const Order = require('../models/Order');

// 1. READ: Retrieve all orders (with optional filtering)
// Example: GET /api/orders or GET /api/orders?isCompleted=true
router.get('/orders', async (req, res) => {
  try {
    const filter = {};
    // Requirement: Add at least one query parameter to filter results
    if (req.query.isCompleted) {
      filter.isCompleted = req.query.isCompleted === 'true';
    }

    const orders = await Order.find(filter);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: "Server error while fetching orders." });
  }
});

// 2. READ: Retrieve a single order by ID
router.get('/orders/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: "Order not found." });
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: "Invalid ID format or server error." });
  }
});

// 3. CREATE: Save a new order to MongoDB
router.post('/orders', async (req, res) => {
  try {
    // Mongoose handles validation based on our Schema!
    const newOrder = new Order(req.body);
    const savedOrder = await newOrder.save();
    res.status(201).json({ message: "Order placed!", order: savedOrder });
  } catch (error) {
    // Handle validation errors (e.g., missing required fields)
    res.status(400).json({ error: error.message });
  }
});

// 4. UPDATE: Modify an existing order by ID
router.patch('/orders/:id', async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true } // Returns the new doc & checks schema rules
    );
    if (!updatedOrder) return res.status(404).json({ error: "Order not found." });
    res.json({ message: "Order updated!", order: updatedOrder });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 5. DELETE: Remove an order by ID
router.delete('/orders/:id', async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) return res.status(404).json({ error: "Order not found." });
    res.json({ message: "Order deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: "Server error during deletion." });
  }
});

module.exports = router;