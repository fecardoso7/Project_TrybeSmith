import { Request, Response } from 'express';
import productsService from '../services/products.service';
import mapStatusHttp from '../utils/mapStatusHttp';

export const create = async (req: Request, res: Response) => {
  // Extract data from the request body.
  const { name, price, orderId } = req.body;
  
  // Call the productsService to create a new product.
  const serviceResponse = await productsService.create({ name, price, orderId });

  // Set the HTTP response status and send the service response data as JSON.
  res.status(mapStatusHttp(serviceResponse.status)).json(serviceResponse.data);
};

export const list = async (req: Request, res: Response) => {
  // Call the productsService to retrieve a list of products.
  const serviceResponse = await productsService.list();

  // Set the HTTP response status and send the service response data as JSON.
  res.status(mapStatusHttp(serviceResponse.status)).json(serviceResponse.data);
};
