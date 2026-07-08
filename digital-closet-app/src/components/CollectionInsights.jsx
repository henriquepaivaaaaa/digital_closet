import { useEffect, useState } from "react";
import "./CollectionInsights.css";

import {
    IoDiamondOutline,
    IoRibbonOutline,
    IoTimeOutline,
    IoCalendarOutline
} from "react-icons/io5";

const API_BASE = "http://127.0.0.1:5000";

function CollectionInsights() {
    const [insights, setInsights] = useState({
        most_expensive: null,
        favorite_brand: null,
        newest_purchase: null,
        oldest_purchase: null,
    });

    useEffect(() => {
        async function loadInsights() {
            try {
                const res = await fetch(`${API_BASE}/dashboard/insights`);
                if (!res.ok) throw new Error(await res.text());
                const data = await res.json();
                setInsights(data);
            } catch (err) {
                console.error(err);
            }
        }
        loadInsights();
    }, []);

    const { most_expensive, favorite_brand, newest_purchase, oldest_purchase } = insights;

    return (
        <section className="collectionInsights">
            <h2>Collection Insights</h2>

            <div className="insightsGrid">
                <div className="insightCard">
                    <div className="insightIcon"><IoDiamondOutline /></div>
                    <p className="insightLabel">Most Expensive Item</p>
                    <h3>{most_expensive ? most_expensive.name : "—"}</h3>
                    <span>
                        {most_expensive
                            ? `€${Number(most_expensive.purchase_price).toFixed(2)}`
                            : "€0.00"}
                    </span>
                </div>

                <div className="insightCard">
                    <div className="insightIcon"><IoRibbonOutline /></div>
                    <p className="insightLabel">Favorite Brand</p>
                    <h3>{favorite_brand ? favorite_brand.brand : "—"}</h3>
                    <span>
                        {favorite_brand
                            ? `${favorite_brand.total} item${favorite_brand.total !== 1 ? "s" : ""}`
                            : "0 items"}
                    </span>
                </div>

                <div className="insightCard">
                    <div className="insightIcon"><IoTimeOutline /></div>
                    <p className="insightLabel">Newest Purchase</p>
                    <h3>{newest_purchase ? newest_purchase.name : "—"}</h3>
                    <span>{newest_purchase ? newest_purchase.purchased_date : "No purchases"}</span>
                </div>

                <div className="insightCard">
                    <div className="insightIcon"><IoCalendarOutline /></div>
                    <p className="insightLabel">Oldest Purchase</p>
                    <h3>{oldest_purchase ? oldest_purchase.name : "—"}</h3>
                    <span>{oldest_purchase ? oldest_purchase.purchased_date : "No purchases"}</span>
                </div>
            </div>
        </section>
    );
}

export default CollectionInsights;