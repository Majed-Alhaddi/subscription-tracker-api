import { Router } from "express";
import authorize from "../middlewares/auth.middleware.js";
import authorizeRole from "../middlewares/role.middleware.js";
import {
    cancelSubscription,
    createSubscription,
    deleteSubscription,
    getAllSubscriptions,
    getSubscriptionById,
    getUpcomingRenewals,
    getUserSubscriptions,
    updateSubscription
} from "../controllers/subscription.controller.js";

const subscriptionRouter = Router();


// GET all subscriptions
subscriptionRouter.get('/', authorize, authorizeRole('admin'), getAllSubscriptions);

// GET all subscriptions with upcoming renewals
subscriptionRouter.get('/upcoming-renewals', authorize, getUpcomingRenewals);

// create a new subscription
subscriptionRouter.post('/', authorize, createSubscription);

// GET subscription by id
subscriptionRouter.get('/:id', authorize, getSubscriptionById);

// Update subscription by id
subscriptionRouter.put('/:id', authorize, updateSubscription);

// Delete subscription by id
subscriptionRouter.delete('/:id', authorize, deleteSubscription);

// Get all subscriptions for a specific user
subscriptionRouter.get('/user/:id', authorize, getUserSubscriptions);

// PUT cancel subscription by id
subscriptionRouter.put('/:id/cancel', authorize, cancelSubscription);

export default subscriptionRouter;