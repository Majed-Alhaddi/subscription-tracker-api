import arcjet, { shield, detectBot, tokenBucket } from "@arcjet/node";
import { ARCJET_KEY } from './env.js'

const aj = arcjet({
    key: ARCJET_KEY,
    characteristics: ["ip.src"],
    rules: [
        // Shield protects your app from common attacks such as SQL injection
        shield({ mode: "LIVE" }),
        // detectBot is applied in LIVE mode, allowing only search engine bots
        detectBot({
            mode: "LIVE",
            // Block all bots except the following
            allow: ["CATEGORY:SEARCH_ENGINE"],
        }),
        // Token bucket rate limiting applied in LIVE mode
        tokenBucket({
            mode: "LIVE",
            refillRate: 5, // Refill 5 tokens per interval
            interval: 10, // Refill every 10 seconds
            capacity: 10, // Bucket capacity of 10 tokens
        }),
    ],
});

export default aj;