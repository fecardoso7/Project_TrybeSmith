import Joi from 'joi';

// Define a Joi schema for validating product addition requests.
const addProductSchema = Joi.object({
  name: Joi.string().min(3).required(), // Ensure 'name' is a string with a minimum length of 3 characters and is required.
  price: Joi.string().min(3).required(), // Ensure 'price' is a string with a minimum length of 3 characters and is required.
  orderId: Joi.number().required(), // Ensure 'orderId' is a number and is required.
});

export default addProductSchema;
