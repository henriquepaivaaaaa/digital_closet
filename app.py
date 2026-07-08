from flask import Flask, redirect, request, jsonify, send_from_directory
from lib import Item
from flask_cors import CORS
from datetime import datetime
import sys
from database import get_recent_activity, get_collection_insights, get_connection, add_item_closet, insert_image_item, remove_item_closet, remove_image_item, edit_item_closet, edit_image_item, search_item, get_item, get_item_images, get_all_items, get_category_items, get_all_items_with_images, get_category_items_with_images, get_dashboard_stats, get_recent_items, get_brand_counts, get_brand_items, get_most_expensive_item, get_favorite_brand, get_newest_purchase, get_oldest_purchase, set_item_favorite, get_favorite_items_with_images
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
        CATEGORIES = ["Shoes", "Hoodies/Sweaters", "T-shirts", "Jackets", "Pants/Shorts", "Headwear", "Accessories", "Other"]

        category = request.form.get("category")
        name = request.form.get("name")
        brand = request.form.get("brand")
        size = request.form.get("size")
        purchase_price = request.form.get("purchase_price")
        purchased_date = request.form.get("purchased_date")
        images = request.files.getlist("images")
        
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
        
        item = Item(category, name, brand, size, purchase_price, purchased_date)
        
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
        brand = request.form.get("brand")
        size = request.form.get("size")
        purchase_price = request.form.get("purchase_price")
        purchased_date = request.form.get("purchased_date")
        updated_item = Item(category, name, brand, size, purchase_price, purchased_date)
    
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

#Toggle / set an item's favorite status
@app.route("/item/<item_id>/favorite", methods = ["PUT"])
def toggle_favorite(item_id):
    try:
        data = request.get_json(silent=True) or {}
        favorite = data.get("favorite")

        if favorite is None:
            raise ValueError("Missing 'favorite' value in request body")

        set_item_favorite(item_id, bool(favorite))

        return {"message": "Favorite updated!", "favorite": bool(favorite)}

    except Exception as e:
        return {"error": str(e)}, 400

#Get all favorited items
@app.route("/favorites")
def favorites():
    try:
        items = get_favorite_items_with_images()

        return {"items": [dict(item) for item in items]}

    except Exception as e:
        return {"error": str(e)}, 400

#Select items from a specific category
@app.route("/category/<path:category>")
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

#serve saved item images
@app.route("/items_images/<path:filename>")
def serve_item_image(filename):
    return send_from_directory("items_images", filename)


@app.get("/recent")
def recent_items():

    items = get_recent_items()

    return jsonify({
        "items": [dict(item) for item in items]
    })


@app.get("/brands")
def brands():

    brands = get_brand_counts()

    return jsonify({
        "brands": [dict(row) for row in brands]
    })


@app.get("/brand/<brand>")
def brand_items(brand):

    items = get_brand_items(brand)

    return jsonify({
        "items": [dict(item) for item in items]
    })

@app.route("/dashboard/stats")
def dashboard_stats():
    try:
        return get_dashboard_stats()

    except Exception as e:
        return f"Error: {e}", 400
    
@app.route("/dashboard/recent")
def dashboard_recent():

    try:

        items = get_recent_items()

        return {

            "items": [dict(item) for item in items]

        }

    except Exception as e:

        return {"error": str(e)}, 400
    

@app.route("/dashboard/brands")
def dashboard_brands():

    try:

        brands = get_brand_counts()

        return {

            "brands": [dict(brand) for brand in brands]

        }

    except Exception as e:

        return {"error": str(e)}, 400


@app.route("/dashboard/insights")
def dashboard_insights():

    try:

        insights = get_collection_insights()

        return {

            "most_expensive":
                dict(insights["most_expensive"])
                if insights["most_expensive"]
                else None,

            "favorite_brand":
                dict(insights["favorite_brand"])
                if insights["favorite_brand"]
                else None,

            "newest_purchase":
                dict(insights["newest_purchase"])
                if insights["newest_purchase"]
                else None,

            "oldest_purchase":
                dict(insights["oldest_purchase"])
                if insights["oldest_purchase"]
                else None

        }

    except Exception as e:

        return {"error": str(e)}, 400
    

@app.route("/dashboard/activity")
def dashboard_activity():

    try:

        return {

            "activity": get_recent_activity()

        }

    except Exception as e:

        return {"error": str(e)}, 400