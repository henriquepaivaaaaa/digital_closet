import "./AddItemModal.css";
import { IoClose, IoImageOutline } from "react-icons/io5";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState, useEffect, useRef } from "react";
import { SIZE_OPTIONS, FREE_TEXT_SIZE_CATEGORIES } from "../constants/sizes";

const API_BASE = "http://127.0.0.1:5000";

function parseDMY(dateStr) {
    if (!dateStr) return null;
    const [day, month, year] = dateStr.split("/");
    const date = new Date(`${year}-${month}-${day}`);
    return isNaN(date) ? null : date;
}

function EditItemModal({ item, images, onClose, onSaved }) {

    const [category, setCategory] = useState(item.category || "");
    const [name, setName] = useState(item.name || "");
    const [brand, setBrand] = useState(item.brand || "");
    const [size, setSize] = useState(item.size || "");
    const [purchasePrice, setPurchasePrice] = useState(item.purchase_price ?? "");
    const [purchasedDate, setPurchasedDate] = useState(parseDMY(item.purchased_date));

    const [existingImages, setExistingImages] = useState(images || []);
    const [newImages, setNewImages] = useState([]);
    const [saving, setSaving] = useState(false);

    // don't clear size on the very first render (it needs to keep
    // the item's existing size) — only clear it once the user
    // actually changes category afterwards
    const isFirstRender = useRef(true);
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        setSize("");
    }, [category]);

    const totalImageCount = existingImages.length + newImages.length;

    const handleAddImages = (e) => {
        const files = Array.from(e.target.files);
        const maxNew = Math.max(0, 4 - existingImages.length);
        setNewImages([...newImages, ...files].slice(0, maxNew));
    };

    const removeNewImage = (index) => {
        setNewImages(newImages.filter((_, i) => i !== index));
    };

    const removeExistingImage = async (imageId) => {
        try {
            const res = await fetch(`${API_BASE}/image/${imageId}`, { method: "DELETE" });
            if (!res.ok) throw new Error(await res.text());
            setExistingImages(existingImages.filter((img) => img.id !== imageId));
        } catch (err) {
            alert(err.message);
        }
    };

    async function handleSubmit(e) {
        e.preventDefault();
        setSaving(true);

        try {
            const formData = new FormData();
            formData.append("category", category);
            formData.append("name", name);
            formData.append("brand", brand);
            formData.append("size", size);
            formData.append("purchase_price", purchasePrice);

            const formattedDate = purchasedDate.toLocaleDateString("en-GB");
            formData.append("purchased_date", formattedDate);

            const response = await fetch(`${API_BASE}/item/${item.id}`, {
                method: "PUT",
                body: formData
            });

            if (!response.ok) throw new Error(await response.text());

            // upload any newly added images one at a time —
            // the backend only accepts a single "image" field per call
            for (const file of newImages) {
                const imageForm = new FormData();
                imageForm.append("image", file);

                const imgRes = await fetch(`${API_BASE}/item/${item.id}/image`, {
                    method: "POST",
                    body: imageForm
                });

                if (!imgRes.ok) throw new Error(await imgRes.text());
            }

            onSaved();
        } catch (err) {
            alert(err.message);
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="modal_overlay">
            <div className="modal">
                <button className="close_button" onClick={onClose}>
                    <IoClose />
                </button>

                <h1>Edit Item</h1>

                <div className="modal_content">
                    <div className="form_section">
                        <label>Category</label>
                        <select value={category} onChange={(e) => setCategory(e.target.value)}>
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
                            onChange={(e) => setBrand(e.target.value)}
                        />

                        <label>Name</label>
                        <input
                            type="text"
                            placeholder="Enter item name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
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
                            <input
                                type="number"
                                placeholder="Enter price"
                                value={purchasePrice}
                                onChange={(e) => setPurchasePrice(e.target.value)}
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
                            {existingImages.map((img) => (
                                <div key={`existing-${img.id}`} className="image_preview">
                                    <button
                                        type="button"
                                        className="remove_image"
                                        onClick={() => removeExistingImage(img.id)}
                                    >
                                        ×
                                    </button>
                                    <img src={`${API_BASE}/${img.image_path}`} alt="" />
                                </div>
                            ))}

                            {newImages.map((file, index) => (
                                <div key={`new-${index}`} className="image_preview">
                                    <button
                                        type="button"
                                        className="remove_image"
                                        onClick={() => removeNewImage(index)}
                                    >
                                        ×
                                    </button>
                                    <img src={URL.createObjectURL(file)} alt="" />
                                </div>
                            ))}

                            {totalImageCount < 4 && (
                                <label htmlFor="editImageUpload" className="upload_square">
                                    <IoImageOutline className="upload_icon" />
                                    <span>Add Image</span>
                                </label>
                            )}
                        </div>

                        <input
                            id="editImageUpload"
                            type="file"
                            multiple
                            hidden
                            onChange={handleAddImages}
                        />
                    </div>
                </div>

                <div className="buttons">
                    <button className="cancel" onClick={onClose}>Cancel</button>
                    <button className="submit" onClick={handleSubmit} disabled={saving}>
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default EditItemModal;