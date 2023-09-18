// Define the Order type with properties id, userId, and productIds.
export type Order = {
  id: number; // Unique identifier for the order.
  userId: number; // Identifier for the user associated with the order.
  productIds?: (number | { id: number })[]; // Optional array of product identifiers.
};
