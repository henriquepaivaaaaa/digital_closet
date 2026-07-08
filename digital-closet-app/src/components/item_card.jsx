import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoHeart, IoHeartOutline } from "react-icons/io5";
import "./item_card.css";

const API_BASE = "http://127.0.0.1:5000";

function formatDate(dateStr) {
    if (!dateStr) return "—";
    const [day, month, year] = dateStr.split("/");
    const date = new Date(`${year}-${month}-${day}`);
    if (isNaN(date)) return dateStr;
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

function formatPrice(price) {
    if (price === null || price === undefined || price === "") return "—";
    return `$${Number(price).toFixed(2)}`;
}

function ItemCard({ item, onToggleFavorite }) {
    const [liked, setLiked] = useState(Boolean(item.favorite));
    const [saving, setSaving] = useState(false);
    const navigate = useNavigate();

    const handleLike = async (e) => {
        e.stopPropagation(); // don't trigger the card's navigation
        if (saving) return;

        const nextState = !liked;
        setSaving(true);

        try {
            const res = await fetch(`${API_BASE}/item/${item.id}/favorite`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ favorite: nextState }),
            });

            if (!res.ok) throw new Error(await res.text());

            setLiked(nextState);
            onToggleFavorite?.(item.id, nextState);
        } catch (err) {
            alert(err.message);
        } finally {
            setSaving(false);
        }
    };

    const handleOpen = () => {
        navigate(`/item/${item.id}`);
    };

    const handleKeyOpen = (e) => {
        if (e.key === "Enter" || e.key === " ") handleOpen();
    };

    return (
        <div
            className="item_card"
            onClick={handleOpen}
            onKeyDown={handleKeyOpen}
            role="button"
            tabIndex={0}
        >
            <div className="item_card_image_wrap">
                {item.image_path ? (
                    <img
                        className="item_card_image"
                        src={`${API_BASE}/${item.image_path}`}
                        alt={item.name}
                    />
                ) : (
                    <div className="item_card_placeholder">No Image</div>
                )}
            </div>

            <div className="item_card_body">
                <div className="item_card_title_row">
                    <div className="item_card_titles">
                        {item.brand && <span className="item_card_brand">{item.brand}</span>}
                        <h3 className="item_card_name">{item.name}</h3>
                    </div>

                    <button
                        className="item_card_like"
                        onClick={handleLike}
                        aria-label={liked ? "Remove from favorites" : "Add to favorites"}
                    >
                        {liked ? <IoHeart /> : <IoHeartOutline />}
                    </button>
                </div>

                <div className="item_card_footer">
                    <div className="item_card_stat">
                        <span className="item_card_value">{formatPrice(item.purchase_price)}</span>
                        <span className="item_card_label">Price</span>
                    </div>

                    <div className="item_card_stat right">
                        <span className="item_card_value">{formatDate(item.purchased_date)}</span>
                        <span className="item_card_label">Date Purchased</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ItemCard;