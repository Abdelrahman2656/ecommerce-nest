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

The system follows a layered, module-oriented architecture with five logical domains:

| Domain | Color | Role |
|--------|-------|------|
| Application & Access | 🟦 Blue | API client, access controls, Nest entry point |
| Catalog Management | 🟩 Green | Categories & products (browse, admin, seller) |
| Shopping & Orders | 🟥 Red/Pink | Orders, carts, stock checks |
| Identity & Accounts | 🟧 Orange | Authentication, users, email delivery |
| Persistence & Integrations | ⬜ Bottom | MongoDB stores, Cloudinary media, Stripe payments |

### System Architecture Diagram

```mermaid
flowchart TD
    %% Top layer - Application and Access
    subgraph LAYER1 ["Application & Access"]
        APIClient[("API Client")]
        AccessControls["Access Controls"]
        AppModule["Nest Application\napp.module.ts"]
        APIClient -->|requests| AppModule
        AccessControls -->|guards| AppModule
    end

    %% Layer 2 - Catalog Management
    subgraph LAYER2 ["Catalog Management"]
        CatBrowseRoutes["Category Browse Routes"]
        CatAdminRoutes["Admin Category Routes"]
        SellerProductRoutes["Seller Product Routes"]
        CatBrowseService["Category Browse Service"]
        CatAdminService["Category Admin Service"]
        ProductService["Product Service"]
    end

    %% Layer 3 - Shopping & Orders
    subgraph LAYER3 ["Shopping & Orders"]
        OrderRoutes["Order Routes"]
        CartRoutes["Cart Routes\ncart.controller.ts"]
        OrderService["Order Service"]
        CartService["Cart Service"]
    end

    %% Layer 4 - Identity & Accounts
    subgraph LAYER4 ["Identity & Accounts"]
        AuthRoutes["Authentication Routes\nauth.controller.ts"]
        UserService["User Service\nuser.service.ts"]
        UserRoutes["User Routes\nuser.controller.ts"]
        AuthService["Authentication Service\nauth.service.ts"]
    end

    %% Bottom layer - Persistence & Integrations
    subgraph LAYER5 ["Persistence & Integrations"]
        CatDocs[("Category Documents\ncategory.schema.ts")]
        OrderDocs[("Order Documents\norder.schema.ts")]
        ProdDocs[("Product Documents\nproduct.schema.ts")]
        CartDocs[("Cart Documents\ncart.schema.ts")]
        UserDocs[("User Documents\nuser_schema.ts")]
        Cloudinary["Cloud Media Service\ncloud.service.ts"]
        Stripe["Stripe Payments\nstripe.service.ts"]
        Redis["Redis Cache\nCacheModule"]
        Email["Email Delivery\nsend-email.utils.ts"]
    end

    %% Connections
    AppModule -->|requests| CatBrowseRoutes
    AppModule -->|requests| SellerProductRoutes
    AppModule -->|requests| OrderRoutes
    AppModule -->|requests| CartRoutes
    AppModule -->|requests| AuthRoutes
    AppModule -->|requests| UserRoutes

    CatBrowseRoutes -->|calls| CatBrowseService
    CatAdminRoutes -->|checks category| CatAdminService
    SellerProductRoutes -->|calls| ProductService

    OrderRoutes -->|calls| OrderService
    CartRoutes -->|calls| CartService

    AuthRoutes -->|calls| AuthService

    CatBrowseService -->|documents| CatDocs
    ProductService -->|creates product| ProdDocs
    OrderService -->|checks stock| OrderDocs
    CartService -->|finds or saves cart| CartDocs
    AuthService -->|looks up and creates user| UserDocs

    ProductService -->|uploads images| Cloudinary
    OrderService -->|payment| Stripe
    AuthService -->|sends confirmation| Email

    %% Styling
    classDef blue fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef green fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    classDef red fill:#fce4ec,stroke:#880e4f,stroke-width:2px
    classDef orange fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef gray fill:#f5f5f5,stroke:#424242,stroke-width:2px

    class APIClient,AccessControls,AppModule blue
    class CatBrowseRoutes,CatAdminRoutes,SellerProductRoutes,CatBrowseService,CatAdminService,ProductService green
    class OrderRoutes,CartRoutes,OrderService,CartService red
    class AuthRoutes,UserService,UserRoutes,AuthService orange
    class CatDocs,OrderDocs,ProdDocs,CartDocs,UserDocs,Cloudinary,Stripe,Redis,Email gray
```

