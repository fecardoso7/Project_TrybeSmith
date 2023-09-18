import { Router } from 'express';
import { create, list } from '../controllers/products.controller';

const productsRouter = Router();

// Define a route to handle POST requests for creating a new product.
productsRouter.post('/', create);

// Define a route to handle GET requests for listing products.
productsRouter.get('/', list);

export default productsRouter;
