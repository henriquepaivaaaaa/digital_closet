import { SORT_OPTIONS } from "../utils/filterItems";
import "./FilterBar.css";

function FilterBar({ brands, sortBy, setSortBy, brandFilter, setBrandFilter }) {
    return (
        <div className="filter_bar">
            <div className="filter_group">
                <label>Sort by</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    {SORT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
            </div>

            <div className="filter_group">
                <label>Brand</label>
                <select value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)}>
                    <option value="">All Brands</option>
                    {brands.map((b) => (
                        <option key={b} value={b}>{b}</option>
                    ))}
                </select>
            </div>

            {brandFilter && (
                <button className="filter_clear" onClick={() => setBrandFilter("")}>
                    Clear filter
                </button>
            )}
        </div>
    );
}

export default FilterBar;