import { useEffect, useState } from "react";
import AddButton from "./add_button";
import AddItemModal from "./AddItemModal";
import ItemCard from "./item_card";
import FilterBar from "./FilterBar";
import { applyFilters, extractBrands } from "../utils/filterItems";
import "./CategoryPage.css";

const API_BASE = "http://127.0.0.1:5000";

function CategoryPage({ category }) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const [sortBy, setSortBy] = useState("newest");
    const [brandFilter, setBrandFilter] = useState("");

    const fetchItems = async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await fetch(`${API_BASE}/category/${encodeURIComponent(category)}`);
            if (!res.ok) throw new Error(await res.text());

            const data = await res.json();
            const rows = data.category_item_with_image || [];

            // the backend LEFT JOINs images onto items, so an item with
            // 3 images comes back as 3 rows. Collapse to one card per item.
            const byId = new Map();
            for (const row of rows) {
                if (!byId.has(row.id)) byId.set(row.id, row);
            }

            setItems(Array.from(byId.values()));
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, [category]);

    const handleModalClose = () => {
        setShowModal(false);
        fetchItems();
    };

    const handleToggleFavorite = (itemId, favorite) => {
        setItems((prev) =>
            prev.map((item) => (item.id === itemId ? { ...item, favorite: favorite ? 1 : 0 } : item))
        );
    };

    const brands = extractBrands(items);
    const visibleItems = applyFilters(items, { sortBy, brandFilter });

    return (
        <>
            <h1 className="headers">{category}</h1>

            {error && <p className="category_error">Could not load items: {error}</p>}

            {!loading && items.length > 0 && (
                <FilterBar
                    brands={brands}
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                    brandFilter={brandFilter}
                    setBrandFilter={setBrandFilter}
                />
            )}

            <div className="items-grid">
                <AddButton onClick={() => setShowModal(true)} />
                {!loading && visibleItems.map((item) => (
                    <ItemCard key={item.id} item={item} onToggleFavorite={handleToggleFavorite} />
                ))}
            </div>

            {showModal && <AddItemModal onClose={handleModalClose} />}
        </>
    );
}

export default CategoryPage;