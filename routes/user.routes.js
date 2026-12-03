import { Router } from "express";
import { getUsers, getUser } from "../controllers/user.controller.js";

import authorize from "../middlewares/auth.middleware.js";
import errorMiddleware from "../middlewares/error.middleware.js";

const userRouter = Router();

// get all users
userRouter.get('/', getUsers);
// get user by id
userRouter.get('/:id', authorize, getUser);

userRouter.post('/', (req, res) => {
    res.send({ body: { title: "POST create user" } });
});

userRouter.put('/:id', (req, res) => {
    res.send({ body: { title: "PUT update user by id" } });
});

userRouter.delete('/:id', (req, res) => {
    res.send({ body: { title: "DELETE user by id" } });
});

export default userRouter;