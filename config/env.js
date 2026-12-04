import { config } from 'dotenv';

const environment = process.env.NODE_ENV || 'development';
config({ path: `.env.${environment}.local` });

const isLocalQStashUrl = /^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?\/?$/.test(process.env.QSTASH_URL || '');
if (environment === 'development' && isLocalQStashUrl && process.env.QSTASH_DEV === undefined) {
    process.env.QSTASH_DEV = 'true';
}

export const {
    PORT, NODE_ENV, SERVER_URL,
    DB_URI,
    JWT_SECRET, JWT_EXPIRES_IN,
    ARCJET_ENV, ARCJET_KEY,
    QSTASH_TOKEN, QSTASH_URL, QSTASH_DEV,
    QSTASH_CURRENT_SIGNING_KEY, QSTASH_NEXT_SIGNING_KEY,
    EMAIL_PASSWORD,
} = process.env;