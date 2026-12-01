# SoleStyle – MERN Footwear Store

A starter MERN e-commerce project using React + Vite, Express, MongoDB, JWT authentication, and Cash on Delivery.

## Requirements
- Node.js LTS
- MongoDB Community Server running locally
- VS Code

## Setup

### 1. Backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and adjust values if needed.
```bash
npm run seed
npm run dev
```
Backend: http://localhost:5000

### 2. Frontend
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Frontend: http://localhost:5173

## Demo admin
After seeding:
- Email: admin@solestyle.local
- Password: Admin@12345

Change this password before using the project beyond local testing.

## Included
- Premium monochrome React storefront
- Product catalogue, search, category and sorting filters
- Product details and size selection
- Customer registration/login
- Separate admin login route
- Admin product creation/listing
- Cart and COD order creation
- Customer order history
- JWT-protected API routes

## Notes
- Product images use remote Unsplash URLs in the seed data. Replace them with your own product images if desired.
- This is an educational starter, not a production-ready commerce platform. Add stronger validation, rate limiting, secure cookie/session strategy, payment and shipping integrations, and thorough testing before public deployment.


## Admin login setup (updated)

1. Open a terminal in the `SoleStyle/server` folder.
2. Make sure `server/.env` exists and contains a working `MONGO_URI` (copy `.env.example` to `.env` and adjust it if needed).
3. Run `npm install` if dependencies are not installed.
4. Run `npm run create-admin` to create or reset the demo admin account.
5. Start the backend with `npm run dev`.

Demo admin credentials:
- Email: `admin@solestyle.local`
- Password: `Admin@12345`

The `create-admin` command updates an existing account with this email to the admin role and resets its demo password. Change these demo credentials before deploying the project publicly.


## Troubleshooting: product is not saving

- Make sure the backend is running in the `server` folder (`npm run dev`).
- Make sure the client is running in the `client` folder (`npm run dev`).
- Log in again with the admin account if you recently recreated it.
- The Add Shoe form now validates price, stock, and sizes before sending the request.
- If MongoDB rejects the product, the form displays the detailed validation message returned by the API. The backend terminal also logs the create-product error.
- The React Vite plugin is pinned to a Vite 6-compatible version (`^4.3.4`).

