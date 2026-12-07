-- PostgreSQL schema for the OTP login app
CREATE TABLE IF NOT EXISTS users (
    id          BIGSERIAL PRIMARY KEY,
    email       VARCHAR(255) NOT NULL UNIQUE,   -- stored lower-cased
    first_name  VARCHAR(100) NOT NULL,
    last_name   VARCHAR(100) NOT NULL,
    login_code  VARCHAR(6)   NOT NULL,          -- VARCHAR keeps leading zeros
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS checkout_orders (
    id                BIGSERIAL PRIMARY KEY,
    user_id           BIGINT REFERENCES users(id),  -- NULL for guest checkout
    email             VARCHAR(255) NOT NULL,
    phone             VARCHAR(20)  NOT NULL,
    shipping_address  VARCHAR(500) NOT NULL,
    created_at        TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_checkout_orders_email ON checkout_orders(email);
