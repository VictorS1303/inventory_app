
-- USERS --
CREATE TABLE IF NOT EXISTS USERS
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    admin_id UUID REFERENCES ADMINS(id),
    user_name VARCHAR(100) UNIQUE NOT NULL,
    phone_number VARCHAR(30),
    email VARCHAR(255) UNIQUE,
    is_admin BOOLEAN,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (phone_number IS NOT NULL OR email IS NOT NULL)
);

-- PRODUCT CATEGORIES --
CREATE TABLE IF NOT EXISTS PRODUCT_CATEGORIES
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_category_name VARCHAR(255) UNIQUE,
    product_category_image VARCHAR(255) UNIQUE
);

-- PRODUCTS --
CREATE TABLE IF NOT EXISTS PRODUCTS
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_category_id UUID REFERENCES PRODUCT_CATEGORIES(id),
    product_item_image VARCHAR(255) UNIQUE,
    product_item_name VARCHAR(255) UNIQUE
);

-- STOCK --
CREATE TABLE IF NOT EXISTS STOCK
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES PRODUCTS(id),
    opening_stock INTEGER NOT NULL CHECK (opening_stock >= 0),
    closing_stock INTEGER NOT NULL CHECK (
        closing_stock >= 0 AND
        closing_stock <= opening_stock
    )
);
