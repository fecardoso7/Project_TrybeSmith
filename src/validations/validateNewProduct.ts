import { ProductInputtableTypes } from '../database/models/product.model';
import { ServiceResponseError } from '../types/ServiceResponse';

function validateNewProduct(product: ProductInputtableTypes): ServiceResponseError | undefined {
  const { name, price, orderId } = product;

  // Check if any of the required fields (name, price, orderId) are missing or empty.
  if (!name || !price || !orderId) {
    // If any of the fields are missing or empty, return an error response.
    return {
      status: 'INVALID_DATA',
      data: { message: 'Product data is invalid' },
    };
  }

  // If all required fields are present and non-empty, return undefined to indicate valid data.
  return undefined;
}

export default validateNewProduct;
