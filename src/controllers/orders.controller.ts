import { Request, Response } from 'express';
import mapStatusHttp from '../utils/mapStatusHttp';
import ordersService from '../services/orders.service';

const listOrders = async (req: Request, res: Response) => {
  // Call the ordersService to retrieve a list of orders.
  const serviceResponse = await ordersService.list();
  const { status, data } = serviceResponse;

  // Set the HTTP response status and send the data as a JSON response.
  res.status(mapStatusHttp(status)).json(data);
};

export default {
  list: listOrders,
};
