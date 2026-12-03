import { Router } from "express";

const subscriptionRouter = Router();

subscriptionRouter.get('/', (req, res) => {
    res.send({ body:{ title: "GET all subscriptions"} });
});

subscriptionRouter.get('/:id', (req, res) => {
    res.send({ body:{ title: "GET subscription by id"} });
});

subscriptionRouter.post('/', (req, res) => {
    res.send({ body:{ title: "POST create subscription"} });
});

subscriptionRouter.put('/:id', (req, res) => {
    res.send({ body:{ title: "PUT update subscription by id"} });
}); 

subscriptionRouter.delete('/:id', (req, res) => {
    res.send({ body:{ title: "DELETE subscription by id"} });
}); 


subscriptionRouter.get('/user/:id', (req, res) => {
    res.send({ body:{ title: "GET all subscriptions by user id"} });
});

subscriptionRouter.put('/:id/cancel', (req, res) => {
    res.send({ body:{ title: "PUT cancel subscription by id"} });
});

subscriptionRouter.get('/upcoming-renewals', (req, res) => {
    res.send({ body:{ title: "GET all subscriptions with upcoming renewals"} });
});


export default subscriptionRouter;