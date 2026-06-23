import { Router } from "express";

import { getSelectedMessages } from "../controllers/messagesController.js";
import { getFrontContact } from "../controllers/contactsController.js";

const messageRouter = Router();

messageRouter.patch('/getSelectedMessages', getSelectedMessages);
messageRouter.patch('/getFrontContacts', getFrontContact);

export default messageRouter;

