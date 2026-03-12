const mongoose = require('mongoose');

// We combine 'Product' and 'Order' into one Schema for the database
const orderSchema = new mongoose.Schema({
  // 1. String + Required
  customerName: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true
  },
  // 2. String + Required
  drinkType: {
    type: String,
    required: [true, 'Drink type is required']
  },
  // 3. String + Validation (Enum)
  size: {
    type: String,
    enum: ['Small', 'Medium', 'Large'],
    default: 'Medium' // 4. Default value
  },
  // 5. Number + Validation (Min)
  quantity: {
    type: Number,
    min: [1, 'Quantity cannot be less than 1'],
    default: 1
  },
  price: {
    type: Number
  },
  // 6. Boolean + Default
  isCompleted: {
    type: Boolean,
    default: false
  },
  // 7. Date + Default
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Export the Model
module.exports = mongoose.model('Order', orderSchema);