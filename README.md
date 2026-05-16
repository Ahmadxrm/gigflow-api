# GigFlow Pro Onboarding API

Simple RESTful API to manage service providers / freelancers.

Tech stack: Node.js, Express, MongoDB, Mongoose, dotenv

Project structure (root):

```
gigflow-api/
│
├── config/
│   └── db.js
├── controllers/
│   └── providerController.js
├── models/
│   └── Provider.js
├── routes/
│   └── providerRoutes.js
├── middleware/
│   └── errorMiddleware.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

Getting started
---------------

1. Install dependencies

```bash
npm install
```

2. Create `.env` (or copy from `.env.example`) and set:

- `PORT` (default 5000)
- `MONGODB_URI` (e.g. `mongodb://localhost:27017/gigflow`)

3. Start server (development)

```bash
npm run dev
```

API Endpoints
-------------

Base path: `/providers`

- `POST /providers` — Create a provider
- `GET /providers` — Get all providers (optional filter: `?skill=Plumbing`)
- `GET /providers/:id` — Get provider by ID
- `PATCH /providers/:id` — Update provider
- `PATCH /providers/:id/verify` — Mark provider as verified (sets `isVerified = true`)
- `DELETE /providers/:id` — Delete provider

Examples
--------

Create provider (POST /providers)

Request body (JSON):

```
{
  "fullName": "Jane Doe",
  "email": "jane@example.com",
  "phoneNumber": "+1234567890",
  "skillCategory": "Web Dev",
  "gender": "Female",
  "address": "123 Main St"
}
```

Successful response (201):

```
{
  "_id": "...",
  "fullName": "Jane Doe",
  "email": "jane@example.com",
  "phoneNumber": "+1234567890",
  "skillCategory": "Web Dev",
  "gender": "Female",
  "address": "123 Main St",
  "isVerified": false,
  "createdAt": "...",
  "updatedAt": "...",
  "__v": 0
}
```

Duplicate email behaviour
------------------------
If the `email` already exists, the server returns `409` and body:

```
{
  "message": "Profile already exists with this email."
}
```

Filter by skill
---------------
Get only providers with `skillCategory` matching value:

`GET /providers?skill=Plumbing`

Custom verify route
-------------------
`PATCH /providers/:id/verify` — sets `isVerified` to `true` and returns updated provider.

Error handling
--------------
- 404 handler for unknown routes
- Global error handler returns `{ message, stack }` (stack hidden in production)

Postman examples
----------------
Create a POST request to `http://localhost:5000/providers` with JSON body (see above).

Verify provider:

`PATCH http://localhost:5000/providers/<id>/verify`

Sample verified provider JSON
-----------------------------
See `sample_verified_provider.json` in repo for an example object.

Repository / Contributions
-------------------------
This is a starter API ready to be extended with authentication, pagination, validation middlewares, and tests.
