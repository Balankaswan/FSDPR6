const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

// Controllers
const userCtrl = require('./controllers/userController');
const productCtrl = require('./controllers/productController');
const cartCtrl = require('./controllers/cartController');
const orderCtrl = require('./controllers/orderController');

const app = express();
const PORT = process.env.PORT || 5001;

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// --- ROUTES ---

// -- User Routes --
app.post('/api/users', userCtrl.createUser);
app.get('/api/users', userCtrl.getUsers);
app.get('/api/users/:id', userCtrl.getUserById);
app.put('/api/users/:id', userCtrl.updateUser);
app.delete('/api/users/:id', userCtrl.deleteUser);

// -- Product Routes --
app.post('/api/products', productCtrl.createProduct);
app.get('/api/products', productCtrl.getProducts);
app.get('/api/products/:id', productCtrl.getProductById);
app.put('/api/products/:id', productCtrl.updateProduct);
app.delete('/api/products/:id', productCtrl.deleteProduct);

// -- Cart Routes --
app.get('/api/cart/:userId', cartCtrl.getCart);
app.post('/api/cart', cartCtrl.addToCart);
app.delete('/api/cart/remove', cartCtrl.removeFromCart);
app.delete('/api/cart/clear/:userId', cartCtrl.clearCart);

// -- Order Routes --
app.post('/api/orders', orderCtrl.createOrder);
app.get('/api/orders', orderCtrl.getAllOrders);
app.get('/api/orders/user/:userId', orderCtrl.getOrdersByUserId);
app.put('/api/orders/:id', orderCtrl.updateOrderStatus);
app.delete('/api/orders/:id', orderCtrl.deleteOrder);

// Health check
app.get('/', (req, res) => res.send('API is running...'));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
