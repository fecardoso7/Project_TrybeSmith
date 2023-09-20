import { ProductInputtableTypes } from '../../src/database/models/product.model';
import { Product } from '../../src/types/Product';

// Valid product body with all required fields.
const validProductBody: ProductInputtableTypes = {
  "name": "Martelo de Thor",
  "price": "30 peças de ouro",
  "orderId": 4
};

// Valid product data from the database.
const validProductFromDB: Product = {
  "id": 1,
  "name": "Martelo de Thor",
  "price": "30 peças de ouro",
  "orderId": 4
};

// Product body with an empty "name" field.
const emptyNameProduct: ProductInputtableTypes = {
  "id": 1,
  "name": "",
  "price": "30 peças de ouro",
  "orderId": 4
};

// Product body without the "name" field.
const withoutNameProduct = {
  "id": 1,
  "price": "30 peças de ouro",
  "orderId": 4
};

// List of valid product data from the database.
const validProductListFromDB: Product[] = [
  {
    "id": 1,
    "name": "Pedra Filosofal",
    "price": "20 gold",
    "orderId": 1
  },
  {
    "id": 2,
    "name": "Lança do Destino",
    "price": "100 diamond",
    "orderId": 1
  }
];

export default {
  validProductBody,
  validProductFromDB,
  emptyNameProduct,
  validProductListFromDB,
  withoutNameProduct,
};