### Detailed Layer Breakdown

#### 1. Application & Access (Top)
The external entry point of the system. Requests flow from the **API Client** through access controls before reaching the Nest application.

- **API Client** — external web/mobile frontend that sends requests.
- **Access Controls** — authentication/authorization layer using `APP_GUARD` with `ThrottlerGuard` (rate limiting: 10 req/min), `AuthenticationGuard`, and `AuthorizationGuard` in `src/common/Guards`.
- **Nest Application (`app.module.ts`)** — root module wiring Config, Mongoose (MongoDB), Throttler, Cache (Redis), and all feature modules.

**Code correspondence:** `src/app.module.ts`, `src/common/Guards/`, `src/common/Interceptor/cloud.interceptor.ts`.

#### 2. Catalog Management (Green)
Three sub-services with clear separation of concerns:

- **Category browse routes** → **Category browse service** → Category documents → Cloud media service
- **Admin category routes** → **Category admin service** → checks category
- **Seller product routes** → **Product service** → creates product → Product documents

**Code correspondence:**
- `src/User/Category/` (category controller/service/DTO)
- `src/Seller/Product/` (product controller/service/DTO)
- `src/common/Service/cloud.service.ts`, `src/common/Utils/multer.ts` (uploads images / Cloudinary)

#### 3. Shopping & Orders (Red/Pink)
Handles order processing, cart management, and payment integration:

- **Order routes** → **Order service** → checks stock → Order documents
- **Cart routes** → **Cart service** → finds or saves cart → Cart repository → Cart documents
- **Stripe payments** → Product documents

**Code correspondence:**
- `src/User/Order/` (order controller/service/DTO)
- `src/Dashboard/cart/` (cart controller/service/DTO)
- `src/common/Payment/Stripe/stripe.service.ts` (+ Paymod variant)

#### 4. Identity & Accounts (Orange)
Handles authentication, user management, and email delivery:

- **Authentication routes** → **Authentication service** → looks up and creates user → User repository → User documents
- **User service** → User routes
- Sends confirmation → **Email delivery**

**Code correspondence:**
- `src/Auth/` (auth controller/service/DTO/Schemas)
- `src/User/user/` (user module)
- `src/common/Service/token.service.ts`, `src/common/Utils/send-email.utils.ts`

#### 5. Persistence & Integrations (Bottom)
Data stores and external integrations:

- **MongoDB document stores**: Category, Order, Product, Cart, User (each with its own `.schema.ts`)
- **Cloudinary** (`cloud.service.ts`) — image uploads
- **Stripe** — payment processing
- **Redis** — caching (CacheModule, Keyv)
- **Email delivery** — confirmation emails

**Code correspondence:** `src/DB/` (schemas), `src/common/Service/`, `src/common/Utils/send-email.utils.ts`.

### Request Flow

1. API client sends requests to domain routes (category, product, order, cart, auth, user).
2. Routes register with their controllers/services.
3. Services call down to repositories → MongoDB collections.
4. Side effects branch out:
   - Product uploads → Cloudinary (images)
   - Cart/order actions → Stripe (payments)
   - Auth events → email delivery (confirmations)
5. Throttler + access controls wrap every request at the edge.

### Code Organization

```
src/
├── Auth/                    # Authentication module
├── User/                    # User & Order modules
│   ├── user/
│   ├── Order/
│   └── Category/
├── Dashboard/               # Cart module
├── Seller/                  # Product module
│   └── Product/
├── DB/                      # MongoDB schemas
└── common/                  # Shared infrastructure
    ├── Guards/
    ├── Payment/Stripe/
    ├── Service/
    ├── Utils/
    └── Interceptor/
```

### Observations & Recommendations

1. **Module boundary drift:** Order/Cart services appear under "Shopping and orders" in the diagram, but the code splits them between `src/User/Order` and `src/Dashboard/cart`. If dashboard cart is admin-facing, that's fine; otherwise consider consolidating cart logic under a single domain.

2. **Missing in the diagram:** Redis cache layer and Throttler rate-limit guard are present in `app.module.ts` but not drawn. Worth adding as cross-cutting concerns.

3. **Duplicate diagrams:** The architecture folder previously contained `image-1.png` and `image-2.png` which were byte-for-byte identical copies of the same diagram. Keep one canonical copy only.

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