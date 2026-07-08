import sqlite3
import os
import sys
from datetime import datetime

database = "digital_closet.db"

CATEGORIES = ["Shoes", "Hoodies/Sweaters", "T-shirts", "Jackets", "Pants/Shorts", "Headwear", "Accessories", "Other"]


def get_connection():
    con = sqlite3.connect(database)
    con.row_factory = sqlite3.Row 
    return con


def create_table():
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY AUTOINCREMENT, category TEXT, name TEXT, brand TEXT, size TEXT, purchase_price REAL, purchased_date DATE, created_at TEXT, favorite INTEGER DEFAULT 0)")

    print("Table created successfully !")

def create_image_table():
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("CREATE TABLE IF NOT EXISTS images (id INTEGER PRIMARY KEY AUTOINCREMENT, item_id INTEGER NOT NULL, image_path TEXT, FOREIGN KEY (item_id) REFERENCES items(id))")

def migrate_add_brand_column():
    """
    Run this once if you already have an items table without a brand column.
    """
    with get_connection() as con:
        curs = con.cursor()
        try:
            curs.execute("ALTER TABLE items ADD COLUMN created_at TEXT")
            print("brand column added!")
        except sqlite3.OperationalError:
            print("brand column already exists, nothing to do.")

def migrate_add_size_column():
    """
    Run this once if you already have an items table without a size column.
    """
    with get_connection() as con:
        curs = con.cursor()
        try:
            curs.execute("ALTER TABLE items ADD COLUMN size TEXT")
            print("size column added!")
        except sqlite3.OperationalError:
            print("size column already exists, nothing to do.")

def migrate_add_favorite_column():
    """
    Run this once if you already have an items table without a favorite column.
    Existing rows default to not-favorited (0).
    """
    with get_connection() as con:
        curs = con.cursor()
        try:
            curs.execute("ALTER TABLE items ADD COLUMN favorite INTEGER DEFAULT 0")
            curs.execute("UPDATE items SET favorite = 0 WHERE favorite IS NULL")
            print("favorite column added!")
        except sqlite3.OperationalError:
            print("favorite column already exists, nothing to do.")

def drop_table(table_name):
    ALLOWED_TABLES = ["items", "images"]

    if table_name not in ALLOWED_TABLES:
        raise ValueError(f"'{table_name}' is not a recognized table")

    with get_connection() as con:
        curs = con.cursor()
        curs.execute(f"DROP TABLE IF EXISTS {table_name}")

    print(f"'{table_name}' table dropped!")


def add_item_closet(item):
    created_at = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("INSERT INTO items (category, name, brand, size, purchase_price, purchased_date, created_at, favorite) VALUES (?,?,?,?,?,?,?,0)",
                     (item.category, item.name, item.brand, item.size, item.purchase_price, item.purchased_date, created_at))

        return curs.lastrowid

def insert_image_item(item_id, image_path):
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("INSERT INTO images (item_id, image_path) VALUES (?,?)", (item_id, image_path))


def remove_item_closet(item_id:int):
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("SELECT image_path FROM images WHERE item_id=?", (item_id,))
        images = curs.fetchall()

        curs.execute("DELETE FROM items WHERE id=?",(item_id,))
        curs.execute("DELETE FROM images WHERE item_id=?",(item_id,))
    for image in images:
        if os.path.exists(image["image_path"]):
            os.remove(image["image_path"])

    return "Item successfuly removed!"

def remove_image_item(image_id:int):
    with get_connection() as con:
        curs = con.cursor()
        
        curs.execute("SELECT image_path FROM images WHERE id=?", (image_id,))
        row = curs.fetchone()

        if row is None:
            raise ValueError("Image Not found")
        
        image_path = row["image_path"]
        
        curs.execute("DELETE FROM images WHERE id=?", (image_id,))

    if os.path.exists(image_path):
        os.remove(image_path)


def edit_item_closet(item_id:int, updated_item):
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("UPDATE items SET category=?, name=?, brand=?, size=?, purchase_price=?, purchased_date=? WHERE id=?"
                     , (updated_item.category, 
                        updated_item.name,
                        updated_item.brand,
                        updated_item.size,
                        updated_item.purchase_price, 
                        updated_item.purchased_date, 
                        item_id))
        
    return "Item successfuly edited!"


def set_item_favorite(item_id:int, favorite:bool):
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("UPDATE items SET favorite=? WHERE id=?", (1 if favorite else 0, item_id))

    return "Favorite updated!"


def edit_image_item(item_id:int, image_id:int, updated_image):
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("UPDATE images SET image_path=? WHERE item_id=? AND id=?", (updated_image, item_id, image_id))


def search_item(item_name:str):
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("SELECT * FROM items WHERE name LIKE ?", (f"%{item_name}%",))

        return curs.fetchall()
    
def get_item(item_id:int):
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("SELECT * FROM items WHERE id=?", (item_id,))

        return curs.fetchone()

def get_item_images(item_id:int):
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("SELECT id, image_path FROM images WHERE item_id=?",(item_id,))

        return curs.fetchall()

def get_all_items():
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("SELECT * FROM items")

        return curs.fetchall()

def get_category_items(item_category:str):
    
    if item_category not in CATEGORIES:
        raise ValueError("Invalid category")
    
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("SELECT * FROM items WHERE category=?", (item_category,))

        return curs.fetchall()
    

def get_all_items_with_images():
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("SELECT items.id, items.category, items.name, items.brand, items.size, items.purchase_price, items.purchased_date, items.created_at, items.favorite, images.image_path FROM items LEFT JOIN images ON items.id = images.item_id")

        return curs.fetchall()


