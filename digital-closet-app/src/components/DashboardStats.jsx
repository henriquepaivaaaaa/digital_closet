import { useEffect, useState } from "react";
import "./DashboardStats.css";
import {
    IoShirtOutline,
    IoPricetagOutline,
    IoGridOutline,
    IoTrendingUpOutline
} from "react-icons/io5";

const API_BASE = "http://127.0.0.1:5000";

function DashboardStats() {
    const [stats, setStats] = useState({
        total_items: 0,
        collection_value: 0,
        average_price: 0,
        total_brands: 0,
    });

    useEffect(() => {
        async function loadStats() {
            try {
                const res = await fetch(`${API_BASE}/dashboard/stats`);
                if (!res.ok) throw new Error(await res.text());
                const data = await res.json();
                setStats(data);
            } catch (err) {
                console.error(err);
            }
        }
        loadStats();
    }, []);

    const cards = [
        {
            icon: <IoShirtOutline />,
            value: stats.total_items,
            label: "Total Items",
            sub: "Your collection"
        },
        {
            icon: <IoPricetagOutline />,
            value: `€${Number(stats.collection_value).toFixed(2)}`,
            label: "Collection Value",
            sub: "Total spent"
        },
        {
            icon: <IoGridOutline />,
            value: stats.total_brands,
            label: "Brands",
            sub: "Unique brands"
        },
        {
            icon: <IoTrendingUpOutline />,
            value: `€${Number(stats.average_price).toFixed(2)}`,
            label: "Average Price",
            sub: "Per item"
        }
    ];

    return (
        <section className="dashboardStats">
            {cards.map((stat, index) => (
                <div className="statCard" key={index}>
                    <div className="statIcon">{stat.icon}</div>
                    <h2>{stat.value}</h2>
                    <h4>{stat.label}</h4>
                    <p>{stat.sub}</p>
                </div>
            ))}
        </section>
    );
}

export default DashboardStats;