import OrderModel from '../database/models/order.model';
import ProductModel from '../database/models/product.model';
import { Order } from '../types/Order';
import { ServiceResponse } from '../types/ServiceResponse';

// Function to list all orders along with details of associated products.
const list = async (): Promise<ServiceResponse<Order[]>> => {
  // Query all orders with associated products.
  const orders = await OrderModel.findAll({
    include: {
      model: ProductModel,
      as: 'productIds',
      attributes: ['id'],
    },
  });

  // Extract order data values and map them to the desired format.
  const orderDataValues = orders.map((order) => order.dataValues);
  const ordersList = orderDataValues.map((order) => {
    // Get the IDs of products associated with the orders.
    const productIds = order.productIds?.map((product) => {
      const productIdsList = typeof product === 'object' ? product.id : product;
      return productIdsList;
    });
    return { ...order, productIds };
  });

  // Return a successful service response with the orders list.
  return { status: 'SUCCESSFUL', data: ordersList };
};

export default {
  list,
};
