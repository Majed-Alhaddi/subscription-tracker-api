import { Router } from "express";

const userRouter = Router();

userRouter.get('/', (req, res) => {
    res.send({ body: { title: "GET all users" } });
});

userRouter.get('/:id', (req, res) => {
    res.send({ body: { title: "GET user by id" } });
});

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