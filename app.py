from flask import Flask, redirect, request
from lib import Item
from flask_cors import CORS
from datetime import datetime
import sys
from database import add_item_closet, insert_image_item, remove_item_closet, remove_image_item, edit_item_closet, edit_image_item, search_item, get_item, get_item_images, get_all_items, get_category_items, get_all_items_with_images, get_category_items_with_images
import os
import uuid
import re

app = Flask(__name__)
CORS(app)

#get all items
@app.route("/")
def get_items():
    try:
        items = get_all_items_with_images()

        return {"items": [dict(item) for item in items]}
    
    except Exception as e:
        return f"Error: {e}", 400

#Add items
@app.route("/item", methods = ["POST"])
def add_item():
    try:
        #category, name, purchase_price, purhcased_date
        CATEGORIES = ["Shoes", "Hoodies/Sweaters", "T-shirts", "Jackets", "Pants/Shorts", "Headwear", "Accessories", "Other"]

        category = request.form.get("category")
        name = request.form.get("name")
        purchase_price = request.form.get("purchase_price")
        purchased_date = request.form.get("purchased_date")
        images = request.files.getlist("images") #recebo lista de imagens, através de um ciclo for guardo as numa pasta local
        #depois dou append desses image paths para uma lista e faço insert_image_item
        
        if category not in CATEGORIES:
            raise ValueError("Incorrect category")
        try:
            if not purchase_price or float(purchase_price) < 0:
                raise ValueError("Incorrect price")
        except ValueError:
            raise ValueError("Price must be a number")
        
        if not purchased_date:
            raise ValueError("Purchased date is required")
        try:
            datetime.strptime(purchased_date, "%d/%m/%Y")
        except (TypeError, ValueError):
            raise ValueError("Invalid purchased date!")
        
        item = Item(category, name, purchase_price, purchased_date)
        
        item_id = add_item_closet(item)
        
        for i in images:
            
            filename = f"{uuid.uuid4()}_{i.filename}"
            im_path = os.path.join("items_images", filename)
            i.save(im_path)
            
            insert_image_item(item_id, im_path)

        return {"message": "Item added successfuly!"}
    
    except Exception as e:
        return f"Could not insert item due to Error : {e}", 400

 #Remove item
@app.route("/item/<item_id>", methods = ["DELETE"])
def delete_item(item_id):
    try:
        remove_item_closet(item_id)
        return {"message": "Item deleted!"}
    
    except Exception as e:
        return f"Error: {e}", 400

#Edit item
@app.route("/item/<item_id>", methods = ["PUT"])
def edit_item(item_id):
    try:
        
        CATEGORIES = ["Shoes", "Hoodies/Sweaters", "T-shirts", "Jackets", "Pants/Shorts", "Headwear", "Accessories", "Other"]

        category = request.form.get("category")
        name = request.form.get("name")
        purchase_price = request.form.get("purchase_price")
        purchased_date = request.form.get("purchased_date")
        updated_item = Item(category, name, purchase_price, purchased_date)
    
        if category not in CATEGORIES:
            raise ValueError("Incorrect category")
        
        try:
            if not purchase_price or float(purchase_price) < 0:
                raise ValueError("Incorrect price")
        except ValueError:
            raise ValueError("Price must be a number")
        
        if not purchased_date:
            raise ValueError("Purchased date is required")
        try:
            datetime.strptime(purchased_date, "%d/%m/%Y")
        except (TypeError, ValueError):
            raise ValueError("Invalid purchased date!")

        
        edit_item_closet(item_id, updated_item)

        return {"message": "Item edited successfuly"}
    
    except Exception as e:
        return f"Error: {e}", 400

#Select items from a specific category
@app.route("/category/<category>")
def category_item(category):
    try:
        items = get_category_items_with_images(category)

        return {"category_item_with_image": [dict(item) for item in items]}
    
    except Exception as e:
        return f"Error {e}", 400



#Select single item to see details
@app.route("/item/<item_id>")
def item_details(item_id):
    try:
        item = get_item(item_id)
        images = get_item_images(item_id)

        return {"item": dict(item), "images": [dict(i) for i in images]}
    
    except Exception as e:
        return f"Error: {e}", 400



#Add image
@app.route("/item/<item_id>/image", methods = ["POST"])
def add_image(item_id):
    try:
        im = request.files.get("image")

        if im is None:
            return "Error! No Image uploaded"
        
        filename = f"{uuid.uuid4()}_{im.filename}"
        im_path = os.path.join("items_images", filename)

        im.save(im_path)
        
        insert_image_item(item_id, im_path)

        return {"message": "Image added!"}
    
    except Exception as e:
        return f"Error: {e}", 400


#delete image
@app.route("/image/<image_id>", methods = ["DELETE"])
def image_erase(image_id):
    try:
        
        remove_image_item(image_id)
        return {"message": "Image deleted!"}
    
    except Exception as e:
        return f"Error: {e}", 400
    