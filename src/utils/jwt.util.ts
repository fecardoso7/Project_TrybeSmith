import jwt from 'jsonwebtoken';

// Secret key used for JWT token generation.
const secret = process.env.JWT_SECRET || 'secret';

// Represents the payload of a JWT token.
type TokenPayload = {
  id: number; // User ID associated with the token.
  username: string; // Username associated with the token.
};

// Generates a JWT token with the given payload.
function sign(payload: TokenPayload): string {
  const token = jwt.sign(payload, secret);
  return token;
}

export default {
  sign,
};
