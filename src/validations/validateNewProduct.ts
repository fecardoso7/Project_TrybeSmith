import { ProductInputtableTypes } from '../database/models/product.model';
import { ServiceResponseError } from '../types/ServiceResponse';
import addProductSchema from './schemas';

const validateNewProduct = (product: ProductInputtableTypes): ServiceResponseError | undefined => {
  // Use a schema to validate the product data.
  const { error } = addProductSchema.validate(product);

  // If there is an error, handle it accordingly and return an error response.
  if (error) {
    if (error.message.includes('is required')) {
      // If the error message includes 'is required', it indicates a missing field.
      return { status: 'BAD_REQUEST', data: { message: error.message } };
    }
    // For other validation errors, return a 'UNPROCESSABLE' status.
    return { status: 'UNPROCESSABLE', data: { message: error.message } };
  }

  // If no errors were found, return undefined to indicate valid data.
};

export default validateNewProduct;
