import express from 'express';
import productsRouter from './routes/products.routes';
import ordersRouter from './routes/orders.routes';
import loginRouter from './routes/login.routes';

const app = express();

// Middleware para lidar com JSON
app.use(express.json());

// Roteadores
app.use('/products', productsRouter);
app.use('/orders', ordersRouter);
app.use('/login', loginRouter);

export default app;
