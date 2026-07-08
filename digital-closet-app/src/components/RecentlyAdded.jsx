import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "./RecentlyAdded.css";

const API_BASE = "http://127.0.0.1:5000";

function RecentlyAdded() {

    const [items, setItems] = useState([]);

    useEffect(() => {

        async function loadItems() {

            try {

                const res = await fetch(`${API_BASE}/dashboard/recent`);

                if (!res.ok) throw new Error(await res.text());

                const data = await res.json();

                setItems(data.items || []);

            }

            catch (err) {

                console.error(err);

            }

        }

        loadItems();

    }, []);

    return (

        <section className="recentlyAdded">

            <div className="recentlyAddedHeader">

                <h2>Recently Added</h2>

                <Link to="/closet">

                    View all →

                </Link>

            </div>

            <div className="recentGrid">

                {items.map(item => (

                    <Link
                        key={item.id}
                        to={`/item/${item.id}`}
                        className="recentCard"
                    >

                        <img
                            src={`${API_BASE}/${item.image_path}`}
                            alt={item.name}
                        />

                        <div className="recentInfo">

                            <h3>{item.name}</h3>

                            <p>{item.brand}</p>

                            <span>
                                €{Number(item.purchase_price).toFixed(2)}
                            </span>

                        </div>

                    </Link>

                ))}

            </div>

        </section>

    );

}

export default RecentlyAdded;