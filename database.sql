
-- USERS --
CREATE TABLE IF NOT EXISTS USERS
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_name VARCHAR(100) UNIQUE NOT NULL,
    phone_number VARCHAR(30),
    profile_image VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (phone_number IS NOT NULL OR email IS NOT NULL)
);

-- USER SESSIONS --
CREATE TABLE IF NOT EXISTS USER_SESSIONS
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES USERS(id) ON DELETE CASCADE,
    session_token_hash VARCHAR(64) UNIQUE NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL
);

-- PRODUCT CATEGORIES --
CREATE TABLE IF NOT EXISTS PRODUCT_CATEGORIES
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_category_name VARCHAR(255) UNIQUE NOT NULL,
    product_category_image VARCHAR(255) UNIQUE
);

-- PRODUCTS --
CREATE TABLE IF NOT EXISTS PRODUCTS
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_category_id UUID REFERENCES PRODUCT_CATEGORIES(id),
    product_item_image VARCHAR(255),
    product_item_name VARCHAR(255) NOT NULL UNIQUE
);

-- STOCK --
CREATE TABLE IF NOT EXISTS STOCK
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    product_id UUID NOT NULL UNIQUE REFERENCES PRODUCTS(id),

    opening_stock INTEGER NOT NULL DEFAULT 0 CHECK (opening_stock >= 0),
    current_stock INTEGER NOT NULL DEFAULT 0 CHECK (current_stock >= 0),

    minimum_stock INTEGER NOT NULL DEFAULT 0 CHECK (minimum_stock >= 0),

    product_purchase_price NUMERIC(10, 2) NOT NULL DEFAULT 0
        CHECK (product_purchase_price >= 0),

    product_sales_price NUMERIC(10, 2) NOT NULL DEFAULT 0
        CHECK (product_sales_price >= 0),

    amount_sold INTEGER NOT NULL DEFAULT 0 CHECK (amount_sold >= 0),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);