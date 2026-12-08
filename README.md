<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

## E-Commerce Application

A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.

## Description

This is an e-commerce application built with NestJS featuring:

- **Authentication & Authorization**: User authentication with JWT tokens, email verification
- **Product Management**: Category and product management with image uploads via Cloudinary
- **Shopping Cart**: Persistent shopping cart functionality
- **Order Processing**: Complete order management with stock checks
- **Payment Integration**: Stripe payment processing with discounts and payment intents
- **Admin Dashboard**: Seller and admin interfaces for managing products and orders

## Architecture

![System architecture](./docs/architecture/image-1.png)

The system follows a layered, module-oriented architecture with five logical domains:

| Color | Domain | Role |
|-------|--------|------|
| 🟦 Blue | Application & access | API client, access controls, Nest entry point |
| 🟩 Green | Catalog management | Categories & products (browse, admin, seller) |
| 🟥 Red/Pink | Shopping & orders | Orders, carts, stock checks |
| 🟧 Orange | Identity & accounts | Authentication, users, email delivery |
| ⬜ Bottom | Persistence & integrations | MongoDB document stores, Cloudinary media, Stripe payments |

**Key Components:**

- **Auth Module** (`src/Auth/`): Authentication controller, service, DTOs, and schemas
- **User Module** (`src/User/`): Order management, user profile
- **Dashboard Module** (`src/Dashboard/`): Cart functionality, admin interfaces
- **Seller Module** (`src/Seller/`): Product management for sellers
- **Common Services** (`src/common/`): Stripe payments, Cloudinary uploads, security guards, utilities

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Environment Variables

Create a `.env` file at the project root with the following variables:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/ecommerce

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email
EMAIL_USER=your_email@example.com
EMAIL_PASSWORD=your_email_password

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

### Docker Deployment

```bash
# Build and run with Docker
$ docker-compose up -d
```

## API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/forgot-password` - Password reset request

### Products
- `GET /products` - Browse all products
- `GET /products/:id` - Get product by ID
- `POST /products` - Create product (Seller)
- `PUT /products/:id` - Update product (Seller)
- `DELETE /products/:id` - Delete product (Seller)

### Cart
- `GET /cart` - Get current cart
- `POST /cart/items` - Add item to cart
- `DELETE /cart/items/:id` - Remove item from cart
- `PUT /cart/items/:id` - Update cart item quantity

### Orders
- `GET /orders` - Get user orders
- `POST /orders` - Create new order
- `GET /orders/:id` - Get order details

### Payments
- `POST /payments/create-intent` - Create Stripe payment intent
- `POST /payments/webhook` - Stripe webhook handler

## Resources

### Documentation
- [NestJS Documentation](https://docs.nestjs.com)
- [Stripe Integration](./docs/stripe-integration.md)
- [Architecture Overview](./docs/architecture/ARCHITECTURE_READ.md)
- [Postman Documentation](https://documenter.getpostman.com/view/29989813/2sBYPxzqW8#intro) - API documentation on Postman
- [Fern Documentation](https://abdelrahman-team.docs.buildwithfern.com/) - API documentation with Fern

### Tools
- [NestJS Devtools](https://devtools.nestjs.com) - Visualize application graph
- [Postman Collection](./docs/postman-collection.json)

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [NestJS Team](https://github.com/nestjs)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).