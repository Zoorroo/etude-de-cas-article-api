# Articles API (case study)

Express API from a school case study: users, articles, JWT authentication, and Jest tests.

*FR : API Express/MongoDB (utilisateurs, articles, JWT, tests Jest) — étude de cas.*

## Stack

- **Node.js** + **Express**
- **MongoDB** + **Mongoose**
- **JWT** (`jsonwebtoken`) + **bcrypt** + **validator**
- **Socket.io** (connection hook on the HTTP server)
- **Jest**, **Supertest**, **mockingoose**
- **PM2** ecosystem file (cluster mode)

## Features (implemented in this repo)

- Login: `POST /login`
- Users (JWT required on the router): `GET /api/users`, `GET /api/users/:id`, `GET /api/users/:userId/articles`, `POST /api/users`, `PUT /api/users/:id`, `DELETE /api/users/:id`
- Articles (JWT required for writes): `POST /api/articles`, `PUT /api/articles/:articleId`, `DELETE /api/articles/:articleId`
- Auth middleware, custom `NotFound` / `Unauthorized` errors, CORS, static `public/` page
- Tests in `tests/users.spec.js` and `tests/articles.spec.js`

There is no GET endpoint to list or fetch a single article in `articles.router.js`. Socket.io is attached and stored on `req.io`, but no domain events are emitted beyond a connection log.

## Screenshots

<!-- Optional: screenshot of the static public page or a REST client collection. -->

## Run locally

Prerequisites: Node.js and a local MongoDB instance.

```bash
git clone https://github.com/Zoorroo/etude-de-cas-article-api.git
cd etude-de-cas-article-api
npm install
# config/index.js currently uses a local Mongo URI and a dev JWT secret
npm run serve
```

```bash
npm test
```

## What I learned

- Layering an Express API (router → controller → service → Mongoose model)
- Protecting routes with JWT middleware and hashing passwords
- Writing API tests with Jest and Supertest
