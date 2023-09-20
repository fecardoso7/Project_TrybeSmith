import bcrypt from 'bcryptjs';

// Define the number of salt rounds for bcrypt hashing. Use the environment variable BCRYPT_SALT_ROUNDS if available, or default to 10.
const SALT_ROUNDS = process.env.BCRYPT_SALT_ROUNDS || 10;

// Hashes a string using bcrypt.
function hash(string: string): string {
  return bcrypt.hashSync(string, SALT_ROUNDS);
}

export default {
  hash,
};
