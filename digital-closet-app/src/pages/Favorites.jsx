import { useEffect, useState } from "react";
import ItemCard from "../components/item_card";
import FilterBar from "../components/FilterBar";
import { applyFilters, extractBrands } from "../utils/filterItems";
import "../components/CategoryPage.css";

const API_BASE = "http://127.0.0.1:5000";

function Favorites() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [sortBy, setSortBy] = useState("newest");
    const [brandFilter, setBrandFilter] = useState("");

    const fetchFavorites = async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await fetch(`${API_BASE}/favorites`);
            if (!res.ok) throw new Error(await res.text());

            const data = await res.json();
            setItems(data.items || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFavorites();
    }, []);

    // when a heart is unclicked on this page, drop the card
    // immediately instead of waiting for a refetch
    const handleToggleFavorite = (itemId, favorite) => {
        if (!favorite) {
            setItems((prev) => prev.filter((item) => item.id !== itemId));
        }
    };

    const brands = extractBrands(items);
    const visibleItems = applyFilters(items, { sortBy, brandFilter });

    return (
        <>
            <h1 className="headers">Favorites</h1>

            {error && <p className="category_error">Could not load favorites: {error}</p>}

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
                {!loading && items.length === 0 && (
                    <p className="favorites_empty">
                        No favorites yet — tap the heart on any item to add it here.
                    </p>
                )}

                {!loading && visibleItems.map((item) => (
                    <ItemCard key={item.id} item={item} onToggleFavorite={handleToggleFavorite} />
                ))}
            </div>
        </>
    );
}

export default Favorites;