# DEVELOPER GUIDE

### CONTENTS

- [Installation](#installation)
  - [Prerequisites](#prerequisites)
  - [Frontend](#frontend)
  - [Backend](#backend)
  - [Environment variables](#environment-variables)
- [Architecture](#architecture)
  - [Overview](#overview)
  - [Technology choices](#technology-choices)
- [Conventions and structure](#conventions-and-structure)
  - [Naming conventions](#naming-conventions)
  - [Folder structure](#folder-structure)
- [Endpoints](#endpoints)
- [Users and roles](#users-and-roles)
- [Other documentation](#other-documentation)

---

## INSTALLATION

### PREREQUISITES

- Node.js: **v24.15.0**
- Package manager: **npm**
- Database: **Postgres** (a local instance, or any hosted Postgres such as Neon). The connection string goes in `.env` (see [Environment variables](#environment-variables)).

### FRONTEND

```bash
git clone https://github.com/VictorS1303/inventory_app.git
cd inventory_app
npm install
npm run dev
```

The app runs on `http://localhost:4321`.

### BACKEND

The backend is part of the same project. It uses Astro SSR with Astro's native API routes, so no separate install is needed. The steps in [Frontend](#frontend) start both.

**Database setup**

1. Create an empty Postgres database (local, or on Neon).
2. Add its connection string to `.env` as `DATABASE_URL`.
3. From the project root, run the schema file, with the connection string in place of `<DATABASE_URL>`:

`psql "<DATABASE_URL>" -f database.sql`

Alternatively, paste the contents of `database.sql` into the SQL editor of your database host (e.g. Neon).

`database.sql` creates the tables `users`, `user_sessions`, `product_categories`, `products` and `stock`. It does not insert any data. After running it, register the test users listed in the [User Guide](USER_GUIDE.md#try-the-app) through the app's create account page.

### ENVIRONMENT VARIABLES

Create a `.env` file in the project root:

| Variable | Description | Example |
|---|---|---|
| `DATABASE_URL` | Database connection string | `postgresql://postgres:YOUR_PASSWORD@localhost:5432/inventory_app` |

<sub><i>Never commit `.env`. Provide a `.env.example` with empty values instead.</i></sub>

[Back to top](#top)

---

## ARCHITECTURE

### OVERVIEW

**GENERAL**

The application is a server-rendered Astro project.

The browser requests a page, and Astro renders it server-side, fetching data from Postgres where needed. Changes such as updating a product go through their respective APIs (such as `/apis/products/api-update-product`).

**Authentication**

Passwords are stored as hashes in the `users` table. On login, the server compares the password to the stored hash, and, if matching, creates a session in the `user_sessions` table.

A random token is sent to the browser as a cookie, and only a hash of the token is stored in the database, together with an expiry time. On each request to a protected page or route, the server hashes the cookie's token, looks it up in `user_sessions`, and checks that it hasn't expired. If there is no valid session, the user is redirected to the login page.

**Deployment**

The application is deployed to Netlify, while the PostgreSQL database is hosted on Neon. Netlify handles application hosting and deployment, while Neon provides the hosted database.

The application connects to the database through the `DATABASE_URL` environment variable, which is configured in Netlify's environment settings.

### TECHNOLOGY CHOICES

| Technology | Used for | Why |
|---|---|---|
| Astro (SSR) | Server-side rendering of pages and API routes | Pages and backend routes live in one project, so no separate server is needed |
| TypeScript | Typing of the whole codebase | Catches errors early and makes the code easier to maintain |
| Node.js | Runtime for the Astro server | Required by Astro, and the same language is used on the frontend and backend |
| PostgreSQL | Relational database (users, sessions, products, stock) | Stock, products and categories have clear relations that fit SQL |
| Tailwind CSS | Styling | Fast, consistent styling without writing separate CSS files |
| `pg` | Database connection | Provides a connection pool for communicating with PostgreSQL |
| `bcrypt` | Password hashing | Securely hashes passwords before storing them in the database |
| Netlify | Hosting of the app | Free tier, and simple deployment from GitHub |
| Neon | Hosted Postgres | Free tier for hosted Postgres |

---

## CONVENTIONS AND STRUCTURE

### NAMING CONVENTIONS

| Item | Convention | Example |
|---|---|---|
| Files | kebab-case | `api-create-product.ts` |
| Components | PascalCase | `ProductCard.astro` |
| Functions | camelCase | `calculateEarnings()` |
| Variables | camelCase | `currentStock` |
| Database tables | snake_case, plural | `product_categories` |
| Database columns | snake_case | `current_stock` |
| CSS classes | Tailwind utility classes | `flex items-center gap-4` |
| API routes | kebab-case | `/apis/products/api-create-product` |

### FOLDER STRUCTURE

```text
inventory_app/
├── src/
│   ├── pages/
│   │   ├── apis/
│   │   │   ├── products/
│   │   │   └── users/
│   │   ├── products/
│   │   └── users/
│   ├── components/
│   ├── layouts/
│   ├── lib/
│   ├── types/
│   └── docs_images/
├── docs/
│   ├── USER_GUIDE.md
│   └── DEVELOPER.md
├── database.sql
├── astro.config.ts
├── package.json
└── README.md
```

- `src/pages/`: Contains the application's pages and API endpoints. The folder structure determines the URL routes.
- `src/pages/apis/`: Contains the backend API endpoints, organized by resource.
- `src/components/`: Contains reusable UI components used throughout the application.
- `src/layouts/`: Contains shared layouts that define the structure of the pages.
- `src/lib/`: Contains shared services, database functionality, business logic and utility functions.
- `src/types/`: Contains TypeScript types and interfaces used throughout the application.
- `src/docs_images/`: Contains screenshots used in the documentation.
- `docs/`: Contains the user guide and developer documentation.

[Back to top](#top)

---

## ENDPOINTS

### PRODUCTS

| Method | Route | Login required | Description |
|---|---|---|---|
| GET | `/apis/products/api-read-products` | Yes | Retrieve all products |
| POST | `/apis/products/api-create-product` | Yes | Create a product and its initial stock |
| DELETE | `/apis/products/api-delete-product` | Yes | Delete a product |
| POST | `/apis/products/api-register-product-sale` | Yes | Register a product sale |
| PATCH | `/apis/products/api-update-product` | Yes | Update product information and stock |

### USERS

| Method | Route | Login required | Description |
|---|---|---|---|
| POST | `/apis/users/api-create-user` | No | Create an account |
| POST | `/apis/users/api-login-user` | No | Log in |
| POST | `/apis/users/api-logout-user` | Yes | Log out |
| POST | `/apis/users/api-reset-user-password` | No | Reset password |
| POST | `/apis/users/api-update-user-email` | Yes | Update own email address |
| PATCH | `/apis/users/api-update-username` | Yes | Update own username |
| DELETE | `/apis/users/api-delete-user` | Yes (own only) | Delete own account |

[Back to top](#top)

---

## USERS AND ROLES

| Role | Permissions |
|---|---|
| User | View products, create products, update products and stock, register product sales, delete products, view user information, update own account and delete own account |

This is a beta version, so there is no admin role yet.

Test accounts are listed in the [User Guide](USER_GUIDE.md#try-the-app).

[Back to top](#top)

---

## OTHER DOCUMENTATION

- Deployment: Netlify application hosting, Neon PostgreSQL database and environment variable configuration.
- Known issues / future work:
  - Admin roles and permissions.
  - Additional user-management functionality.

[Back to top](#top)