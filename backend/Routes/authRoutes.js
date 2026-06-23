import { Router } from 'express';

import { signUp, signIn, getToken, verifyToken, getUserData, signOut } from '../controllers/authController.js'

const authRouter = Router();

authRouter.post('/signUp', signUp);
authRouter.post('/signIn', signIn);
authRouter.get('/getToken', getToken);
authRouter.get('/getUserData', verifyToken, getUserData);
authRouter.patch('/signOut', signOut);


export default authRouter;