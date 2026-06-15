from flask import Flask, redirect, request
from lib import Item
from flask_cors import CORS
import sys
import re
from database import add_item_closet, insert_image_item, remove_item_closet, remove_image_item, edit_item_closet, edit_image_item, search_item, get_item, get_item_images, get_all_items, get_category_items, get_all_items_with_images, get_category_items_with_images


app = Flask(__name__)


@app.route("/add_item", methods = ["POST"])
def add_item():
    try:
        #category, name, purchase_price, purhcased_date
        CATEGORIES = ["Shoes", "Hoodies/Sweaters", "T-shirts", "Jackets", "Pants/Shorts", "Headwear", "Accessories", "Other"]

        category = request.form.getlist("category")
        name = request.form.getlist("name")
        purchase_price = request.form.getlist("purchase_price")
        purchased_data = request.form.getlist("purchased_data")
        images = request.files.getlist("images") #recebo lista de imagens, através de um ciclo for guardo as numa pasta local
        #depois dou append desses image paths para uma lista e faço insert_image_item

    
        item = Item(category, name, purchase_price, purchased_data)
        add_item_closet(item)
        
        item_id = get_item_id(item)
        
        for i in images:
            #loop que vai pegar em cada imagem, guarda la numa pasta local
            #depois faço im_path = path da imagem e insiro numa db e guardo 
            #isto vem depois de criar o item e dar fetch ao seu id.

    except Exception as e:
        raise ValueError(f"Could not insert item due to Error : {e}")
    