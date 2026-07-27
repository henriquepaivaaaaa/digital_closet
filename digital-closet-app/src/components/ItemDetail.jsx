import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    IoChevronBack,
    IoChevronForward,
    IoHeart,
    IoHeartOutline
} from "react-icons/io5";

import EditItemModal from "./EditItemModal";
import "./ItemDetail.css";

const API_BASE = "http://127.0.0.1:5000";

function ItemDetail() {

    const { item_id } = useParams();
    const navigate = useNavigate();

    const [item, setItem] = useState(null);
    const [images, setImages] = useState([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);

    const fetchItem = async () => {

        try {

            setLoading(true);
            setError(null);

            const res = await fetch(`${API_BASE}/item/${item_id}`);

            if (!res.ok)
                throw new Error(await res.text());

            const data = await res.json();

            setItem(data.item);
            setImages(data.images || []);
            setActiveIndex(0);

        }

        catch (err) {

            setError(err.message);

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchItem();

    }, [item_id]);

    const nextImage = () =>
        setActiveIndex((i) => (i + 1) % images.length);

    const prevImage = () =>
        setActiveIndex((i) => (i - 1 + images.length) % images.length);

    const toggleFavorite = async () => {

        try {

            const newFavorite = !Boolean(item.favorite);

            const res = await fetch(
                `${API_BASE}/item/${item.id}/favorite`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        favorite: newFavorite,
                    }),
                }
            );

            if (!res.ok)
                throw new Error(await res.text());

            setItem({

                ...item,
                favorite: newFavorite,

            });

        }

        catch (err) {

            console.error(err);

            alert("Could not update favorite.");

        }

    };

    const handleDelete = async () => {

        if (!window.confirm("Delete this item? This can't be undone."))
            return;

        try {

            const res = await fetch(
                `${API_BASE}/item/${item_id}`,
                {
                    method: "DELETE",
                }
            );

            if (!res.ok)
                throw new Error(await res.text());

            navigate(-1);

        }

        catch (err) {

            alert(err.message);

        }

    };

    const handleEditSaved = () => {

        setShowEditModal(false);

        fetchItem();

    };

    if (loading)
        return <div className="detail_state">Loading...</div>;

    if (error)
        return <div className="detail_state">Error: {error}</div>;

    if (!item)
        return null;

    const formattedPrice =
        item.purchase_price !== null &&
        item.purchase_price !== undefined
            ? `$${Number(item.purchase_price).toFixed(2)}`
            : "—";

    return (

        <div className="item_detail_overlay">

            <div className="item_detail_card">

                <button
                    className="detail_close"
                    onClick={() => navigate(-1)}
                    aria-label="Close"
                >
                    ×
                </button>

                <div className="detail_content">

                    <div className="detail_gallery">

                        <div className="detail_main_image">

                            {images.length > 1 && (

                                <button
                                    className="gallery_nav left"
                                    onClick={prevImage}
                                    aria-label="Previous image"
                                >
                                    <IoChevronBack />
                                </button>

                            )}

                            {images.length > 0 ? (

                                <img
                                    src={`${API_BASE}/${images[activeIndex].image_path}`}
                                    alt={item.name}
                                />

                            ) : (

                                <div className="detail_placeholder">
                                    No Image
                                </div>

                            )}

                            {images.length > 1 && (

                                <button
                                    className="gallery_nav right"
                                    onClick={nextImage}
                                    aria-label="Next image"
                                >
                                    <IoChevronForward />
                                </button>

                            )}

                        </div>

                        {images.length > 1 && (

                            <div className="detail_thumbnails">

                                {images.map((img, i) => (

                                    <button
                                        key={img.id}
                                        className={`thumb ${i === activeIndex ? "active" : ""}`}
                                        onClick={() => setActiveIndex(i)}
                                    >

                                        <img
                                            src={`${API_BASE}/${img.image_path}`}
                                            alt=""
                                        />

                                    </button>

                                ))}

                            </div>

                        )}

                    </div>

                    <div className="detail_info">

                        <span className="detail_eyebrow">
                            {item.category}
                        </span>

                        <div className="detail_title_row">

                            <div>

                                {item.brand && <h1>{item.brand}</h1>}

                                <p className="detail_subtitle">
                                    {item.name}
                                </p>

                            </div>

                            <button
                                className="detail_like"
                                onClick={toggleFavorite}
                                aria-label={
                                    item.favorite
                                        ? "Remove from favorites"
                                        : "Add to favorites"
                                }
                            >

                                {item.favorite
                                    ? <IoHeart />
                                    : <IoHeartOutline />}

                            </button>

                        </div>

                        <hr />

                        <div className="detail_row">
                            <span className="detail_label">Category</span>
                            <span className="detail_value">{item.category}</span>
                        </div>

                        <div className="detail_row">
                            <span className="detail_label">Brand</span>
                            <span className="detail_value">{item.brand || "—"}</span>
                        </div>

                        <div className="detail_row">
                            <span className="detail_label">Size</span>
                            <span className="detail_value">{item.size || "—"}</span>
                        </div>

                        <div className="detail_row">
                            <span className="detail_label">Price</span>
                            <span className="detail_value">{formattedPrice}</span>
                        </div>

                        <div className="detail_row">
                            <span className="detail_label">Purchased Date</span>
                            <span className="detail_value">{item.purchased_date}</span>
                        </div>

                        <div className="detail_buttons">

                            <button
                                className="detail_back"
                                onClick={() => navigate(-1)}
                            >
                                ← Back
                            </button>

                            <button
                                className="detail_edit"
                                onClick={() => setShowEditModal(true)}
                            >
                                Edit Item
                            </button>

                            <button
                                className="detail_delete"
                                onClick={handleDelete}
                            >
                                Delete Item
                            </button>

                        </div>

                    </div>

                </div>

            </div>

            {showEditModal && (

                <EditItemModal
                    item={item}
                    images={images}
                    onClose={() => setShowEditModal(false)}
                    onSaved={handleEditSaved}
                />

            )}

        </div>

    );

}

export default ItemDetail;