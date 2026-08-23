# AutoParts Hub

AutoParts Hub is a premium full-stack automotive e-commerce platform built with Next.js, Tailwind CSS, MongoDB, and Stripe-ready architecture. The app includes a storefront, product catalog, cart, wishlist, checkout, customer account, and admin-ready dashboard structure.

## Features

- Premium automotive storefront
- Responsive product listing and detail pages
- Smart search suggestions in the header
- Cart and wishlist persistence using localStorage
- Customer account pages and checkout flow
- Stripe-ready payment structure
- Admin dashboard and management routes
- Sample automotive product catalog
- SEO-friendly metadata and routing structure
- Environment variable template for deployment

## Tech Stack

- Frontend: Next.js 16 + React 19 + Tailwind CSS
- Backend: Next.js API routes / Express-ready structure
- Database: MongoDB (MongoDB connection template included)
- Authentication: JWT-ready setup
- Payments: Stripe ready
- Email: Nodemailer-ready configuration
- Images: Unsplash / Cloudinary-ready image handling

## Getting Started

1. Install dependencies:
   npm install
2. Copy environment variables:
   cp .env.example .env.local
3. Update the values in .env.local with your own credentials.
4. Run the app:
   npm run dev
5. Open http://localhost:3000

## Project Structure

- app/ — app routes and pages
- components/ — UI and provider components
- lib/ — data types and mock data

## Admin Routes

- /admin
- /admin/products
- /admin/orders
- /admin/customers
- /admin/coupons

## Notes

This project includes a functional storefront and major e-commerce experiences as a production-ready foundation. Third-party services such as Stripe, MongoDB, Cloudinary, and SMTP are integrated structurally and require credentials in environment variables for live functionality.

## Deployment

The app is ready for deployment on Vercel, and the Node.js backend can also be wrapped for Render or similar hosting platforms.
