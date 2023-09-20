import bcrypt from 'bcryptjs';
import jwtUtil from '../utils/jwt.util';
import { ServiceResponse } from '../types/ServiceResponse';
import { Login } from '../types/Login';
import { Token } from '../types/Token';
import validateLogin from '../validations/validateLogin';
import UserModel from '../database/models/user.model';

// Verifies user login credentials.
async function verifyLogin(login: Login): Promise<ServiceResponse<Token>> {
  // Validate login credentials.
  const error = validateLogin(login);
  if (error) return error;

  // Find the user by username in the database.
  const foundUser = await UserModel.findOne({ where: { username: login.username } });
  
  // Check if user exists and if the password matches.
  if (!foundUser || !bcrypt.compareSync(login.password, foundUser.dataValues.password)) {
    return { status: 'UNAUTHORIZED', data: { message: 'Username or password invalid' } };
  }

  // Generate a JWT token with user information.
  const { id, username } = foundUser.dataValues;
  const token = jwtUtil.sign({ id, username });

  return { status: 'SUCCESSFUL', data: { token } };
}

export default {
  verifyLogin,
};
