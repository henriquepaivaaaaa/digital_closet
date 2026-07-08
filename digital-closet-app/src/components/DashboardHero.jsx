import { useEffect, useState } from "react";
import "./DashboardHero.css";
import { Link } from "react-router-dom";

import {
    IoNotificationsOutline,
    IoAdd
} from "react-icons/io5";

const API_BASE = "http://127.0.0.1:5000";

// which category feeds each slot in the image grid
const HERO_SLOTS = {
    large: "Hoodies/Sweaters",
    small1: "Shoes",
    small2: "Accessories",
    floating: "Headwear",
};

function DashboardHero() {

    const [heroImages, setHeroImages] = useState({
        large: null,
        small1: null,
        small2: null,
        floating: null,
    });

    useEffect(() => {

        async function loadHeroImages() {

            try {

                const res = await fetch(`${API_BASE}/`);
                if (!res.ok) throw new Error(await res.text());

                const data = await res.json();
                const rows = data.items || [];

                // one row per image (LEFT JOIN), so collapse to
                // one entry per item, keeping the first image found
                const byId = new Map();
                for (const row of rows) {
                    if (!byId.has(row.id)) byId.set(row.id, row);
                }
                const items = Array.from(byId.values());

                // latest item (by created_at) per target category
                const latestByCategory = {};
                for (const item of items) {
                    if (!item.image_path) continue;

                    const existing = latestByCategory[item.category];
                    if (!existing || new Date(item.created_at) > new Date(existing.created_at)) {
                        latestByCategory[item.category] = item;
                    }
                }

                setHeroImages({
                    large: latestByCategory[HERO_SLOTS.large] || null,
                    small1: latestByCategory[HERO_SLOTS.small1] || null,
                    small2: latestByCategory[HERO_SLOTS.small2] || null,
                    floating: latestByCategory[HERO_SLOTS.floating] || null,
                });

            } catch (err) {
                console.error(err);
            }

        }

        loadHeroImages();

    }, []);

    const renderSlot = (item, fallbackLabel) => {
        if (item) {
            return <img src={`${API_BASE}/${item.image_path}`} alt={item.name} />;
        }
        return fallbackLabel;
    };

    return (

        <section className="dashboardHero">

            <div className="dashboardHero_left">

                <p className="dashboardGreeting">
                    Welcome Henrique
                </p>

                <h1>
                    Your closet,<br />
                    organized.
                </h1>

                <p className="dashboardSubtitle">
                    Track your clothing, accessories and more
                    all in one place.
                </p>

                <Link to="/closet" className="dashboardButton">
                    <IoAdd />
                    Open Closet
                </Link>

            </div>

            <div className="dashboardHero_right">

                <div className="dashboardTopBar">

                    <IoNotificationsOutline className="notificationIcon"/>

                    <div className="profileCircle">
                        HP
                    </div>

                </div>

                <div className="dashboardImageGrid">

                    <div className={`largeImage ${heroImages.large ? "" : "placeholder"}`}>
                        {renderSlot(heroImages.large, "hoodie")}
                    </div>

                    <div className={`smallImage ${heroImages.small1 ? "" : "placeholder"}`}>
                        {renderSlot(heroImages.small1, "shoes")}
                    </div>

                    <div className={`smallImage ${heroImages.small2 ? "" : "placeholder"}`}>
                        {renderSlot(heroImages.small2, "necklace")}
                    </div>

                    <div className={`floatingImage ${heroImages.floating ? "" : "placeholder"}`}>
                        {renderSlot(heroImages.floating, "cap")}
                    </div>

                </div>

            </div>

        </section>

    );

}

export default DashboardHero;