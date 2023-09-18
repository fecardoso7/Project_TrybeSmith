import ProductModel, { ProductInputtableTypes } from '../database/models/product.model';
import { Product } from '../types/Product';
import { ServiceResponse } from '../types/ServiceResponse';
import validateNewProduct from '../validations/validateNewProduct';

// Define the ProductService interface to specify the contract for product-related services.
export interface ProductService {
  create(product: ProductInputtableTypes): Promise<ServiceResponse<Product>>;
  list(): Promise<ServiceResponse<Product[]>>;
}

// Implement the ProductService interface with actual service functions.
const productService: ProductService = {
  async create(product: ProductInputtableTypes): Promise<ServiceResponse<Product>> {
    // Validate the input product data.
    const error = validateNewProduct(product);
    if (error) return error;

    // Create a new product using the ProductModel and return the response.
    const newProduct = await ProductModel.create(product);
    return { status: 'CREATED', data: newProduct.dataValues };
  },

  async list(): Promise<ServiceResponse<Product[]>> {
    // Retrieve a list of products from the database and format the response.
    const products = await ProductModel.findAll();

    return { 
      status: 'SUCCESSFUL', 
      data: products.map((product) => product.dataValues),
    };
  },
};

export default productService;
