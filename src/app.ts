import express from 'express';
import productsRouter from './routes/products.routes';
import ordersRouter from './routes/orders.routes';

const app = express();

// Middleware para lidar com JSON
app.use(express.json());

// Roteadores
app.use('/products', productsRouter);
app.use('/orders', ordersRouter);

export default app;
