import { Router } from "express";
import { getUser, getUsers } from "../controllers/user.controller.js";
import authorize from "../middleware/auth.middleware.js";
import errorMiddleware from "../middleware/error.middleware.js";

const userRouter = Router();

userRouter.get('/', getUsers);

userRouter.get('/:id', authorize, errorMiddleware, getUser);

userRouter.post('/', (req, res) => {
    res.send({ title: "CREATE new user"});
});

userRouter.put('/:id', (req, res) => {
    res.send({ title: "UPDATE user by id"});
});

userRouter.delete('/:id', (req, res) => {
    res.send({ title: "DELETE user"});
});

export default userRouter;