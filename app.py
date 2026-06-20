from flask import Flask, redirect, request
from lib import Item
from flask_cors import CORS
import sys
import re
from database import add_item_closet, insert_image_item, remove_item_closet, remove_image_item, edit_item_closet, edit_image_item, search_item, get_item, get_item_images, get_all_items, get_category_items, get_all_items_with_images, get_category_items_with_images
import os

app = Flask(__name__)

@app.route("/")
def get_items():
    try:
        items = get_all_items_with_images()

        return {"items": items}
    
    except Exception as e:
        return f"Error: {e}"

#route de add items feito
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
    
        item = Item(category, name, purchase_price, purchased_date)
        
        item_id = add_item_closet(item)
        
        for i in images:
            
            im_path = os.path.join("items_images", i.filename)
            i.save(im_path)
            
            insert_image_item(item_id, im_path)

        return {"message": "Item added successfuly!"}
    
    except Exception as e:
        return f"Could not insert item due to Error : {e}"


@app.route("/item/<item_id>", methods = ["DELETE"])
def delete_item(item_id):
    try:
        remove_item_closet(item_id)
        return {"message": "Item deleted!"}
    
    except Exception as e:
        return f"Error: {e}"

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

        edit_item_closet(item_id, updated_item)

        return {"message": "Item edited successfuly"}
    
    except Exception as e:
        return f"Error: {e}"

#Select items from a specific category
@app.route("/category/<category>")
def category_item(category):
    try:
        item = get_category_items_with_images(category)

        return {"category_item_with_image": item}
    
    except Exception as e:
        return f"Error {e}"



#Select single item to see details
@app.route("/item/<item_id>")
def item_details(item_id):
    try:
        item = get_item(item_id)
        images = get_item_images(item_id)

        return {"item": item, "images": images}
    
    except Exception as e:
        return f"Error: {e}"



#Add image
@app.route("/item/<item_id>/image", methods = ["POST"])
def add_image(item_id):
    try:
        im = request.files.get("image")

        if im is None:
            return "Error! No Image uploaded"

        im_path = os.path.join("items_images", im.filename)

        im.save(im_path)
        
        insert_image_item(item_id, im_path)

        return {"message": "Image added!"}
    
    except Exception as e:
        return f"Error: {e}"


#delete image
@app.route("/item/<item_id>/<image_id>", methods = ["DELETE"])
def image_erase(item_id, image_id):
    try:
        
        remove_image_item(item_id, image_id)
        return {"message": "Image deleted!"}
    
    except Exception as e:
        return f"Error: {e}"