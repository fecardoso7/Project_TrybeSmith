import { Router } from 'express';
import ordersController from '../controllers/orders.controller';

const ordersRouter = Router();

// Define a route to handle the GET request for listing orders
ordersRouter.get('/', ordersController.list);

export default ordersRouter;
