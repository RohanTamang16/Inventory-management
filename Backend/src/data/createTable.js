const pool = require("../database/db");

const createTable = async () => {
	const queryText = `
    
    CREATE TABLE users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL,
        phone_number VARCHAR(150) NOT NULL,
        password_hash VARCHAR(255) NOT NULL,

        role VARCHAR(10) NOT NULL DEFAULT 'user'
            CHECK (role IN ('user', 'seller', 'admin')),

        created_at TIMESTAMP DEFAULT NOW(),
        
        UNIQUE(email, role)
    );

    CREATE TABLE categories (
        id SERIAL PRIMARY KEY,
        seller_id INTEGER NOT NULL
            REFERENCES users(id),
        name VARCHAR(100) NOT NULL
    );

    CREATE TABLE products (
    id SERIAL PRIMARY KEY,

    seller_id INTEGER NOT NULL
        REFERENCES users(id),

    name VARCHAR(150) NOT NULL,

    sku VARCHAR(50) UNIQUE NOT NULL,

    category_id INTEGER
        REFERENCES categories(id),

    price NUMERIC(10,2) NOT NULL,

    old_price NUMERIC(10,2),

    unit VARCHAR(50),

    rating NUMERIC(3,2),

    reviews NUMERIC(5,2) DEFAULT 0,

    discount NUMERIC(5,2) DEFAULT 0,

    image VARCHAR(255),

    quantity INTEGER NOT NULL DEFAULT 0,

    reorder_level INTEGER DEFAULT 10,

    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (
            status IN ('pending', 'approved', 'rejected')
        ),

    created_at TIMESTAMP DEFAULT NOW(),

    updated_at TIMESTAMP DEFAULT NOW()
);

    CREATE TABLE sales (
        id SERIAL PRIMARY KEY,

        product_id INTEGER NOT NULL
            REFERENCES products(id),

        quantity_sold INTEGER NOT NULL,

        unit_price NUMERIC(10,2) NOT NULL,

        revenue NUMERIC(10,2)
            GENERATED ALWAYS AS
            (quantity_sold * unit_price) STORED,

        sale_date DATE NOT NULL,

        created_at TIMESTAMP DEFAULT NOW()
    );

    CREATE TABLE inventory_logs (
        id SERIAL PRIMARY KEY,

        product_id INTEGER NOT NULL
            REFERENCES products(id),

        change_type VARCHAR(20) NOT NULL
            CHECK (
                change_type IN (
                    'restock',
                    'sale',
                    'adjustment',
                    'return'
                )
            ),

        quantity_change INTEGER NOT NULL,

        note TEXT,

        created_by INTEGER
            REFERENCES users(id),

        created_at TIMESTAMP DEFAULT NOW()
    );

    CREATE TABLE sales_forecasts (
        id SERIAL PRIMARY KEY,

        product_id INTEGER NOT NULL
            REFERENCES products(id),

        forecast_date DATE NOT NULL,

        predicted_quantity NUMERIC(10,2) NOT NULL,

        model_used VARCHAR(50),

        generated_at TIMESTAMP DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS cart_items (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE (user_id, product_id)
);
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    total_amount NUMERIC(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending','confirmed','shipped','delivered','cancelled')),
    payment_method VARCHAR(20) NOT NULL DEFAULT 'cod',
    shipping_name VARCHAR(100) NOT NULL,
    shipping_phone VARCHAR(20) NOT NULL,
    shipping_address TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
    seller_id INTEGER REFERENCES users(id),
    name VARCHAR(150) NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    image VARCHAR(255)
);

    `;

	try {
		await pool.query(queryText);
		console.log("✅ Tables created successfully");
	} catch (error) {
		console.log("Error creating tables:", error);
	}
};

module.exports = createTable;
