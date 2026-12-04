<h1 align="center">Subscription Tracker API</h1>

<p align="center">
  A REST API for managing subscriptions, protecting user accounts, and sending automated renewal reminders.
</p>

<p align="center">
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-ES%20modules-339933?logo=nodedotjs&logoColor=white" alt="Node.js"></a>
  <a href="https://expressjs.com/"><img src="https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white" alt="Express"></a>
  <a href="https://www.mongodb.com/"><img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white" alt="MongoDB and Mongoose"></a>
  <a href="https://upstash.com/"><img src="https://img.shields.io/badge/Workflows-Upstash-00E9A3?logo=upstash&logoColor=white" alt="Upstash Workflow"></a>
</p>

## Introduction

Subscription Tracker API provides authenticated endpoints for account and subscription management. It uses scheduled workflows to notify users by email before active subscriptions renew.

**Live API:** [subscription-tracker-api-wqml.onrender.com](https://subscription-tracker-api-wqml.onrender.com)<br>
**Repository:** [Majed-Alhaddi/subscription-tracker-api](https://github.com/Majed-Alhaddi/subscription-tracker-api)

## Tech Stack

| Library / technology          | Purpose                                                                    |
| ----------------------------- | -------------------------------------------------------------------------- |
| Node.js (ES modules)          | JavaScript runtime and module system.                                      |
| Express                       | HTTP server, routing, and middleware.                                      |
| MongoDB and Mongoose          | Database and object modeling for users, subscriptions, and revoked tokens. |
| `jsonwebtoken` and `bcryptjs` | JWT authentication and password hashing.                                   |
| `cookie-parser`               | Parses cookies on incoming requests.                                       |
| Arcjet (`@arcjet/node`)       | IP shielding, bot detection, and token-bucket rate limiting.               |
| Upstash Workflow and QStash   | Trigger and run delayed renewal-reminder workflows.                        |
| Nodemailer                    | Sends renewal reminder emails through the configured Gmail transport.      |
| Day.js                        | Formats renewal dates and calculates reminder times.                       |
| dotenv                        | Loads the environment-specific local environment file.                     |

## Features

- Sign-up, sign-in, and sign-out using JWTs; passwords are hashed and signed-out tokens are revoked.
- User/admin authorization and owner-scoped access to user and subscription records.
- Subscription creation, lookup, editing, cancellation, and deletion, with renewal and status handling.
- Upcoming-renewal lookup for active subscriptions due within seven days.
- Arcjet protection on the main API routes.
- Upstash Workflow email reminders scheduled for 7, 5, 2, and 1 day before renewal.

## Getting Started

**Requirements:** Node.js, npm, and access to a MongoDB database.

```bash
npm ci
npm run dev
```

The app loads `.env.<NODE_ENV>.local`. Configure `PORT` for the HTTP listener and provide the environment variables below. Use `npm start` to run the production start script or `npm run lint` to lint the project.

## Environment Variables

Set the names below in your environment-specific local file or deployment environment. Keep all credentials private.

| Variable                                                | Purpose                                                                                |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `DB_URI`                                                | MongoDB connection string (required).                                                  |
| `PORT`                                                  | HTTP server port.                                                                      |
| `NODE_ENV`                                              | Selects the environment mode and local environment file.                               |
| `JWT_SECRET`, `JWT_EXPIRES_IN`                          | JWT signing and token lifetime.                                                        |
| `ARCJET_KEY`                                            | Arcjet API key.                                                                        |
| `SERVER_URL`                                            | Public base URL used for the QStash workflow callback.                                 |
| `QSTASH_URL`, `QSTASH_TOKEN`                            | Upstash Workflow endpoint and access token.                                            |
| `QSTASH_CURRENT_SIGNING_KEY`, `QSTASH_NEXT_SIGNING_KEY` | Workflow request signing keys; needed unless local QStash development mode is enabled. |
| `QSTASH_DEV`                                            | Enables local QStash development mode outside production.                              |
| `EMAIL_PASSWORD`                                        | Password for the configured Gmail mail transport.                                      |

## API Endpoints

Base path: `/api/v1`. Authenticated user routes use `Authorization: Bearer <token>`. The workflow callback is invoked by QStash.

| Method   | Endpoint                                  | Access                   |
| -------- | ----------------------------------------- | ------------------------ |
| `GET`    | `/`                                       | Health check             |
| `POST`   | `/api/v1/auth/sign-up`                    | Public                   |
| `POST`   | `/api/v1/auth/sign-in`                    | Public                   |
| `POST`   | `/api/v1/auth/sign-out`                   | Authenticated            |
| `GET`    | `/api/v1/users`                           | Admin                    |
| `GET`    | `/api/v1/users/:id`                       | Owner or admin           |
| `GET`    | `/api/v1/subscriptions`                   | Admin                    |
| `GET`    | `/api/v1/subscriptions/upcoming-renewals` | Authenticated            |
| `POST`   | `/api/v1/subscriptions`                   | Authenticated            |
| `GET`    | `/api/v1/subscriptions/:id`               | Owner                    |
| `PUT`    | `/api/v1/subscriptions/:id`               | Owner                    |
| `DELETE` | `/api/v1/subscriptions/:id`               | Owner                    |
| `GET`    | `/api/v1/subscriptions/user/:id`          | Owner                    |
| `PUT`    | `/api/v1/subscriptions/:id/cancel`        | Owner                    |
| `POST`   | `/api/v1/workflows/subscription/reminder` | QStash workflow callback |

## Deployment

The API is deployed on Render: [https://subscription-tracker-api-wqml.onrender.com](https://subscription-tracker-api-wqml.onrender.com). Set `SERVER_URL` to the public service URL so QStash can reach the reminder workflow.

## Project Structure

```text
app.js                                  Express app and route mounting
bin/                                    Auxiliary server launcher
config/                                 Environment and service configuration
controllers/                            Request handlers
database/                               MongoDB connection
middlewares/                            Authentication, roles, Arcjet, and errors
models/                                 Mongoose models
routes/                                 API route definitions
utils/                                  Token and reminder-email helpers
subscription-tracker-api.postman_collection.json
                                         Postman requests for the API
```

## Author

**Majed Alhaddi**<br>
[GitHub Profile](https://github.com/Majed-Alhaddi) · [Project Repository](https://github.com/Majed-Alhaddi/subscription-tracker-api)