def get_category_items_with_images(item_category:str):
    
    if item_category not in CATEGORIES:
        raise ValueError("Invalid category")

    with get_connection() as con:
        curs = con.cursor()
        curs.execute("SELECT items.id, items.category, items.name, items.brand, items.size, items.purchase_price, items.purchased_date, items.created_at, items.favorite, images.image_path FROM items LEFT JOIN images ON items.id = images.item_id WHERE items.category=?", 
                     (item_category,))

        return curs.fetchall()
    

def get_favorite_items_with_images():
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("""
            SELECT
                items.id,
                items.category,
                items.name,
                items.brand,
                items.size,
                items.purchase_price,
                items.purchased_date,
                items.created_at,
                items.favorite,
                (
                    SELECT image_path
                    FROM images
                    WHERE images.item_id = items.id
                    LIMIT 1
                ) AS image_path
            FROM items
            WHERE items.favorite = 1
            ORDER BY datetime(items.created_at) DESC
        """)

        return curs.fetchall()


def get_brand_items(brand: str):
    with get_connection() as con:
        curs = con.cursor()

        curs.execute("""
            SELECT items.id,
                   items.category,
                   items.name,
                   items.brand,
                   items.size,
                   items.purchase_price,
                   items.purchased_date,
                   items.created_at,
                   items.favorite,
                   images.image_path
            FROM items
            LEFT JOIN images
                ON items.id = images.item_id
            WHERE LOWER(items.brand) = LOWER(?)
        """, (brand,))

        return curs.fetchall()


def get_brand_counts():
    with get_connection() as con:
        curs = con.cursor()

        curs.execute("""
            SELECT
                brand,
                COUNT(*) as total
            FROM items
            WHERE brand IS NOT NULL
              AND brand != ''
            GROUP BY brand
            ORDER BY total DESC
        """)

        return curs.fetchall()


def get_recent_items(limit=4):
    with get_connection() as con:
        curs = con.cursor()

        curs.execute("""
            SELECT
                items.id,
                items.category,
                items.name,
                items.brand,
                items.size,
                items.purchase_price,
                items.purchased_date,
                items.created_at,
                items.favorite,

                (
                    SELECT image_path
                    FROM images
                    WHERE images.item_id = items.id
                    LIMIT 1
                ) AS image_path

            FROM items

            ORDER BY datetime(items.created_at) DESC

            LIMIT ?
        """, (limit,))

        return curs.fetchall()


def get_total_items():
    with get_connection() as con:
        curs = con.cursor()

        curs.execute("""
            SELECT COUNT(*) AS total
            FROM items
        """)

        return curs.fetchone()["total"]
    

def get_total_collection_value():
    with get_connection() as con:
        curs = con.cursor()

        curs.execute("""
            SELECT COALESCE(SUM(purchase_price), 0) AS total
            FROM items
        """)

        return curs.fetchone()["total"]
    
def get_average_price():
    with get_connection() as con:
        curs = con.cursor()

        curs.execute("""
            SELECT COALESCE(AVG(purchase_price), 0) AS average
            FROM items
        """)

        return curs.fetchone()["average"]

def get_total_brands():
    with get_connection() as con:
        curs = con.cursor()

        curs.execute("""
            SELECT COUNT(DISTINCT brand) AS total
            FROM items
            WHERE brand IS NOT NULL
            AND brand != ''
        """)

        return curs.fetchone()["total"]

def get_most_expensive_item():
    with get_connection() as con:
        curs = con.cursor()

        curs.execute("""
            SELECT *
            FROM items
            ORDER BY purchase_price DESC
            LIMIT 1
        """)

        return curs.fetchone()
    

def get_favorite_brand():
    with get_connection() as con:
        curs = con.cursor()

        curs.execute("""
            SELECT
                brand,
                COUNT(*) AS total
            FROM items
            WHERE brand IS NOT NULL
            AND brand != ''
            GROUP BY brand
            ORDER BY total DESC
            LIMIT 1
        """)

        return curs.fetchone()

def get_newest_purchase():
    with get_connection() as con:
        curs = con.cursor()

        curs.execute("""
            SELECT *
            FROM items
            ORDER BY substr(purchased_date,7,4),
                     substr(purchased_date,4,2),
                     substr(purchased_date,1,2) DESC
            LIMIT 1
        """)

        return curs.fetchone()
    
def get_oldest_purchase():
    with get_connection() as con:
        curs = con.cursor()

        curs.execute("""
            SELECT *
            FROM items
            ORDER BY substr(purchased_date,7,4),
                     substr(purchased_date,4,2),
                     substr(purchased_date,1,2)
            LIMIT 1
        """)

        return curs.fetchone()


def get_dashboard_stats():

    return {

        "total_items": get_total_items(),

        "collection_value": get_total_collection_value(),

        "average_price": get_average_price(),

        "total_brands": get_total_brands()

    }

def get_collection_insights():

    return {

        "most_expensive": get_most_expensive_item(),

        "favorite_brand": get_favorite_brand(),

        "newest_purchase": get_newest_purchase(),

        "oldest_purchase": get_oldest_purchase()

    }

def get_recent_activity(limit=5):
    with get_connection() as con:
        curs = con.cursor()

        curs.execute("""
            SELECT
                id,
                name,
                created_at
            FROM items
            ORDER BY datetime(created_at) DESC
            LIMIT ?
        """, (limit,))

        rows = curs.fetchall()

    activity = []

    for row in rows:

        activity.append({

            "type": "Added",

            "item": row["name"],

            "date": row["created_at"]

        })

    return activity

if __name__ == "__main__":
    try:
        migrate_add_favorite_column()
    except Exception as e:
        sys.exit(f"Error: {e}")