import { Router } from 'express';

import { searchContact } from '../controllers/contactsController.js';
import { verifyToken } from '../controllers/authController.js';

const contactRouter = Router();


contactRouter.patch('/search', verifyToken, searchContact);

export default contactRouter;