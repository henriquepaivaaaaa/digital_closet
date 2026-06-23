import sqlite3
import os

database = "digital_closet.db"

CATEGORIES = ["Shoes", "Hoodies/Sweaters", "T-shirts", "Jackets", "Pants/Shorts", "Headwear", "Accessories", "Other"]


#### database creation function ####

#def create_db(name:str):
    #sqlite3.connect(f"{name}.db")

###########################

#### database connection ####

def get_connection():
    con = sqlite3.connect(database)
    con.row_factory = sqlite3.Row 
    return con

#############################


#### Table creation #########

def create_table():
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY AUTOINCREMENT, category TEXT, name TEXT, purchase_price REAL, purchased_date DATE)")

    print("Table created successfully !")

def create_image_table():
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("CREATE TABLE IF NOT EXISTS images (id INTEGER PRIMARY KEY AUTOINCREMENT, item_id INTEGER NOT NULL, image_path TEXT, FOREIGN KEY (item_id) REFERENCES items(id))")

##############################




#### database commands #########

def add_item_closet(item):
    with get_connection() as con:
        curs = con.cursor()
        curs.execute("INSERT INTO items (category, name, purchase_price, purchased_date) VALUES (?,?,?,?)", (item.category, item.name, item.purchase_price, item.purchased_date))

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
        curs.execute("UPDATE items SET category=?, name=?, purchase_price=?, purchased_date=? WHERE id=?"
                     , (updated_item.category, 
                        updated_item.name, 
                        updated_item.purchase_price, 
                        updated_item.purchased_date, 
                        item_id))
        
    return "Item successfuly edited!"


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
        curs.execute("SELECT items.id, items.category, items.name, items.purchase_price, images.image_path FROM items LEFT JOIN images ON items.id = images.item_id")


        return curs.fetchall()



def get_category_items_with_images(item_category:str):
    
    if item_category not in CATEGORIES:
        raise ValueError("Invalid category")

    with get_connection() as con:
        curs = con.cursor()
        curs.execute("SELECT items.id, items.category, items.name, items.purchase_price, images.image_path FROM items LEFT JOIN images ON items.id = images.item_id WHERE items.category=?", 
                     (item_category,))


        return curs.fetchall()

