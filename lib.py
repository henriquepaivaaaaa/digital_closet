class Item():
    def __init__(self, category, name, purchase_price, purchased_date, file_name = None):
        self.category = category
        self.name = name
        self.purchase_price = purchase_price
        self.purchased_date = purchased_date
        self.file_name = file_name