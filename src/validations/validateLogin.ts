import { Login } from '../types/Login';
import { ServiceResponseError } from '../types/ServiceResponse';

// Validates a login object to ensure it contains both a username and password.
const validateLogin = (login: Login): ServiceResponseError | void => {
  const { username, password } = login;

  // Check if both username and password are provided in the login object
  if (!username || !password) {
    // Return a validation error response if any field is missing
    return { status: 'BAD_REQUEST', data: { message: '"username" and "password" are required' } };
  }
};

export default validateLogin;
