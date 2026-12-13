-- Source comment. Editing it updates the explanation only.
-- Install JasTipGo tables and seed categories. Editing a CREATE TABLE statement changes fresh installs, while existing databases need a migration.

-- Source comment. Editing it updates the explanation only.
-- Import into the existing student database. All money values use whole rupiah.
-- Sets encoding for the SQL session. Changing it can corrupt non-ASCII seed values or text passed to this connection.
SET NAMES utf8mb4;
-- SQL defines the schema for users. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS users (
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 -- Defines name as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 name VARCHAR(100) NOT NULL,
 -- Defines email as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 email VARCHAR(190) NOT NULL UNIQUE,
 -- Defines password_hash as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 password_hash VARCHAR(255) NOT NULL,
 -- Defines balance as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 balance BIGINT NOT NULL DEFAULT 0,
 -- Defines created_at as DATETIME. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 -- Rejects rows that fail this database constraint. Relaxing it allows values the app or ledger may currently assume cannot occur.
 CHECK (balance >= 0)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for sessions. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS sessions (
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 token_hash CHAR(64) PRIMARY KEY,
 -- Defines user_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 user_id BIGINT UNSIGNED NOT NULL,
 -- Defines expires_at as DATETIME. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 expires_at DATETIME NOT NULL,
 -- Deletes dependent rows when their parent is deleted. Removing it may make parent deletion fail until dependents are removed.
 FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for categories. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS categories (
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 -- Defines name as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 name VARCHAR(80) NOT NULL UNIQUE
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL adds rows to categories. Changing columns, conditions or parameters changes which records the operation reads or writes.
INSERT IGNORE INTO categories (id,name) VALUES
 -- Provides the category IDs and display names inserted by this seed statement. Changing IDs can affect filters or foreign-key references.
 (1,'Kuliner'),(2,'Oleh-oleh'),(3,'Fashion'),(4,'Kecantikan'),(5,'Elektronik'),(6,'Hobi');
-- SQL defines the schema for trips. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS trips (
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 -- Defines owner_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 owner_id BIGINT UNSIGNED NOT NULL,
 -- Defines name as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 name VARCHAR(150) NOT NULL,
 -- Defines destination as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 destination VARCHAR(150) NOT NULL,
 -- Defines departure as DATE. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 departure DATE NOT NULL,
 -- Defines return_date as DATE. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 return_date DATE NOT NULL,
 -- Defines status as ENUM. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 status ENUM('open','live','finished') NOT NULL DEFAULT 'open',
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (owner_id) REFERENCES users(id),
 -- Rejects rows that fail this database constraint. Relaxing it allows values the app or ledger may currently assume cannot occur.
 CHECK (return_date >= departure)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for requests. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS requests (
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 -- Defines trip_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 trip_id BIGINT UNSIGNED NOT NULL,
 -- Defines buyer_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 buyer_id BIGINT UNSIGNED NOT NULL,
 -- Defines name as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 name VARCHAR(150) NOT NULL,
 -- Defines description as TEXT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 description TEXT NOT NULL,
 -- Defines status as ENUM. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 status ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (trip_id) REFERENCES trips(id),
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (buyer_id) REFERENCES users(id)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for products. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS products (
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 -- Defines trip_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 trip_id BIGINT UNSIGNED NOT NULL,
 -- Defines source_request_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 source_request_id BIGINT UNSIGNED NULL UNIQUE,
 -- Defines name as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 name VARCHAR(150) NOT NULL,
 -- Defines description as TEXT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 description TEXT NOT NULL,
 -- Defines price as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 price BIGINT NOT NULL,
 -- Defines stock as INT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 stock INT NOT NULL,
 -- Defines photo as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 photo VARCHAR(255) NOT NULL DEFAULT '',
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (trip_id) REFERENCES trips(id),
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (source_request_id) REFERENCES requests(id),
 -- Rejects rows that fail this database constraint. Relaxing it allows values the app or ledger may currently assume cannot occur.
 CHECK (price > 0), CHECK (stock >= 0)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for product_categories. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS product_categories (
 -- Defines product_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 product_id BIGINT UNSIGNED NOT NULL,
 -- Defines category_id as INT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 category_id INT UNSIGNED NOT NULL,
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 PRIMARY KEY(product_id,category_id),
 -- Deletes dependent rows when their parent is deleted. Removing it may make parent deletion fail until dependents are removed.
 FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (category_id) REFERENCES categories(id)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for cart. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS cart (
 -- Defines user_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 user_id BIGINT UNSIGNED NOT NULL,
 -- Defines product_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 product_id BIGINT UNSIGNED NOT NULL,
 -- Defines quantity as INT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 quantity INT NOT NULL,
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 PRIMARY KEY(user_id,product_id),
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (user_id) REFERENCES users(id),
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (product_id) REFERENCES products(id),
 -- Rejects rows that fail this database constraint. Relaxing it allows values the app or ledger may currently assume cannot occur.
 CHECK (quantity > 0)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for checkouts. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS checkouts (
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 -- Defines buyer_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 buyer_id BIGINT UNSIGNED NOT NULL,
 -- Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
 operation_key VARCHAR(80) NOT NULL,
 -- Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
 UNIQUE(buyer_id,operation_key),
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (buyer_id) REFERENCES users(id)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for orders. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS orders (
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 -- Defines checkout_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 checkout_id BIGINT UNSIGNED NOT NULL,
 -- Defines buyer_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 buyer_id BIGINT UNSIGNED NOT NULL,
 -- Defines trip_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 trip_id BIGINT UNSIGNED NOT NULL,
 -- Defines total as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 total BIGINT NOT NULL,
 -- Defines status as ENUM. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 status ENUM('paid','purchased','delivered','completed') NOT NULL DEFAULT 'paid',
 -- Defines created_at as DATETIME. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (checkout_id) REFERENCES checkouts(id),
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (buyer_id) REFERENCES users(id),
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (trip_id) REFERENCES trips(id)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for order_items. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS order_items (
 -- Defines order_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 order_id BIGINT UNSIGNED NOT NULL,
 -- Defines product_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 product_id BIGINT UNSIGNED NOT NULL,
 -- Defines name as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 name VARCHAR(150) NOT NULL,
 -- Defines price as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 price BIGINT NOT NULL,
 -- Defines quantity as INT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 quantity INT NOT NULL,
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 PRIMARY KEY(order_id,product_id),
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (order_id) REFERENCES orders(id),
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (product_id) REFERENCES products(id)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for ledger. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS ledger (
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 -- Defines user_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 user_id BIGINT UNSIGNED NOT NULL,
 -- Defines amount as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 amount BIGINT NOT NULL,
 -- Defines description as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 description VARCHAR(200) NOT NULL,
 -- Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
 operation_key VARCHAR(100) NOT NULL,
 -- Defines created_at as DATETIME. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 -- Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
 UNIQUE(user_id,operation_key),
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (user_id) REFERENCES users(id)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for checkins. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS checkins (
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 -- Defines trip_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 trip_id BIGINT UNSIGNED NOT NULL,
 -- Defines latitude as DECIMAL. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 latitude DECIMAL(10,7) NOT NULL,
 -- Defines longitude as DECIMAL. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 longitude DECIMAL(10,7) NOT NULL,
 -- Defines accuracy as DOUBLE. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 accuracy DOUBLE NOT NULL,
 -- Defines note as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 note VARCHAR(200) NOT NULL,
 -- Defines photo as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 photo VARCHAR(255) NOT NULL,
 -- Defines created_at as DATETIME. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (trip_id) REFERENCES trips(id)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for favorites. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS favorites (
 -- Defines user_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 user_id BIGINT UNSIGNED NOT NULL,
 -- Defines product_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 product_id BIGINT UNSIGNED NOT NULL,
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 PRIMARY KEY(user_id,product_id),
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (user_id) REFERENCES users(id),
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (product_id) REFERENCES products(id)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for reviews. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS reviews (
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 order_id BIGINT UNSIGNED PRIMARY KEY,
 -- Defines rating as INT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 rating INT NOT NULL,
 -- Defines comment as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 comment VARCHAR(1000) NOT NULL,
 -- Defines created_at as DATETIME. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (order_id) REFERENCES orders(id),
 -- Rejects rows that fail this database constraint. Relaxing it allows values the app or ledger may currently assume cannot occur.
 CHECK (rating BETWEEN 1 AND 5)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
-- SQL defines the schema for notifications. Changing columns, conditions or parameters changes which records the operation reads or writes.
CREATE TABLE IF NOT EXISTS notifications (
 -- Uniquely identifies each row and indexes those columns. Changing the key affects lookups, duplicates, and dependent foreign keys.
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 -- Defines user_id as BIGINT. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 user_id BIGINT UNSIGNED NOT NULL,
 -- Defines message as VARCHAR. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 message VARCHAR(255) NOT NULL,
 -- Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
 is_read BOOLEAN NOT NULL DEFAULT FALSE,
 -- Defines created_at as DATETIME. Changing type, length, nullability or default changes accepted or automatically assigned values and requires a migration for an existing table.
 created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 -- Enforces a relationship to the referenced table. Changing the referenced columns or delete policy affects which rows can be inserted or deleted.
 FOREIGN KEY (user_id) REFERENCES users(id)
-- Uses InnoDB for transactions and foreign keys. Changing engines can remove those guarantees.
) ENGINE=InnoDB;
