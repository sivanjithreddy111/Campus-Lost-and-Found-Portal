# Campus Lost and Found Portal

Individual Web Technology and Internet Programming project for Sai University.

## Features
- Registration/login with JWT authentication
- Lost and found listings (create, read, update, delete)
- Search and filters (keyword, type, category, location)
- Claim submission and claim review
- User dashboard
- Admin statistics and admin claim overview
- Responsive UI
- 10 sample items

## Stack
HTML, CSS, JavaScript, Node.js, Express, MongoDB/Mongoose, JWT, Postman.

## Run locally
1. Install Node.js (LTS) and MongoDB, or create a MongoDB Atlas database.
2. Download/extract this project.
3. In this folder, run:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env` and set your MongoDB URI and a secure JWT secret.
5. Start MongoDB locally if using the local database.
6. Seed demo records:
   ```bash
   npm run seed
   ```
7. Run:
   ```bash
   npm start
   ```
8. Open http://localhost:3000

## Demo accounts (seed script)
- Admin: `admin@campus.edu` / `Admin123!`
- Student: `demo.student@campus.edu` / `Student123!`

Change these credentials and JWT secret before deploying. Do not use the demo credentials for a public deployment.

## API endpoints
### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (Bearer token)

### Items
- `GET /api/items?search=&type=&category=&location=&status=`
- `GET /api/items/:id`
- `POST /api/items` (Bearer token)
- `PUT /api/items/:id` (owner/admin)
- `DELETE /api/items/:id` (owner/admin)
- `GET /api/items/user/mine` (Bearer token)

### Claims
- `POST /api/claims` (Bearer token)
- `GET /api/claims/mine` (Bearer token)
- `GET /api/claims/for-my-items` (Bearer token)
- `PATCH /api/claims/:id` (owner/admin; approve/reject)

### Admin
- `GET /api/admin/stats` (admin)
- `GET /api/admin/items` (admin)
- `GET /api/admin/claims` (admin)

## Postman
Import `postman/CampusFind.postman_collection.json`. Set `baseUrl` to `http://localhost:3000`.
The collection has requests and automatically stores the token after login/register. For protected routes, select Bearer token or use the `token` collection variable.

## Deployment
Deploy the Node service to a host such as Render. Set environment variables:
- `MONGODB_URI` (MongoDB Atlas connection string)
- `JWT_SECRET` (strong random secret)
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `NODE_ENV=production`
- `PORT` is usually supplied by the host

The Express server serves the frontend and API from the same deployment. Use the deployed base URL as your app link.

## Additional feature
Implemented keyword search across title, description, category, and location plus location filtering. Date sorting is also implemented (newest first).

## Important project/viva notes
- Explain the user schema, item schema, claim schema, REST API routes, JWT middleware, and authorization checks.
- For the demo, register a new user, report an item, search it, submit a claim from a second account, and approve/reject the claim as the item owner.
- Disclose AI assistance according to your instructor's rules and make sure you understand and customize the code.
