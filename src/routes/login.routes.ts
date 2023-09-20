import { Router } from 'express';
import loginController from '../controllers/login.controller';

// Create a router for login-related routes.
const loginRouter = Router();

// Define a POST route for user login and associate it with the loginController's login function.
loginRouter.post('/', loginController.login);

export default loginRouter;
