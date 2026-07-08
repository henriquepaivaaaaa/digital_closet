function parseDMY(dateStr) {
    if (!dateStr) return null;
    const [day, month, year] = dateStr.split("/");
    const date = new Date(`${year}-${month}-${day}`);
    return isNaN(date) ? null : date;
}

export const SORT_OPTIONS = [
    { value: "newest", label: "Newest Added" },
    { value: "price_asc", label: "Price: Low to High" },
    { value: "price_desc", label: "Price: High to Low" },
    { value: "name_asc", label: "Name: A-Z" },
    { value: "date_desc", label: "Purchase Date: Newest" },
    { value: "date_asc", label: "Purchase Date: Oldest" },
];

export function applyFilters(items, { sortBy = "newest", brandFilter = "" } = {}) {
    let result = [...items];

    if (brandFilter) {
        result = result.filter((item) => item.brand === brandFilter);
    }

    switch (sortBy) {
        case "price_asc":
            result.sort((a, b) => (Number(a.purchase_price) || 0) - (Number(b.purchase_price) || 0));
            break;

        case "price_desc":
            result.sort((a, b) => (Number(b.purchase_price) || 0) - (Number(a.purchase_price) || 0));
            break;

        case "name_asc":
            result.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
            break;

        case "date_asc":
            result.sort((a, b) => (parseDMY(a.purchased_date) || 0) - (parseDMY(b.purchased_date) || 0));
            break;

        case "date_desc":
            result.sort((a, b) => (parseDMY(b.purchased_date) || 0) - (parseDMY(a.purchased_date) || 0));
            break;

        case "newest":
        default:
            result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
            break;
    }

    return result;
}

export function extractBrands(items) {
    return Array.from(new Set(items.map((i) => i.brand).filter(Boolean))).sort();
}