# Coffee Shop API - Assignment 5 (MongoDB)

## Setup Instructions
1. Clone the project and run `npm install` to install dependencies.
2. Create a `.env` file in the root directory.
3. Add your MongoDB connection string to the `.env` file:
   `MONGO_URI=mongodb+srv://<username>:<password>@cluster.xxx.mongodb.net/coffee_shop`
4. Start the server with `node server.js` or `npm start`.

## API Endpoints
- `GET /api/orders` - Get all orders (use `?isCompleted=true` to filter)
- `GET /api/orders/:id` - Get a specific order
- `POST /api/orders` - Create a new order
- `PATCH /api/orders/:id` - Update an order
- `DELETE /api/orders/:id` - Delete an order