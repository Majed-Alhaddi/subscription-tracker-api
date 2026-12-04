import { Router } from "express";
import { getUsers, getUser } from "../controllers/user.controller.js";

import authorize from "../middlewares/auth.middleware.js";
import authorizeRole from "../middlewares/role.middleware.js";

const userRouter = Router();

// get all users
userRouter.get('/', authorize, authorizeRole('admin'), getUsers);
// get user by id
userRouter.get('/:id', authorize, getUser);

export default userRouter;
