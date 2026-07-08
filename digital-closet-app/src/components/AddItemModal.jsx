import "./AddItemModal.css";
import { IoClose, IoImageOutline } from "react-icons/io5";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState, useEffect } from "react";
import { SIZE_OPTIONS, FREE_TEXT_SIZE_CATEGORIES } from "../constants/sizes";

function AddItemModal({ onClose }) {

    const [category, setCategory] = useState("");
    const [name, setName] = useState("");
    const [brand, setBrand] = useState("");
    const [size, setSize] = useState("");
    const [purchasePrice, setPurchasePrice] = useState("");
    const [currency, setCurrency] = useState("€");
    const [purchasedDate, setPurchasedDate] = useState(null);
    const [images, setImages] = useState([]);

    // reset size whenever the category changes, so a leftover value
    // from a different scale (e.g. "M") doesn't get submitted for shoes
    useEffect(() => {
        setSize("");
    }, [category]);

    const handleImages = (e) => {
        const files = Array.from(e.target.files);
        setImages([...images, ...files].slice(0, 4));
    };

    const removeImage = (index) => setImages(images.filter((_, i) => i !== index));

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append("category", category);
            formData.append("name", name);
            formData.append("brand", brand);
            formData.append("size", size);
            formData.append("purchase_price", purchasePrice);
            formData.append("currency", currency);

            const formattedDate = purchasedDate.toLocaleDateString("en-GB");
            formData.append("purchased_date", formattedDate);

            images.forEach(image => formData.append("images", image));

            const response = await fetch("http://127.0.0.1:5000/item", {
                method: "POST",
                body: formData
            });

            if (!response.ok) throw new Error(await response.text());

            alert("Item added successfully!");
            onClose();
        } catch(err) {
            alert(err.message);
        }
    }

    return (
        <div className="modal_overlay">
            <div className="modal">
                <button className="close_button" onClick={onClose}>
                    <IoClose />
                </button>

                <h1>Add Item</h1>

                <div className="modal_content">
                    <div className="form_section">
                        <label>Category</label>
                        <select value={category} onChange={(e)=>setCategory(e.target.value)}>
                            <option value="">Select a category</option>
                            <option>Shoes</option>
                            <option>Hoodies/Sweaters</option>
                            <option>T-shirts</option>
                            <option>Jackets</option>
                            <option>Pants/Shorts</option>
                            <option>Headwear</option>
                            <option>Accessories</option>
                            <option>Other</option>
                        </select>

                        <label>Brand</label>
                        <input
                            type="text"
                            placeholder="Enter brand name"
                            value={brand}
                            onChange={(e)=>setBrand(e.target.value)}
                        />

                        <label>Name</label>
                        <input
                            type="text"
                            placeholder="Enter item name"
                            value={name}
                            onChange={(e)=>setName(e.target.value)}
                        />

                        <label>Size</label>
                        {FREE_TEXT_SIZE_CATEGORIES.includes(category) ? (
                            <input
                                type="text"
                                placeholder={category === "Accessories" ? "e.g. Ring size 7, or 45cm chain" : "Enter size"}
                                value={size}
                                onChange={(e) => setSize(e.target.value)}
                            />
                        ) : SIZE_OPTIONS[category] ? (
                            <select value={size} onChange={(e) => setSize(e.target.value)}>
                                <option value="">Select a size</option>
                                {SIZE_OPTIONS[category].map((s) => (
                                    <option key={s}>{s}</option>
                                ))}
                            </select>
                        ) : (
                            <input type="text" placeholder="Select a category first" value="" disabled />
                        )}

                        <label>Purchase Price</label>
                        <div className="price_row">
                            <select className="currency" value={currency} onChange={(e)=>setCurrency(e.target.value)}>
                                <option>€</option>
                                <option>$</option>
                                <option>£</option>
                                <option>¥</option>
                            </select>
                            <input
                                type="number"
                                placeholder="Enter price"
                                value={purchasePrice}
                                onChange={(e)=>setPurchasePrice(e.target.value)}
                            />
                        </div>

                        <label>Purchased Date</label>
                        <DatePicker
                            selected={purchasedDate}
                            onChange={(date) => setPurchasedDate(date)}
                            dateFormat="dd/MM/yyyy"
                            placeholderText="dd/mm/yyyy"
                            className="date_picker"
                            showMonthDropdown
                            showYearDropdown
                            dropdownMode="select"
                        />
                    </div>

                    <div className="image_section">
                        <label>Images</label>
                        <div className="images_container">
                            {images.map((image,index)=>(
                                <div key={index} className="image_preview">
                                    <button type="button" className="remove_image" onClick={()=>removeImage(index)}>×</button>
                                    <img src={URL.createObjectURL(image)} alt="" />
                                </div>
                            ))}

                            {images.length < 4 && (
                                <label htmlFor="imageUpload" className="upload_square">
                                    <IoImageOutline className="upload_icon"/>
                                    <span>Add Image</span>
                                </label>
                            )}
                        </div>

                        <input id="imageUpload" type="file" multiple hidden onChange={handleImages} />
                    </div>
                </div>

                <div className="buttons">
                    <button className="cancel" onClick={onClose}>Cancel</button>
                    <button className="submit" onClick={handleSubmit}>Add Item</button>
                </div>
            </div>
        </div>
    );
}

export default AddItemModal;