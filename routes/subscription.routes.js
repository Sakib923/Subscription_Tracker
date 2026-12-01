import { Router } from "express";
import authorize from "../middleware/auth.middleware.js";
import { createSubscription } from "../controllers/subscription.controller.js";

const subscriptionRouter = Router();

subscriptionRouter.get('/', (req, res) => {
    res.send({ title: 'GET  all subscriptions' });
});

subscriptionRouter.get('/user/:id', (req, res) => {
    res.send({ title: 'GET  all subscriptions of a user' });
});

subscriptionRouter.post('/', authorize, createSubscription);

subscriptionRouter.post('/:id', (req, res) => {
    res.send({ title: 'CREATE a subscription' });
});

subscriptionRouter.put('/id', (req, res) => {
    res.send({ title: 'UPDATE subscriptions' });
});

subscriptionRouter.delete('/id', (req, res) => {
    res.send({ title: 'DELETE subscriptions' });
});

subscriptionRouter.put('/:id/cancel', (req, res) => {
    res.send({ title: 'CANCEL a subscriptions' });
});

subscriptionRouter.get('/upcoming-renewals', (req, res) => {
    res.send({ title: 'GET  all upcoming renewals of subscriptions' });
});


export default subscriptionRouter;