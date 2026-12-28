CREATE TABLE users (
    id                SERIAL PRIMARY KEY,
    name              VARCHAR(100) NOT NULL,
    phone_number      VARCHAR(15) NOT NULL UNIQUE,
    email             VARCHAR(100) UNIQUE,
    password          VARCHAR(255),
    facebook_id       VARCHAR(100) UNIQUE,
    pan               VARCHAR(9) UNIQUE,
    address           VARCHAR(255),
    store_name        VARCHAR(100),
    picture_of_person TEXT,
    picture_of_pasal  TEXT,
    role              VARCHAR(20) NOT NULL
                        CHECK (role IN ('wholesaler', 'retailer', 'admin')),
    status            VARCHAR(20) NOT NULL DEFAULT 'pending'
                        CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at        TIMESTAMP DEFAULT NOW(),
    updated_at        TIMESTAMP DEFAULT NOW(),
    deleted_at        TIMESTAMP
);

CREATE TABLE products (
    id                 SERIAL PRIMARY KEY,
    wholesaler_id      INTEGER NOT NULL REFERENCES users(id),
    product_name       VARCHAR(100) NOT NULL,
    product_picture    TEXT,
    description        TEXT,
    where_it_is_from   VARCHAR(100),
    price              DECIMAL(10,2) NOT NULL,
    unit               VARCHAR(20) NOT NULL,
    offer              DECIMAL(5,2) DEFAULT 0,
    stock              DECIMAL(10,2) NOT NULL DEFAULT 0,
    min_order_quantity DECIMAL(10,2) DEFAULT 1,
    created_at         TIMESTAMP DEFAULT NOW(),
    updated_at         TIMESTAMP DEFAULT NOW(),
    deleted_at         TIMESTAMP
);

CREATE TABLE orders (
    id               SERIAL PRIMARY KEY,
    retailer_id      INTEGER NOT NULL REFERENCES users(id),
    wholesaler_id    INTEGER NOT NULL REFERENCES users(id),
    status           VARCHAR(20) NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending', 'accepted', 'rejected',
                                        'on_process', 'delivered', 'cancelled')),
    total_money      DECIMAL(10,2) NOT NULL DEFAULT 0,
    payment_method   VARCHAR(20) NOT NULL
                    CHECK (payment_method IN ('cash', 'esewa', 'khalti')),
    payment_status   VARCHAR(20) NOT NULL DEFAULT 'unpaid'
                    CHECK (payment_status IN ('unpaid', 'paid', 'failed', 'refunded')),
    delivery_address VARCHAR(255) NOT NULL,
    expected_delivery_time TIMESTAMP,
    created_at       TIMESTAMP DEFAULT NOW(),
    updated_at       TIMESTAMP DEFAULT NOW()
);

CREATE TABLE order_items (
    id         SERIAL PRIMARY KEY,
    order_id   INTEGER NOT NULL REFERENCES orders(id),
    product_id INTEGER NOT NULL REFERENCES products(id),
    quantity   DECIMAL(10,2) NOT NULL CHECK (quantity > 0),
    price      DECIMAL(10,2) NOT NULL
);

CREATE TABLE my_wholesalers (
    id            SERIAL PRIMARY KEY,
    retailer_id   INTEGER NOT NULL REFERENCES users(id),
    wholesaler_id INTEGER NOT NULL REFERENCES users(id),
    created_at    TIMESTAMP DEFAULT NOW(),
    UNIQUE (retailer_id, wholesaler_id)
);