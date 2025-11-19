BEGIN TRANSACTION;
CREATE TABLE IF NOT EXISTS dietary_tags (
    tag_id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name            TEXT NOT NULL UNIQUE
);
CREATE TABLE IF NOT EXISTS item_addons (
    addon_id        INTEGER PRIMARY KEY AUTOINCREMENT,
    item_id         INTEGER NOT NULL,
    name            TEXT NOT NULL,       -- e.g. Extra Cheese
    price_delta     REAL NOT NULL,       -- extra cost
    is_available    INTEGER NOT NULL DEFAULT 1,
    FOREIGN KEY (item_id)
        REFERENCES menu_items(item_id)
        ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS item_variants (
    variant_id      INTEGER PRIMARY KEY AUTOINCREMENT,
    item_id         INTEGER NOT NULL,
    name            TEXT NOT NULL,     -- e.g., Small, Large
    price           REAL NOT NULL,     -- price for this variant
    is_default      INTEGER NOT NULL DEFAULT 0, -- 1 = default variant
    FOREIGN KEY (item_id)
        REFERENCES menu_items(item_id)
        ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS menu_item_tags (
    item_id         INTEGER NOT NULL,
    tag_id          INTEGER NOT NULL,
    PRIMARY KEY (item_id, tag_id),
    FOREIGN KEY (item_id)
        REFERENCES menu_items(item_id)
        ON DELETE CASCADE,
    FOREIGN KEY (tag_id)
        REFERENCES dietary_tags(tag_id)
        ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS menu_items (
    item_id         INTEGER PRIMARY KEY AUTOINCREMENT,
    restaurant_id   INTEGER NOT NULL,
    section_id      INTEGER NOT NULL,
    name            TEXT NOT NULL,
    description     TEXT,
    base_price      REAL NOT NULL,
    is_available    INTEGER NOT NULL DEFAULT 1, -- 1 = true, 0 = false
    display_order   INTEGER DEFAULT 0,
    image_url       TEXT,
    FOREIGN KEY (restaurant_id)
        REFERENCES restaurants(restaurant_id)
        ON DELETE CASCADE,
    FOREIGN KEY (section_id)
        REFERENCES menu_sections(section_id)
        ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS menu_sections (
    section_id      INTEGER PRIMARY KEY AUTOINCREMENT,
    restaurant_id   INTEGER NOT NULL,
    name            TEXT NOT NULL,
    description     TEXT,
    display_order   INTEGER DEFAULT 0,
    is_active       INTEGER NOT NULL DEFAULT 1,
    FOREIGN KEY (restaurant_id)
        REFERENCES restaurants(restaurant_id)
        ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS restaurants (
    restaurant_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    name            TEXT NOT NULL,
    description     TEXT,
    address         TEXT,
    phone           TEXT,
    email           TEXT,
    is_active       INTEGER NOT NULL DEFAULT 1, -- 1 = true, 0 = false
    created_at      TEXT DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "dietary_tags" ("tag_id","name") VALUES (1,'Vegan'),
 (2,'Vegetarian'),
 (3,'Gluten-Free'),
 (4,'Spicy'),
 (5,'Dairy-Free');
INSERT INTO "item_addons" ("addon_id","item_id","name","price_delta","is_available") VALUES (1,1,'Extra Syrup',1.0,1),
 (2,1,'Fresh Berries',2.0,1),
 (3,3,'Extra Cheese',1.5,1),
 (4,3,'Bacon',2.0,1);
INSERT INTO "item_variants" ("variant_id","item_id","name","price","is_default") VALUES (1,2,'Small',4.5,1),
 (2,2,'Medium',5.0,0),
 (3,2,'Large',5.5,0),
 (4,3,'Single Patty',13.99,1),
 (5,3,'Double Patty',16.99,0);
INSERT INTO "menu_item_tags" ("item_id","tag_id") VALUES (4,3);
INSERT INTO "menu_items" ("item_id","restaurant_id","section_id","name","description","base_price","is_available","display_order","image_url") VALUES (1,1,1,'Pancake Stack','Fluffy pancakes with syrup and butter.',9.99,1,1,NULL),
 (2,1,2,'Latte','Espresso with steamed milk.',4.5,1,1,NULL),
 (3,2,3,'Urban Classic Burger','Beef patty, cheddar, lettuce, tomato, house sauce.',13.99,1,1,NULL),
 (4,2,4,'Power Bowl','Quinoa, grilled chicken, veggies, tahini dressing.',14.5,1,1,NULL);
INSERT INTO "menu_sections" ("section_id","restaurant_id","name","description","display_order","is_active") VALUES (1,1,'Breakfast Classics','Hearty breakfast favourites.',1,1),
 (2,1,'Hot Beverages','Coffee, tea, and more.',2,1),
 (3,2,'Burgers','Signature gourmet burgers.',1,1),
 (4,2,'Bowls','Healthy, filling bowls.',2,1);
INSERT INTO "restaurants" ("restaurant_id","name","description","address","phone","email","is_active","created_at") VALUES (1,'Sunrise Café','Cozy breakfast and brunch place.','123 Morning St','555-1111','contact@sunrisecafe.com',1,'2025-11-19 21:48:22'),
 (2,'Urban Bites','Modern casual dining with burgers and bowls.','456 City Ave','555-2222','hello@urbanbites.com',1,'2025-11-19 21:48:22');
COMMIT;
