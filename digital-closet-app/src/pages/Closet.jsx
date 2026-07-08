import { useEffect, useState } from "react";
import AddButton from "../components/add_button";
import AddItemModal from "../components/AddItemModal";
import ItemCard from "../components/item_card";
import FilterBar from "../components/FilterBar";
import { applyFilters, extractBrands } from "../utils/filterItems";
import "../components/CategoryPage.css";

const API_BASE = "http://127.0.0.1:5000";

function Closet() {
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

            const res = await fetch(`${API_BASE}/`);
            if (!res.ok) throw new Error(await res.text());

            const data = await res.json();
            const rows = data.items || [];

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
    }, []);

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
            <h1 className="headers">Closet</h1>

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

export default Closet;