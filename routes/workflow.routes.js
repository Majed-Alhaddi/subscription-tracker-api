import { Router } from "express";
import { sendReminders } from "../controllers/workflow.controller.js";
import {
    NODE_ENV,
    QSTASH_CURRENT_SIGNING_KEY,
    QSTASH_DEV,
    QSTASH_NEXT_SIGNING_KEY,
} from "../config/env.js";

const workflowRouter = Router();

const requireWorkflowSigningKeys = (req, res, next) => {
    const usesLocalQStashDevMode = NODE_ENV !== 'production' && (QSTASH_DEV === 'true' || QSTASH_DEV === '1');
    if (!usesLocalQStashDevMode && (!QSTASH_CURRENT_SIGNING_KEY || !QSTASH_NEXT_SIGNING_KEY)) {
        return res.status(503).json({ success: false, error: 'Workflow signing keys are not configured' });
    }

    next();
};

workflowRouter.post('/subscription/reminder', requireWorkflowSigningKeys, sendReminders);

export default workflowRouter;